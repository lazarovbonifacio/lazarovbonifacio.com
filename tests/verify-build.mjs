import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const PUBLIC_DIR = path.resolve('public');

function collectHtmlFiles(dir) {
  if (!fs.existsSync(dir)) return [];
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectHtmlFiles(full));
    } else if (entry.isFile() && entry.name.endsWith('.html')) {
      results.push(full);
    }
  }
  return results;
}

function getLocalizedPages() {
  return [...collectHtmlFiles(path.join(PUBLIC_DIR, 'pt')), ...collectHtmlFiles(path.join(PUBLIC_DIR, 'en'))];
}

test('build outputs root redirect and localized entrypoints', () => {
  assert.ok(fs.existsSync(path.join(PUBLIC_DIR, 'index.html')), 'missing public/index.html');
  assert.ok(fs.existsSync(path.join(PUBLIC_DIR, 'pt', 'index.html')), 'missing public/pt/index.html');
  assert.ok(fs.existsSync(path.join(PUBLIC_DIR, 'en', 'index.html')), 'missing public/en/index.html');
});

test('localized HTML pages include hreflang links, print-hidden header/footer, and valid CSS bundle', () => {
  const pages = getLocalizedPages();
  assert.ok(pages.length >= 2, 'expected localized HTML pages in public/pt and public/en');

  const cssPaths = new Set();
  for (const file of pages) {
    const html = fs.readFileSync(file, 'utf8');
    const rel = path.relative(PUBLIC_DIR, file);

    assert.match(html, /rel=["']?alternate["']?\s+hreflang=["']?pt["']?/i, `${rel} missing hreflang="pt"`);
    assert.match(html, /rel=["']?alternate["']?\s+hreflang=["']?en["']?/i, `${rel} missing hreflang="en"`);
    assert.match(html, /rel=["']?alternate["']?\s+hreflang=["']?x-default["']?/i, `${rel} missing hreflang="x-default"`);

    const headerMatch = html.match(/<header\b[^>]*>[\s\S]*?<\/header>/i);
    assert.ok(headerMatch, `${rel} missing <header>`);
    assert.match(headerMatch[0], /(?:print:hidden|no-print)/, `${rel} header missing print:hidden/no-print`);
    assert.match(headerMatch[0], /data-lang-switch/, `${rel} header missing data-lang-switch`);
    assert.match(headerMatch[0], /id=["']?theme-toggle["']?/, `${rel} header missing #theme-toggle`);

    const footerMatch = html.match(/<footer\b[^>]*>[\s\S]*?<\/footer>/i);
    assert.ok(footerMatch, `${rel} missing <footer>`);
    assert.match(footerMatch[0], /(?:print:hidden|no-print)/, `${rel} footer missing print:hidden/no-print`);

    const linkMatches = [...html.matchAll(/<link\b[^>]*rel=["']?stylesheet["']?[^>]*href=["']?([^"'\s>]+)["']?[^>]*>/gi)];
    assert.ok(linkMatches.length >= 1, `${rel} missing stylesheet link`);
    for (const m of linkMatches) {
      const href = m[1];
      assert.ok(href.startsWith('/'), `${rel} stylesheet href should be root-relative: ${href}`);
      const cssFile = path.join(PUBLIC_DIR, href.replace(/^\//, ''));
      assert.ok(fs.existsSync(cssFile), `${rel} stylesheet file does not exist: ${cssFile}`);
      assert.ok(fs.statSync(cssFile).size > 0, `${rel} stylesheet file is empty: ${cssFile}`);
      cssPaths.add(cssFile);
    }
  }

  for (const cssFile of cssPaths) {
    const css = fs.readFileSync(cssFile, 'utf8');
    assert.match(css, /@media\s+print/i, 'built CSS missing @media print');
    assert.match(css, /size:\s*A4/i, 'built CSS missing @page size: A4');
    assert.match(css, /#fff(?:fff)?/i, 'built CSS missing #ffffff print background override');
    assert.match(css, /#000(?:000)?/i, 'built CSS missing #000000 print color override');
    assert.match(css, /break-inside:\s*avoid/i, 'built CSS missing break-inside: avoid');
  }
});

test('bilingual landing pages render positioning, 4 pillars, highlights, CTAs, and switcher', () => {
  const rootHtml = fs.readFileSync(path.join(PUBLIC_DIR, 'index.html'), 'utf8');
  assert.match(rootHtml, /\/pt\//i, 'root index.html should redirect to /pt/');

  const cases = [
    {
      file: path.join(PUBLIC_DIR, 'pt', 'index.html'),
      portfolioHref: '/pt/portfolio/',
      resumeHref: '/pt/curriculo/',
      switchHref: '/en/',
      switchLang: 'en'
    },
    {
      file: path.join(PUBLIC_DIR, 'en', 'index.html'),
      portfolioHref: '/en/portfolio/',
      resumeHref: '/en/resume/',
      switchHref: '/pt/',
      switchLang: 'pt'
    }
  ];

  for (const c of cases) {
    const html = fs.readFileSync(c.file, 'utf8');
    const rel = path.relative(PUBLIC_DIR, c.file);

    assert.match(html, /Lázaro V\. Bonifácio/, `${rel} missing author name`);
    assert.match(html, /DevOps/i, `${rel} missing DevOps positioning`);
    assert.match(html, /Cloud/i, `${rel} missing Cloud positioning`);
    assert.match(html, /(Platform Engineering|Engenharia de Plataforma|Platform)/i, `${rel} missing Platform positioning`);
    assert.match(html, /SRE/i, `${rel} missing SRE positioning`);

    const pillarCount = (html.match(/data-pillar-card/g) || []).length;
    assert.equal(pillarCount, 4, `${rel} expected 4 core value pillars, got ${pillarCount}`);

    assert.match(html, /32%/, `${rel} missing 32% EC2 savings metric`);
    assert.match(html, /35%/, `${rel} missing 35% MTTR metric`);
    assert.match(html, /100% CIS/i, `${rel} missing 100% CIS compliance metric`);
    assert.match(html, /Claro Telecom/i, `${rel} missing biography context`);

    assert.ok(html.includes(c.portfolioHref), `${rel} missing portfolio CTA ${c.portfolioHref}`);
    assert.ok(html.includes(c.resumeHref), `${rel} missing resume CTA ${c.resumeHref}`);

    const switchRegex = new RegExp(`href=["']?${c.switchHref}["']?[^>]*data-lang-switch=["']?${c.switchLang}["']?`, 'i');
    assert.match(html, switchRegex, `${rel} language switcher should point to ${c.switchHref}`);
  }
});
