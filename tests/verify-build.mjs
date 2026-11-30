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
  return [...collectHtmlFiles(path.join(PUBLIC_DIR, 'pt')), ...collectHtmlFiles(path.join(PUBLIC_DIR, 'en'))]
    .filter((file) => !/http-equiv=["']?refresh/i.test(fs.readFileSync(file, 'utf8')));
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

test('bilingual portfolio pages render real projects, tag filters, and cross-language switcher', () => {
  const cases = [
    {
      file: path.join(PUBLIC_DIR, 'pt', 'portfolio', 'index.html'),
      switchHref: '/en/portfolio/',
      switchLang: 'en'
    },
    {
      file: path.join(PUBLIC_DIR, 'en', 'portfolio', 'index.html'),
      switchHref: '/pt/portfolio/',
      switchLang: 'pt'
    }
  ];

  const expectedProjects = [
    'Enterprise AWS Blueprint',
    'DevOps Preflight MCP',
    'Valinor Multi-Cloud Platform',
    'Simple Machine',
    'Projeto Asus Brasil — IMD/UFRN'
  ];

  const requiredTags = ['Kubernetes', 'Terraform', 'Go', 'AWS', 'CI/CD', 'Observability'];

  for (const c of cases) {
    assert.ok(fs.existsSync(c.file), `missing ${c.file}`);
    const html = fs.readFileSync(c.file, 'utf8');
    const rel = path.relative(PUBLIC_DIR, c.file);

    const switchRegex = new RegExp(`href=["']?${c.switchHref}["']?[^>]*data-lang-switch=["']?${c.switchLang}["']?`, 'i');
    assert.match(html, switchRegex, `${rel} language switcher should point to ${c.switchHref}`);

    const cards = html.match(/data-project-card/g) || [];
    assert.ok(cards.length >= 5, `${rel} expected at least 5 project cards, got ${cards.length}`);

    for (const title of expectedProjects) {
      assert.ok(html.includes(title), `${rel} missing project "${title}"`);
    }

    assert.match(html, /<button\b[^>]*data-tag=["']?all["']?[^>]*portfolio-filter-btn|<button\b[^>]*portfolio-filter-btn[^>]*data-tag=["']?all["']?/i, `${rel} missing all filter button`);
    for (const tag of requiredTags) {
      assert.match(html, new RegExp(`data-tag=["']?${tag}["']?`, 'i'), `${rel} missing filter button for tag ${tag}`);
      assert.match(html, new RegExp(`data-tags=["'][^"']*${tag}[^"']*["']`, 'i'), `${rel} missing project card with data-tags containing ${tag}`);
    }

    assert.match(html, /https:\/\/github\.com\/lazarovbonifacio\/enterprise-aws-blueprint/i, `${rel} missing enterprise-aws-blueprint link`);
    assert.match(html, /https:\/\/github\.com\/lazarovbonifacio\/devops-prefight-mcp/i, `${rel} missing devops-prefight-mcp link`);
  }
});

test('bilingual Harvard ATS resume pages pair cross-language slugs, include track switcher, and print controls', () => {
  const aliasFile = path.join(PUBLIC_DIR, 'resume-cv', 'index.html');
  assert.ok(fs.existsSync(aliasFile), 'missing legacy /resume-cv/index.html alias');
  const aliasHtml = fs.readFileSync(aliasFile, 'utf8');
  assert.match(aliasHtml, /\/en\/resume\//i, '/resume-cv/ alias should redirect to /en/resume/');

  const cases = [
    {
      file: path.join(PUBLIC_DIR, 'pt', 'curriculo', 'index.html'),
      switchHref: '/en/resume/',
      switchLang: 'en'
    },
    {
      file: path.join(PUBLIC_DIR, 'en', 'resume', 'index.html'),
      switchHref: '/pt/curriculo/',
      switchLang: 'pt'
    }
  ];

  for (const c of cases) {
    assert.ok(fs.existsSync(c.file), `missing ${c.file}`);
    const html = fs.readFileSync(c.file, 'utf8');
    const rel = path.relative(PUBLIC_DIR, c.file);

    const switchRegex = new RegExp(`href=["']?${c.switchHref}["']?[^>]*data-lang-switch=["']?${c.switchLang}["']?`, 'i');
    assert.match(html, switchRegex, `${rel} language switcher should point to ${c.switchHref}`);

    assert.match(html, /window\.print\(\)/, `${rel} missing window.print() button`);
    assert.match(html, /data-track-btn=["']?platform["']?/i, `${rel} missing platform track switcher`);
    assert.match(html, /data-track-btn=["']?sre["']?/i, `${rel} missing sre track switcher`);
    assert.match(html, /data-resume-controls[^>]*?(?:print:hidden|no-print)|(?:print:hidden|no-print)[^>]*data-resume-controls/i, `${rel} control bar missing print:hidden/no-print`);

    assert.match(html, /Kuberlink/, `${rel} missing Kuberlink experience`);
    assert.match(html, /Akross/, `${rel} missing Akross experience`);
    assert.match(html, /Bom dia Supermercado/, `${rel} missing Bom dia Supermercado experience`);
    assert.match(html, /AWS Certified Developer/, `${rel} missing AWS certification`);
    assert.match(html, /<article\b[^>]*resume-block/i, `${rel} missing semantic <article class="resume-block">`);
    assert.match(html, /<h2\b/i, `${rel} missing semantic <h2>`);
    assert.match(html, /<ul\b/i, `${rel} missing semantic <ul>`);
  }
});

test('bilingual contact pages have zero forms, direct channels, inline SVGs, and copy-email control', () => {
  const cases = [
    {
      file: path.join(PUBLIC_DIR, 'pt', 'contato', 'index.html'),
      switchHref: '/en/contact/',
      switchLang: 'en'
    },
    {
      file: path.join(PUBLIC_DIR, 'en', 'contact', 'index.html'),
      switchHref: '/pt/contato/',
      switchLang: 'pt'
    }
  ];

  for (const c of cases) {
    assert.ok(fs.existsSync(c.file), `missing ${c.file}`);
    const html = fs.readFileSync(c.file, 'utf8');
    const rel = path.relative(PUBLIC_DIR, c.file);

    assert.ok(!/<form\b/i.test(html), `${rel} must not contain any <form> element`);

    const switchRegex = new RegExp(`href=["']?${c.switchHref}["']?[^>]*data-lang-switch=["']?${c.switchLang}["']?`, 'i');
    assert.match(html, switchRegex, `${rel} language switcher should point to ${c.switchHref}`);

    assert.match(html, /linkedin\.com\/in\/lazarovbonifacio/i, `${rel} missing LinkedIn URL`);
    assert.match(html, /https:\/\/wa\.me\/5584988135261/i, `${rel} missing WhatsApp URL`);
    assert.match(html, /mailto:contact@lazarovbonifacio\.com/i, `${rel} missing mailto link`);
    assert.match(html, /id=["']?copy-email-btn["']?[^>]*data-email=["']?contact@lazarovbonifacio\.com["']?|data-email=["']?contact@lazarovbonifacio\.com["']?[^>]*id=["']?copy-email-btn["']?/i, `${rel} missing #copy-email-btn with data-email`);
    assert.match(html, /id=["']?copy-email-feedback["']?/i, `${rel} missing #copy-email-feedback`);

    const mainMatch = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i);
    assert.ok(mainMatch, `${rel} missing <main>`);
    const svgCount = (mainMatch[1].match(/<svg\b/gi) || []).length;
    assert.ok(svgCount >= 3, `${rel} expected at least 3 inline <svg> icons in <main>, got ${svgCount}`);
  }
});

test('all internal root-relative href links resolve to files in public/', () => {
  const htmlFiles = collectHtmlFiles(PUBLIC_DIR);
  assert.ok(htmlFiles.length > 0, 'expected generated HTML files in public/');

  for (const file of htmlFiles) {
    const html = fs.readFileSync(file, 'utf8').replace(/<script\b[\s\S]*?<\/script>/gi, '');
    const rel = path.relative(PUBLIC_DIR, file);
    const matches = [...html.matchAll(/\bhref=["']?(\/[^"'\s>]*)["']?/gi)];

    for (const m of matches) {
      const rawHref = m[1];
      if (rawHref.startsWith('//')) continue;
      const cleanPath = rawHref.split('#')[0].split('?')[0].replace(/^\//, '');
      const directFile = path.join(PUBLIC_DIR, cleanPath);
      const indexFile = path.join(PUBLIC_DIR, cleanPath, 'index.html');
      const exists = (fs.existsSync(directFile) && fs.statSync(directFile).isFile()) ||
                     (fs.existsSync(indexFile) && fs.statSync(indexFile).isFile());
      assert.ok(exists, `${rel} has broken internal link: ${rawHref}`);
    }
  }
});

test('GitHub Actions deploy workflow configures hugo minify, tests, and Hostinger FTPS secrets', () => {
  const workflowPath = path.resolve('.github', 'workflows', 'deploy.yml');
  assert.ok(fs.existsSync(workflowPath), 'missing .github/workflows/deploy.yml');
  const yml = fs.readFileSync(workflowPath, 'utf8');

  assert.match(yml, /hugo --minify/);
  assert.match(yml, /npm test/);
  assert.match(yml, /FTP_SERVER/);
  assert.match(yml, /FTP_USERNAME/);
  assert.match(yml, /FTP_PASSWORD/);
  assert.match(yml, /\/public_html\//);
  assert.match(yml, /protocol:\s*ftps/i);
});
