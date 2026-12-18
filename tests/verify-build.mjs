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

    assert.ok(!/localhost:1313|livereload\.js/i.test(html), `${rel} contains dev-server localhost/livereload artifact`);
    assert.match(html, /<link\b[^>]*rel=["']?canonical["']?[^>]*href=["']?https:\/\/lazarovbonifacio\.com\//i, `${rel} missing production canonical URL`);
    assert.match(html, /rel=["']?alternate["']?\s+hreflang=["']?pt["']?/i, `${rel} missing hreflang="pt"`);
    assert.match(html, /rel=["']?alternate["']?\s+hreflang=["']?en["']?/i, `${rel} missing hreflang="en"`);
    assert.match(html, /rel=["']?alternate["']?\s+hreflang=["']?x-default["']?/i, `${rel} missing hreflang="x-default"`);

    const headerMatch = html.match(/<header\b[^>]*>[\s\S]*?<\/header>/i);
    assert.ok(headerMatch, `${rel} missing <header>`);
    assert.match(headerMatch[0], /(?:print:hidden|no-print)/, `${rel} header missing print:hidden/no-print`);
    assert.match(headerMatch[0], /data-lang-switch/, `${rel} header missing data-lang-switch`);
    assert.match(headerMatch[0], /data-lang-switch[^>]*>[\s\S]*?>EN<[\s\S]*?>PT<[\s\S]*?<\/a>/i, `${rel} language toggle must keep EN before PT`);
    assert.ok(!/rounded-full\s+bg-emerald-/.test(headerMatch[0]), `${rel} header should not render active green dot`);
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
  assert.match(rootHtml, /\/en\//i, 'root index.html should redirect to /en/');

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

    assert.match(html, /40%/, `${rel} missing 40% EC2 savings metric`);
    assert.match(html, /35%/, `${rel} missing 35% MTTR metric`);
    assert.match(html, /200k/i, `${rel} missing 200k concurrent users metric`);
    assert.match(html, /Claro Telecom/i, `${rel} missing biography context`);

    assert.ok(html.includes(c.portfolioHref), `${rel} missing portfolio CTA ${c.portfolioHref}`);
    assert.ok(html.includes(c.resumeHref), `${rel} missing resume CTA ${c.resumeHref}`);

    const switchRegex = new RegExp(`href=["']?${c.switchHref}["']?[^>]*data-lang-switch=["']?${c.switchLang}["']?`, 'i');
    assert.match(html, switchRegex, `${rel} language switcher should point to ${c.switchHref}`);
  }
});

test('bilingual portfolio pages render real projects, tag filters, and cross-language switcher', () => {
  const expectedProjects = [
    'Enterprise AWS Blueprint',
    'DevOps Preflight MCP',
    'Valinor Multi-Cloud Platform',
    'Simple Machine'
  ];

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

  const requiredTags = ['Kubernetes', 'Terraform', 'Go', 'AWS', 'CI/CD', 'Observability'];

  for (const c of cases) {
    assert.ok(fs.existsSync(c.file), `missing ${c.file}`);
    const html = fs.readFileSync(c.file, 'utf8');
    const rel = path.relative(PUBLIC_DIR, c.file);

    const switchRegex = new RegExp(`href=["']?${c.switchHref}["']?[^>]*data-lang-switch=["']?${c.switchLang}["']?`, 'i');
    assert.match(html, switchRegex, `${rel} language switcher should point to ${c.switchHref}`);

    const cards = html.match(/<article\b[^>]*data-project-card[\s\S]*?<\/article>/gi) || [];
    assert.ok(cards.length >= expectedProjects.length, `${rel} expected at least ${expectedProjects.length} project cards, got ${cards.length}`);

    const hasFeaturedCard = cards.some((card) => /md:col-span-2/.test(card));
    assert.equal(hasFeaturedCard, cards.length % 2 === 1, `${rel} featured card (md:col-span-2) must render only when project count is odd`);

    for (const title of expectedProjects) {
      assert.ok(html.includes(title), `${rel} missing project "${title}"`);
    }

    assert.match(html, /<button\b[^>]*data-tag=["']?all["']?[^>]*portfolio-filter-btn|<button\b[^>]*portfolio-filter-btn[^>]*data-tag=["']?all["']?/i, `${rel} missing all filter button`);
    for (const tag of requiredTags) {
      assert.match(html, new RegExp(`data-tag=["']?${tag}["']?`, 'i'), `${rel} missing filter button for tag ${tag}`);
      assert.match(html, new RegExp(`data-tags=["'][^"']*${tag}[^"']*["']`, 'i'), `${rel} missing project card with data-tags containing ${tag}`);
    }

    assert.match(html, /https:\/\/github\.com\/lazarovbonifacio\/enterprise-aws-blueprint/i, `${rel} missing enterprise-aws-blueprint link`);
    assert.match(html, /https:\/\/github\.com\/lazarovbonifacio\/devops-preflight-mcp/i, `${rel} missing devops-preflight-mcp link`);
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

test('bilingual links pages render top QR code, self-permalink, and link tree to home, resume, portfolio, and socials', () => {
  const aliasFile = path.join(PUBLIC_DIR, 'links', 'index.html');
  assert.ok(fs.existsSync(aliasFile), 'missing /links/index.html alias');
  assert.match(fs.readFileSync(aliasFile, 'utf8'), /\/en\/links\//i, '/links/ alias should redirect to /en/links/');

  const cases = [
    {
      file: path.join(PUBLIC_DIR, 'pt', 'links', 'index.html'),
      qrSrc: '/qr/links-pt.svg',
      selfUrl: 'https://lazarovbonifacio.com/pt/links/',
      homeHref: '/pt/',
      resumeHref: '/pt/curriculo/',
      portfolioHref: '/pt/portfolio/',
      switchHref: '/en/links/',
      switchLang: 'en'
    },
    {
      file: path.join(PUBLIC_DIR, 'en', 'links', 'index.html'),
      qrSrc: '/qr/links-en.svg',
      selfUrl: 'https://lazarovbonifacio.com/en/links/',
      homeHref: '/en/',
      resumeHref: '/en/resume/',
      portfolioHref: '/en/portfolio/',
      switchHref: '/pt/links/',
      switchLang: 'pt'
    }
  ];

  for (const c of cases) {
    assert.ok(fs.existsSync(c.file), `missing ${c.file}`);
    const html = fs.readFileSync(c.file, 'utf8');
    const rel = path.relative(PUBLIC_DIR, c.file);

    const switchRegex = new RegExp(`href=["']?${c.switchHref}["']?[^>]*data-lang-switch=["']?${c.switchLang}["']?`, 'i');
    assert.match(html, switchRegex, `${rel} language switcher should point to ${c.switchHref}`);

    assert.ok(html.includes(c.qrSrc), `${rel} missing QR image ${c.qrSrc}`);
    assert.ok(html.includes(c.selfUrl), `${rel} missing canonical self URL ${c.selfUrl}`);
    const qrFile = path.join(PUBLIC_DIR, c.qrSrc.replace(/^\//, ''));
    assert.ok(fs.existsSync(qrFile), `missing generated QR SVG ${qrFile}`);
    const qrSvg = fs.readFileSync(qrFile, 'utf8');
    assert.match(qrSvg, /<svg\b/i, `${c.qrSrc} must be valid SVG`);
    assert.match(qrSvg, /#ffffff/i, `${c.qrSrc} must preserve light background for dark mode scanning`);

    assert.ok(html.includes(`href=${c.homeHref}`) || html.includes(`href="${c.homeHref}"`), `${rel} missing home link ${c.homeHref}`);
    assert.ok(html.includes(`href=${c.resumeHref}`) || html.includes(`href="${c.resumeHref}"`), `${rel} missing resume link ${c.resumeHref}`);
    assert.ok(html.includes(`href=${c.portfolioHref}`) || html.includes(`href="${c.portfolioHref}"`), `${rel} missing portfolio link ${c.portfolioHref}`);
    assert.match(html, /linkedin\.com\/in\/lazarovbonifacio/i, `${rel} missing LinkedIn URL`);
    assert.match(html, /github\.com\/lazarovbonifacio/i, `${rel} missing GitHub URL`);
    assert.match(html, /https:\/\/wa\.me\/5584988135261/i, `${rel} missing WhatsApp URL`);
    assert.match(html, /mailto:contact@lazarovbonifacio\.com/i, `${rel} missing mailto URL`);
  }
});

test('all internal root-relative href links resolve to files in public/', () => {
  const htmlFiles = collectHtmlFiles(PUBLIC_DIR);
  assert.ok(htmlFiles.length > 0, 'expected generated HTML files in public/');

  for (const file of htmlFiles) {
    const rawHtml = fs.readFileSync(file, 'utf8');
    const rel = path.relative(PUBLIC_DIR, file);
    assert.ok(!/localhost:1313|livereload\.js/i.test(rawHtml), `${rel} contains dev-server localhost/livereload artifact`);
    const html = rawHtml.replace(/<script\b[\s\S]*?<\/script>/gi, '');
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

test('GitHub Actions deploy workflow configures hugo minify, tests, and Hostinger FTP secrets', () => {
  const workflowPath = path.resolve('.github', 'workflows', 'deploy.yml');
  assert.ok(fs.existsSync(workflowPath), 'missing .github/workflows/deploy.yml');
  const yml = fs.readFileSync(workflowPath, 'utf8');

  assert.match(yml, /hugo --minify/);
  assert.match(yml, /npm test/);
  assert.match(yml, /FTP_SERVER/);
  assert.match(yml, /FTP_USERNAME/);
  assert.match(yml, /FTP_PASSWORD/);
  assert.match(yml, /\/domains\/lazarovbonifacio\.com\/public_html\//);
  assert.match(yml, /protocol:\s*ftp/i);
});

import vm from 'node:vm';

test('print styles preserve resume header and optimize A4 spacing without coarse job-block breaks', () => {
  const resumeFiles = [
    path.join(PUBLIC_DIR, 'pt', 'curriculo', 'index.html'),
    path.join(PUBLIC_DIR, 'en', 'resume', 'index.html')
  ];

  for (const file of resumeFiles) {
    const html = fs.readFileSync(file, 'utf8');
    const rel = path.relative(PUBLIC_DIR, file);
    const sheetMatch = html.match(/<div class=["']?resume-sheet\b[^>]*>([\s\S]*?)<\/main>/i);
    assert.ok(sheetMatch, `${rel} missing .resume-sheet`);
    assert.ok(!/<header\b/i.test(sheetMatch[1]), `${rel} .resume-sheet must not use <header> tag that @media print could hide`);
    assert.match(html, /<section\b[^>]*print:p-0/i, `${rel} outer resume <section> missing print:p-0`);
    assert.ok(!/<article\b[^>]*resume-block[^>]*>\s*<div[^>]*>\s*<h3[^>]*>Kuberlink/i.test(html), `${rel} large multi-bullet job <article> should not carry .resume-block`);
  }

  const cssFiles = fs.readdirSync(path.join(PUBLIC_DIR, 'css')).filter((f) => f.endsWith('.css'));
  assert.equal(cssFiles.length, 1, `expected exactly 1 clean fingerprinted CSS file in public/css, got ${cssFiles.length}`);
  const css = fs.readFileSync(path.join(PUBLIC_DIR, 'css', cssFiles[0]), 'utf8');
  const printBlock = css.slice(css.indexOf('@media print'));
  assert.ok(!/(?:^|[,{])\s*header\s*[,{]/m.test(printBlock), '@media print must not use bare header selector');
  assert.match(printBlock, /\.resume-sheet\s+section/i, '@media print should tighten .resume-sheet section spacing');
});

test('portfolio project cards do not point Details/Demo links to generic resume page', () => {
  const portfolioFiles = [
    path.join(PUBLIC_DIR, 'pt', 'portfolio', 'index.html'),
    path.join(PUBLIC_DIR, 'en', 'portfolio', 'index.html')
  ];
  for (const file of portfolioFiles) {
    const html = fs.readFileSync(file, 'utf8');
    const rel = path.relative(PUBLIC_DIR, file);
    const cards = html.match(/<article\b[^>]*data-project-card[\s\S]*?<\/article>/gi) || [];
    assert.ok(cards.length >= 4, `${rel} expected at least 4 project cards, got ${cards.length}`);
    for (const card of cards) {
      assert.ok(!/href=["']?\/(?:pt\/curriculo|en\/resume)\//i.test(card), `${rel} project card should not link Details/Demo to generic resume`);
    }
  }
});

test('i18n/pt.toml and i18n/en.toml define identical key sets', () => {
  const readKeys = (p) => [...fs.readFileSync(path.resolve(p), 'utf8').matchAll(/^\[([a-z0-9_]+)\]/gm)].map((m) => m[1]).sort();
  assert.deepEqual(readKeys('i18n/pt.toml'), readKeys('i18n/en.toml'));
});

function makeClassList(initial = '') {
  const set = new Set(initial.split(/\s+/).filter(Boolean));
  return {
    add: (...cls) => cls.forEach((c) => set.add(c)),
    remove: (...cls) => cls.forEach((c) => set.delete(c)),
    contains: (c) => set.has(c),
    toggle: (c, force) => {
      if (force === undefined) {
        if (set.has(c)) { set.delete(c); return false; }
        set.add(c); return true;
      }
      if (force) set.add(c); else set.delete(c);
      return Boolean(force);
    }
  };
}

function makeElement({ id = '', attrs = {}, className = '', textContent = '' } = {}) {
  const map = new Map(Object.entries(attrs));
  if (id) map.set('id', id);
  const listeners = new Map();
  return {
    id,
    style: {},
    textContent,
    value: '',
    classList: makeClassList(className),
    setAttribute: (k, v) => map.set(k, String(v)),
    getAttribute: (k) => (map.has(k) ? map.get(k) : null),
    addEventListener: (ev, fn) => {
      if (!listeners.has(ev)) listeners.set(ev, []);
      listeners.get(ev).push(fn);
    },
    click: () => (listeners.get('click') || []).forEach((fn) => fn()),
    select: () => {},
    appendChild: () => {},
    removeChild: () => {}
  };
}

function extractBodyScripts(html) {
  const body = html.slice(html.indexOf('<body'));
  return [...body.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)].map((m) => m[1]);
}

test('inline JS controls execute theme toggle, mobile menu, portfolio filter, track switcher, and copy-email', async () => {
  // 1. Theme toggle & mobile menu on pt/index.html
  const homeScripts = extractBodyScripts(fs.readFileSync(path.join(PUBLIC_DIR, 'pt', 'index.html'), 'utf8'));
  const storage = new Map();
  const rootEl = makeElement();
  const themeBtn = makeElement({ id: 'theme-toggle' });
  const mobileBtn = makeElement({ id: 'mobile-menu-toggle', attrs: { 'aria-expanded': 'false' } });
  const mobileMenu = makeElement({ id: 'mobile-menu', className: 'hidden' });
  const iconOpen = makeElement({ id: 'mobile-menu-icon-open' });
  const iconClose = makeElement({ id: 'mobile-menu-icon-close', className: 'hidden' });
  const docListeners = new Map();
  const homeDoc = {
    documentElement: rootEl,
    getElementById: (id) => ({
      'theme-toggle': themeBtn,
      'mobile-menu-toggle': mobileBtn,
      'mobile-menu': mobileMenu,
      'mobile-menu-icon-open': iconOpen,
      'mobile-menu-icon-close': iconClose
    }[id] || null),
    querySelectorAll: () => [],
    addEventListener: (ev, fn) => {
      if (!docListeners.has(ev)) docListeners.set(ev, []);
      docListeners.get(ev).push(fn);
    }
  };
  for (const code of homeScripts) {
    vm.runInNewContext(code, {
      document: homeDoc,
      localStorage: { setItem: (k, v) => storage.set(k, v), getItem: (k) => storage.get(k) || null },
      navigator: {},
      setTimeout,
      clearTimeout
    });
  }
  themeBtn.click();
  assert.equal(rootEl.classList.contains('dark'), true);
  assert.equal(storage.get('theme'), 'dark');
  mobileBtn.click();
  assert.equal(mobileMenu.classList.contains('hidden'), false);
  assert.equal(mobileBtn.getAttribute('aria-expanded'), 'true');
  assert.equal(iconOpen.classList.contains('hidden'), true);
  assert.equal(iconClose.classList.contains('hidden'), false);
  (docListeners.get('keydown') || []).forEach((fn) => fn({ key: 'Escape' }));
  assert.equal(mobileMenu.classList.contains('hidden'), true);
  assert.equal(mobileBtn.getAttribute('aria-expanded'), 'false');
  assert.equal(iconOpen.classList.contains('hidden'), false);
  assert.equal(iconClose.classList.contains('hidden'), true);

  // 2. Portfolio filter on pt/portfolio/index.html
  const portfolioScripts = extractBodyScripts(fs.readFileSync(path.join(PUBLIC_DIR, 'pt', 'portfolio', 'index.html'), 'utf8'));
  const btnAll = makeElement({ attrs: { 'data-tag': 'all', 'aria-pressed': 'true' }, className: 'portfolio-filter-btn' });
  const btnGo = makeElement({ attrs: { 'data-tag': 'Go', 'aria-pressed': 'false' }, className: 'portfolio-filter-btn' });
  const cardAws = makeElement({ attrs: { 'data-tags': 'AWS, Kubernetes, Terraform' } });
  const cardGo = makeElement({ attrs: { 'data-tags': 'Go, Kubernetes, CI/CD' } });
  const countEl = makeElement({ id: 'portfolio-count', attrs: { 'data-showing': 'Showing', 'data-of': 'of', 'data-unit': 'projects' } });
  let replacedUrl = null;
  const portDoc = {
    documentElement: makeElement(),
    getElementById: (id) => (id === 'portfolio-count' ? countEl : null),
    querySelectorAll: (sel) => (sel === '.portfolio-filter-btn' ? [btnAll, btnGo] : sel === '[data-project-card]' ? [cardAws, cardGo] : [])
  };
  for (const code of portfolioScripts) {
    vm.runInNewContext(code, {
      document: portDoc,
      window: {
        location: { pathname: '/pt/portfolio/', search: '', hash: '#tag=Go' },
        history: { replaceState: (_s, _t, url) => { replacedUrl = url; } }
      },
      localStorage: { setItem: () => {} },
      navigator: {},
      setTimeout,
      clearTimeout
    });
  }
  assert.equal(cardAws.classList.contains('hidden'), true);
  assert.equal(cardGo.classList.contains('hidden'), false);
  assert.equal(countEl.textContent, 'Showing 1 of 2 projects');
  btnAll.click();
  assert.equal(cardAws.classList.contains('hidden'), false);
  assert.equal(cardAws.classList.contains('card-reveal'), true);
  assert.equal(countEl.textContent, 'Showing 2 of 2 projects');
  assert.equal(replacedUrl, '/pt/portfolio/');

  // 3. Resume track switcher on pt/curriculo/index.html
  const resumeScripts = extractBodyScripts(fs.readFileSync(path.join(PUBLIC_DIR, 'pt', 'curriculo', 'index.html'), 'utf8'));
  const tabPlatform = makeElement({ attrs: { 'data-track-btn': 'platform', 'aria-selected': 'true' } });
  const tabSre = makeElement({ attrs: { 'data-track-btn': 'sre', 'aria-selected': 'false' } });
  const itemPlatform = makeElement({ attrs: { 'data-tracks': 'platform' } });
  const itemSre = makeElement({ attrs: { 'data-tracks': 'sre' }, className: 'hidden' });
  const itemAll = makeElement({ attrs: { 'data-tracks': 'all' } });
  const resumeDoc = {
    documentElement: makeElement(),
    getElementById: () => null,
    querySelectorAll: (sel) => (sel === '[data-track-btn]' ? [tabPlatform, tabSre] : sel === '[data-tracks]' ? [itemPlatform, itemSre, itemAll] : [])
  };
  for (const code of resumeScripts) {
    vm.runInNewContext(code, { document: resumeDoc, localStorage: { setItem: () => {} }, navigator: {}, setTimeout, clearTimeout });
  }
  tabSre.click();
  assert.equal(itemPlatform.classList.contains('hidden'), true);
  assert.equal(itemSre.classList.contains('hidden'), false);
  assert.equal(itemAll.classList.contains('hidden'), false);

  // 4. Contact copy-email + execCommand fallback on pt/contato/index.html
  const contactScripts = extractBodyScripts(fs.readFileSync(path.join(PUBLIC_DIR, 'pt', 'contato', 'index.html'), 'utf8'));
  const copyBtn = makeElement({
    id: 'copy-email-btn',
    attrs: { 'data-email': 'contact@lazarovbonifacio.com', 'data-copied-text': 'E-mail copiado!', 'data-error-text': 'Erro' }
  });
  const feedbackEl = makeElement({ id: 'copy-email-feedback' });
  let copiedViaClipboard = null;
  const contactDoc = {
    documentElement: makeElement(),
    body: makeElement(),
    getElementById: (id) => ({ 'copy-email-btn': copyBtn, 'copy-email-feedback': feedbackEl }[id] || null),
    querySelectorAll: () => [],
    createElement: () => makeElement(),
    execCommand: () => true
  };
  for (const code of contactScripts) {
    vm.runInNewContext(code, {
      document: contactDoc,
      localStorage: { setItem: () => {} },
      navigator: { clipboard: { writeText: (t) => { copiedViaClipboard = t; return Promise.resolve(); } } },
      setTimeout,
      clearTimeout
    });
  }
  copyBtn.click();
  await Promise.resolve();
  assert.equal(copiedViaClipboard, 'contact@lazarovbonifacio.com');
  assert.equal(feedbackEl.textContent, 'E-mail copiado!');

  // Fallback path without navigator.clipboard
  const copyBtnFallback = makeElement({
    id: 'copy-email-btn',
    attrs: { 'data-email': 'contact@lazarovbonifacio.com', 'data-copied-text': 'E-mail copiado!', 'data-error-text': 'Erro' }
  });
  const feedbackFallback = makeElement({ id: 'copy-email-feedback' });
  let execCommandCalled = false;
  let selectionRangeArgs = null;
  const fallbackDoc = {
    documentElement: makeElement(),
    body: makeElement(),
    getElementById: (id) => ({ 'copy-email-btn': copyBtnFallback, 'copy-email-feedback': feedbackFallback }[id] || null),
    querySelectorAll: () => [],
    createElement: () => ({
      ...makeElement(),
      setSelectionRange: (start, end) => { selectionRangeArgs = [start, end]; }
    }),
    execCommand: (cmd) => { execCommandCalled = cmd === 'copy'; return true; }
  };
  for (const code of contactScripts) {
    vm.runInNewContext(code, {
      document: fallbackDoc,
      localStorage: { setItem: () => {} },
      navigator: {},
      setTimeout,
      clearTimeout
    });
  }
  copyBtnFallback.click();
  assert.equal(execCommandCalled, true);
  assert.deepEqual(selectionRangeArgs, [0, 'contact@lazarovbonifacio.com'.length]);
  assert.equal(feedbackFallback.textContent, 'E-mail copiado!');
});
