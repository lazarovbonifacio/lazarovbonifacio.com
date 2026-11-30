# Bilingual DevOps/SRE Portfolio & Resume Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a 100% static, open-source bilingual (`pt` and `en`) professional website for Lázaro V. Bonifácio (`lazarovbonifacio.com`) focused on DevOps, Cloud, Platform Engineering, and SRE using Hugo Extended and Tailwind CSS, ready for FTPS deployment to Hostinger Single Web Hosting.

**Architecture:** Hugo Extended generates clean multilingual routes under `/pt/` and `/en/` using `translationKey` front matter to pair translated URLs (`/pt/curriculo/` <-> `/en/resume/`, `/pt/contato/` <-> `/en/contact/`). Tailwind CSS v3 compiles via Hugo Pipes (`css.PostCSS`) with `assets/css/main.css` enforcing strict `@media print` A4 rules (max 2-page Harvard layout, `#ffffff`/`#000000` override even in Dark Mode), paired with minimal vanilla JS for theme toggling, portfolio tag filtering, resume track switching (`platform` vs `sre`), and clipboard copy.

**Tech Stack:** Hugo Extended (`>= 0.139.0`), Tailwind CSS v3 + PostCSS + Autoprefixer, Vanilla JS (ES2020+), Node.js `node:test` build verification, GitHub Actions + `SamKirkland/FTP-Deploy-Action`.

**Spec & Content Sources:**
- User specification in conversation (`2026-11-29`)
- Resume blocks & profile source of truth: [docs/master.md](file:///home/lazrov/Documentos/repos/my_site/docs/master.md)
- Landing & case-study copy source of truth: [docs/WEBSITE_REPOSITIONING_COPY.md](file:///home/lazrov/Documentos/repos/my_site/docs/WEBSITE_REPOSITIONING_COPY.md)

## Global Constraints

- 100% open-source static output (`hugo --minify` -> `public/`): no databases, no PHP, no WordPress, no Formspree or third-party SaaS APIs.
- Bilingual routes: `/pt/` (Português, default) and `/en/` (English) configured in `hugo.toml` (`baseURL = "https://lazarovbonifacio.com/"`) with language switcher preserving equivalent page and `<link rel="alternate" hreflang="...">` SEO tags.
- Real profile & contact values from [docs/master.md](file:///home/lazrov/Documentos/repos/my_site/docs/master.md): `Lázaro V. Bonifácio`, `contact@lazarovbonifacio.com`, `https://wa.me/5584988135261`, `https://www.linkedin.com/in/lazarovbonifacio/`, `https://github.com/lazarovbonifacio`.
- Required pages in both languages:
  - Landing (`/` -> `/pt/`, `/en/`): hero positioning (DevOps, Cloud, Platform Engineering, SRE), 4 core architecture/value pillars, impact highlights (`-32% EC2 / ~$35k/mo`, `<30 min` deploy lead time, `-35% MTTR`, `100% CIS across 10+ accounts`), biography, and CTAs to Portfolio and Resume.
  - Portfolio (`/pt/portfolio/`, `/en/portfolio/`): project grid with technology tag filtering (`Kubernetes`, `Terraform`, `Go`, `AWS`, `CI/CD`, `Observability`), architecture summary, impact, and repo/demo links populated from the real projects (`Enterprise AWS Blueprint`, `DevOps Preflight MCP`, `Valinor Multi-Cloud Platform`, `Simple Machine`, `Projeto Asus Brasil — IMD/UFRN`).
  - Resume (`/pt/curriculo/`, `/en/resume/`, with legacy alias `/resume-cv/` -> `/en/resume/`): Harvard-model ATS-compatible layout populated from `docs/master.md`, `window.print()` button, `@media print` hiding header/language switcher/buttons/footer, forcing `#ffffff` background and `#000000` text even in Dark Mode, compact A4 styling (targeting <= 2 pages) with `break-inside: avoid`, and track switcher for `Platform/Cloud/DevOps` vs `SRE` (swapping headline, summary, role titles, and tagged highlights).
  - Contact (`/pt/contato/`, `/en/contact/`): **zero HTML `<form>` elements**; direct contact cards with inline SVGs for LinkedIn, WhatsApp (`wa.me/5584988135261`), and E-mail (`mailto:contact@lazarovbonifacio.com` + vanilla JS "Copy email" button with visual feedback).
- Engineering & deployment files: `README.md`, `AGENTS.md`, and `.github/workflows/deploy.yml` deploying `public/` via FTPS to Hostinger `/public_html` using `FTP_SERVER`, `FTP_USERNAME`, and `FTP_PASSWORD` GitHub Secrets.
- Local verification commands must prefix shell commands with `rtk` per workspace rule.

## Review Focus

- **Cross-language slug mismatch (`/pt/curriculo/` <-> `/en/resume/`, `/pt/contato/` <-> `/en/contact/`):** Without `translationKey` in front matter, Hugo's `.Translations` and `hreflang` links break or fall back to home; pinned by route-pairing assertions in Task 2 and Task 5/6.
- **Dark Mode bleeding into PDF print output & >2-page overflow:** Printing while `html.dark` is active can render dark backgrounds or light text unless `@media print` forces `#ffffff` background and `#000000` text with `!important` on `html`, `body`, and descendants, and tightens print spacing so the Harvard resume fits within 2 A4 pages; pinned by compiled CSS assertions in Task 5.
- **Hugo Pipes PostCSS asset pipeline failure or empty CSS:** Missing `postcss.config.js`, `tailwind.config.js` content globs, or `node_modules` breaks `hugo --minify` or emits unstyled pages; pinned by CSS bundle existence and rule assertions in Task 1 and Task 2.
- **Accidental HTML form or broken clipboard feedback on Contact page:** Spec prohibits `<form>` and requires visual copy confirmation even if `navigator.clipboard` is unavailable; pinned by HTML tag exclusion and JS hook assertions in Task 6.
- **Root `/` redirect, legacy `/resume-cv/` alias, and relative asset paths under Hostinger `/public_html`:** `defaultContentLanguageInSubdir = true` places pages under `/pt/` and `/en/`, so root `public/index.html` must redirect cleanly to `/pt/`, `/resume-cv/` should redirect to `/en/resume/`, and stylesheet links must resolve to existing files in `public/`; pinned by link/asset resolution assertions in Task 2 and Task 7.

---

### File Map

| File | Responsibility |
| --- | --- |
| `.gitignore` | Ignore `public/`, `node_modules/`, `resources/_gen/`, `.hugo_build.lock` |
| `package.json` | Pin `tailwindcss`, `postcss`, `autoprefixer` devDependencies and `test` / `build` scripts |
| `tailwind.config.js` | Configure `darkMode: 'class'`, content globs (`layouts/**/*.html`, `content/**/*.md`), typography/colors |
| `postcss.config.js` | Enable `tailwindcss` and `autoprefixer` for Hugo Pipes `css.PostCSS` |
| `hugo.toml` | Site config (`lazarovbonifacio.com`), `pt`/`en` language blocks, clean menus, author params, markup & minify settings |
| `i18n/pt.toml`, `i18n/en.toml` | UI translation strings (nav labels, buttons, print/copy feedback, filter labels) |
| `assets/css/main.css` | Tailwind directives (`@tailwind base/components/utilities`), component helpers, `@media print` A4 rules |
| `layouts/_default/baseof.html` | HTML5 document shell, `hreflang` tags, Dark Mode anti-FOUC script, Hugo Pipes CSS, header/footer slots |
| `layouts/partials/header.html` | Responsive navbar, active menu link, Dark Mode toggle, `.Translations` language switcher, mobile toggle |
| `layouts/partials/footer.html` | Minimal footer with copyright, quick links, `print:hidden` |
| `layouts/index.html` | Landing page template (hero, 4 core pillars, impact metrics, bio, CTAs) |
| `layouts/_default/portfolio.html` | Portfolio grid template with JS tag filter bar, challenge/architecture/impact summary, repo/demo links |
| `layouts/_default/resume.html` | ATS-friendly Harvard resume template, track switcher (`platform` / `sre`), `window.print()` button |
| `layouts/_default/contact.html` | No-form contact cards with inline SVGs (`LinkedIn`, `WhatsApp`, `E-mail`) + copy email JS |
| `content/pt/_index.md`, `portfolio.md`, `curriculo.md`, `contato.md` | Portuguese content sourced from `docs/master.md` & `docs/WEBSITE_REPOSITIONING_COPY.md` |
| `content/en/_index.md`, `portfolio.md`, `resume.md`, `contact.md` | English content matching `translationKey` and sourced from `docs/master.md` & `docs/WEBSITE_REPOSITIONING_COPY.md` |
| `tests/verify-build.mjs` | `node:test` integration suite verifying `public/` routes, `hreflang`, CSS print rules, no-form rule, and asset links |
| `.github/workflows/deploy.yml` | CI/CD pipeline: install Node deps, Hugo Extended `hugo --minify`, verify build, FTPS deploy to `/public_html` |
| `README.md` | Project tree, prerequisites, local commands, Markdown content editing guide, Hostinger Secrets setup |
| `AGENTS.md` | Architectural invariants, i18n `translationKey` contract, Tailwind/print rules, static-only security rules |

---

### Task 1: Project Scaffolding, Hugo Config & Tailwind/PostCSS Pipeline

**Files:**
- Create: `.gitignore`
- Create: `package.json`
- Create: `tailwind.config.js`
- Create: `postcss.config.js`
- Create: `hugo.toml`
- Create: `assets/css/main.css`
- Create: `i18n/pt.toml`
- Create: `i18n/en.toml`
- Test: `tests/verify-build.mjs`

**Interfaces:**
- Produces:
  - `hugo.toml` with `baseURL = "https://lazarovbonifacio.com/"`, `defaultContentLanguage = "pt"`, `defaultContentLanguageInSubdir = true`, `[languages.pt]` (`contentDir = "content/pt"`, `languageCode = "pt-BR"`, `weight = 1`), `[languages.en]` (`contentDir = "content/en"`, `languageCode = "en-US"`, `weight = 2`), `[params]` (`author = "Lázaro V. Bonifácio"`, `email = "contact@lazarovbonifacio.com"`, `linkedin = "https://www.linkedin.com/in/lazarovbonifacio/"`, `github = "https://github.com/lazarovbonifacio"`, `whatsapp = "https://wa.me/5584988135261"`), and localized `menus.main` entries (`/pt/`, `/pt/portfolio/`, `/pt/curriculo/`, `/pt/contato/` and `/en/`, `/en/portfolio/`, `/en/resume/`, `/en/contact/`).
  - `assets/css/main.css` exposing `@tailwind base; @tailwind components; @tailwind utilities;` plus `@media print` A4 & `#ffffff`/`#000000` rules.
  - `i18n/pt.toml` and `i18n/en.toml` defining keys used by all templates (`nav_toggle`, `theme_toggle`, `lang_switch`, `export_pdf`, `track_platform`, `track_sre`, `filter_all`, `repo_link`, `demo_link`, `copy_email`, `email_copied`, `copy_error`, `footer_rights`, `architecture_label`, `impact_label`).

- [ ] **Step 1: Verify local Hugo Extended availability and initialize test harness**

Check `hugo version` (ensure Hugo Extended `>= 0.139.0` is installed locally before running build verification). Create `tests/verify-build.mjs` with an initial failing test asserting that `public/index.html`, `public/pt/index.html`, and `public/en/index.html` exist after `hugo --minify`.

```js
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const PUBLIC_DIR = path.resolve('public');

test('build outputs root redirect and localized entrypoints', () => {
  assert.ok(fs.existsSync(path.join(PUBLIC_DIR, 'index.html')), 'missing public/index.html');
  assert.ok(fs.existsSync(path.join(PUBLIC_DIR, 'pt', 'index.html')), 'missing public/pt/index.html');
  assert.ok(fs.existsSync(path.join(PUBLIC_DIR, 'en', 'index.html')), 'missing public/en/index.html');
});
```

- [ ] **Step 2: Run the test to confirm it fails before scaffolding**

Run: `rtk node --test tests/verify-build.mjs`
Expected: FAIL with `AssertionError: missing public/index.html`.

- [ ] **Step 3: Create `.gitignore`, `package.json`, `tailwind.config.js`, and `postcss.config.js`**

- `.gitignore`: ignore `public/`, `node_modules/`, `resources/_gen/`, `.hugo_build.lock`, `.DS_Store`.
- `package.json`: define `"private": true`, scripts `"build": "hugo --minify"`, `"dev": "hugo server -D"`, `"test": "node --test tests/verify-build.mjs"`, and `devDependencies` pinning `tailwindcss` (`^3.4.17`), `postcss` (`^8.4.49`), `autoprefixer` (`^10.4.20`).
- `tailwind.config.js`: set `darkMode: 'class'`, `content: ['./layouts/**/*.html', './content/**/*.md']`, extend `fontFamily` with clean system sans/mono stacks (`Inter`, `ui-sans-serif`, `JetBrains Mono`, `ui-monospace`).
- `postcss.config.js`: export `plugins: { tailwindcss: {}, autoprefixer: {} }`.
- Install Node dependencies: run `rtk npm install` (creates `package-lock.json` for deterministic `npm ci` in CI).

- [ ] **Step 4: Create `hugo.toml`, `assets/css/main.css`, `i18n/pt.toml`, and `i18n/en.toml`**

- `hugo.toml`: configure `baseURL = "https://lazarovbonifacio.com/"`, `enableRobotsTXT = true`, `defaultContentLanguage = "pt"`, `defaultContentLanguageInSubdir = true`, `[params]` with Lazaro's metadata, `[languages.pt]` & `[languages.en]` titles/descriptions/menus, and `[markup.goldmark.renderer] unsafe = false`.
- `assets/css/main.css`: include `@tailwind base; @tailwind components; @tailwind utilities;` and foundational `@media print` block (`@page { size: A4; margin: 10mm 12mm; }`, force `html, html.dark, body, *` to `#ffffff` background / `#000000` color with `!important`, hide `.no-print, header, nav, footer`, apply `break-inside: avoid` on `.resume-block` and `break-after: avoid` on `h2, h3`, compact print font sizing for <=2-page Harvard resume).
- `i18n/pt.toml` and `i18n/en.toml`: populate all UI string keys identically across both files.

- [ ] **Step 5: Commit scaffolding & configuration**

Run: `rtk git add .gitignore package.json package-lock.json tailwind.config.js postcss.config.js hugo.toml assets/css/main.css i18n/ tests/verify-build.mjs && rtk git commit -m "chore: scaffold hugo i18n and tailwind postcss pipeline"`

---

### Task 2: Base Layout, Header, Footer, Language Switcher & SEO `hreflang`

**Files:**
- Create: `layouts/_default/baseof.html`
- Create: `layouts/partials/header.html`
- Create: `layouts/partials/footer.html`
- Modify: `tests/verify-build.mjs`

**Interfaces:**
- Consumes: `hugo.toml` (`Site.Menus.main`, `Site.Params`, `Site.Languages`), `i18n/*.toml`, `assets/css/main.css`.
- Produces:
  - `baseof.html` blocks: `{{- block "main" . }}{{- end }}` and `{{- block "scripts" . }}{{- end }}`.
  - `<link rel="alternate" hreflang="{{ .Language.Lang }}" href="{{ .Permalink }}">` for every `.AllTranslations` plus `x-default` pointing to the `pt` translation (or `.Site.BaseURL`).
  - Header controls: `#theme-toggle` button (`aria-label`), `#mobile-menu-toggle` + `#mobile-menu`, and language switcher links with `data-lang-switch` resolving via `.Translations`.

- [ ] **Step 1: Add `hreflang`, CSS bundle, and header/footer assertions to `tests/verify-build.mjs`**

Add tests asserting:
1. Every built localized HTML page contains `rel="alternate" hreflang="pt"` and `rel="alternate" hreflang="en"`.
2. Every `<link rel="stylesheet" href="...">` in built HTML points to an existing non-empty CSS file inside `public/`.
3. The built CSS file contains `@media print`, `A4`, `#fff` / `#ffffff`, `#000` / `#000000`, and `break-inside:avoid` (or `break-inside: avoid`).
4. Header contains `data-lang-switch` and `#theme-toggle`, and both `<header` and `<footer` carry `print:hidden` or `.no-print`.

- [ ] **Step 2: Run tests to verify failure before layout implementation**

Run: `rtk node --test tests/verify-build.mjs`
Expected: FAIL because layouts and content do not exist yet.

- [ ] **Step 3: Implement `layouts/_default/baseof.html`, `layouts/partials/header.html`, and `layouts/partials/footer.html`**

- `baseof.html`:
  - Set `<html lang="{{ .Site.Language.LanguageCode }}">` and inline anti-FOUC script reading `localStorage.getItem('theme')` or `window.matchMedia('(prefers-color-scheme: dark)')` to toggle `.dark` on `document.documentElement`.
  - Render SEO `<title>`, `<meta name="description">`, canonical `<link>`, Open Graph tags, and `<link rel="alternate" hreflang="...">` loop over `.AllTranslations`.
  - Build CSS via Hugo Pipes: `{{ $css := resources.Get "css/main.css" | css.PostCSS | resources.Minify | resources.Fingerprint }}` and `<link rel="stylesheet" href="{{ $css.RelPermalink }}" integrity="{{ $css.Data.Integrity }}">`.
  - Include `header.html`, `<main id="main-content">`, `footer.html`, theme toggle JS listener, and `block "scripts"`.
- `header.html`:
  - Add `print:hidden no-print` classes, brand link (`{{ .Site.Home.RelPermalink }}` showing `Lázaro Bonifácio`), `.Site.Menus.main` loop with active styling (`$current.IsMenuCurrent` / `HasMenuCurrent`), `#theme-toggle` button with sun/moon inline SVGs, and language switcher mapping `.Translations` (fallback `.Site.Home.RelPermalink` when `.Translations` is empty) with `data-lang-switch="{{ .Language.Lang }}"`.
- `footer.html`:
  - Add `print:hidden no-print` classes, copyright with `now.Year` and `.Site.Params.author`, GitHub/LinkedIn links, and Hugo + Tailwind attribution.

- [ ] **Step 4: Commit base layouts and partials**

Run: `rtk git add layouts/_default/baseof.html layouts/partials/header.html layouts/partials/footer.html tests/verify-build.mjs && rtk git commit -m "feat: add base layout, i18n header switcher, and print-hidden footer"`

---

### Task 3: Landing Page Template & Bilingual Home Content (`pt` / `en`)

**Files:**
- Create: `layouts/index.html`
- Create: `content/pt/_index.md`
- Create: `content/en/_index.md`
- Modify: `tests/verify-build.mjs`

**Interfaces:**
- Consumes: `baseof.html` (`define "main"`), `content/{pt,en}/_index.md` front matter (`translationKey: "home"`, `hero`, `stack_groups`, `highlights`, `about`, `cta_primary`, `cta_secondary`).
- Produces: Built `/pt/index.html` and `/en/index.html` plus root `/index.html` redirect to `/pt/`.

- [ ] **Step 1: Add landing page assertions to `tests/verify-build.mjs`**

Assert that `public/pt/index.html` and `public/en/index.html`:
1. Render `Lázaro V. Bonifácio`, DevOps/Cloud/Platform Engineering/SRE positioning, the 4 core architecture/value pillars, impact highlights (`32%`, `35%`, `100% CIS`), and biography.
2. Contain working links to both Portfolio (`/pt/portfolio/` or `/en/portfolio/`) and Resume (`/pt/curriculo/` or `/en/resume/`).
3. Language switcher on `/pt/index.html` points to `/en/` and on `/en/index.html` points to `/pt/`.

- [ ] **Step 2: Implement `layouts/index.html` and create `content/pt/_index.md` and `content/en/_index.md`**

- `layouts/index.html`: render Hero section (`<h1>`, technical subtitle, pitch quote, primary CTA to Portfolio, secondary CTA to Resume), 4 Core Value Pillars & Stack grid iterating `.Params.stack_groups`, Impact Highlights metrics grid iterating `.Params.highlights`, and concise About/Bio section.
- `content/pt/_index.md` & `content/en/_index.md`: set `translationKey: "home"` and populate with the repositioning copy and metrics from [docs/WEBSITE_REPOSITIONING_COPY.md](file:///home/lazrov/Documentos/repos/my_site/docs/WEBSITE_REPOSITIONING_COPY.md) and [docs/master.md](file:///home/lazrov/Documentos/repos/my_site/docs/master.md).

- [ ] **Step 3: Build with Hugo and run `tests/verify-build.mjs`**

Run: `rtk hugo --minify && rtk node --test tests/verify-build.mjs`
Expected: PASS for Task 1, Task 2, and Task 3 assertions.

- [ ] **Step 4: Commit landing page template and content**

Run: `rtk git add layouts/index.html content/pt/_index.md content/en/_index.md tests/verify-build.mjs && rtk git commit -m "feat: add bilingual landing page template and repositioning copy"`

---

### Task 4: Portfolio Page Template, Tag Filtering & Bilingual Content

**Files:**
- Create: `layouts/_default/portfolio.html`
- Create: `content/pt/portfolio.md`
- Create: `content/en/portfolio.md`
- Modify: `tests/verify-build.mjs`

**Interfaces:**
- Consumes: `baseof.html`, `i18n/*.toml` (`filter_all`, `repo_link`, `demo_link`, `architecture_label`, `impact_label`), `content/{pt,en}/portfolio.md` front matter (`layout: "portfolio"`, `translationKey: "portfolio"`, `slug: "portfolio"`, `projects` list with `title`, `summary`, `architecture`, `impact`, `tags`, `repo_url`, `demo_url`).
- Produces: Built `/pt/portfolio/index.html` and `/en/portfolio/index.html` with `data-project-card`, `data-tags`, and `.portfolio-filter-btn[data-tag]` vanilla JS filtering.

- [ ] **Step 1: Add portfolio assertions to `tests/verify-build.mjs`**

Assert that `public/pt/portfolio/index.html` and `public/en/portfolio/index.html`:
1. Exist and cross-link via `data-lang-switch` (`/pt/portfolio/` <-> `/en/portfolio/`).
2. Render `[data-project-card]` elements for `Enterprise AWS Blueprint`, `DevOps Preflight MCP`, `Valinor Multi-Cloud Platform`, and `Simple Machine` (plus `Projeto Asus Brasil — IMD/UFRN`), with `data-tags` covering `Kubernetes`, `Terraform`, `Go`, `AWS`, `CI/CD`, and `Observability`.
3. Include filter buttons (`.portfolio-filter-btn[data-tag="all"]` + tag buttons) and repository/demo links.

- [ ] **Step 2: Run tests to confirm portfolio test fails**

Run: `rtk node --test tests/verify-build.mjs`
Expected: FAIL on missing portfolio HTML files.

- [ ] **Step 3: Implement `layouts/_default/portfolio.html`, `content/pt/portfolio.md`, and `content/en/portfolio.md`**

- `layouts/_default/portfolio.html`: collect unique tags from `.Params.projects`, render accessible filter bar (`aria-pressed`), render responsive project grid with challenge/summary, architecture overview, measurable impact, tech tag pills, repo/demo links, and inline `define "scripts"` vanilla JS filtering cards by `data-tags`.
- `content/pt/portfolio.md` & `content/en/portfolio.md`: set `layout: "portfolio"`, `translationKey: "portfolio"`, `slug: "portfolio"`, and populate the real case studies from [docs/WEBSITE_REPOSITIONING_COPY.md](file:///home/lazrov/Documentos/repos/my_site/docs/WEBSITE_REPOSITIONING_COPY.md) and [docs/master.md](file:///home/lazrov/Documentos/repos/my_site/docs/master.md) (including Observability/SRE tags on relevant telemetry/preflight/platform projects).

- [ ] **Step 4: Build and run tests**

Run: `rtk hugo --minify && rtk node --test tests/verify-build.mjs`
Expected: PASS for all tests through Task 4.

- [ ] **Step 5: Commit portfolio template and content**

Run: `rtk git add layouts/_default/portfolio.html content/pt/portfolio.md content/en/portfolio.md tests/verify-build.mjs && rtk git commit -m "feat: add bilingual portfolio page with real case studies and tag filtering"`

---

### Task 5: ATS-Friendly Exportable Resume (`/curriculo/` & `/resume/`) + `@media print`

**Files:**
- Create: `layouts/_default/resume.html`
- Create: `content/pt/curriculo.md`
- Create: `content/en/resume.md`
- Modify: `assets/css/main.css` (only if print refinement is needed after testing)
- Modify: `tests/verify-build.mjs`

**Interfaces:**
- Consumes: `baseof.html`, `assets/css/main.css`, `i18n/*.toml`, `content/{pt/curriculo.md,en/resume.md}` front matter (`layout: "resume"`, `translationKey: "resume"`, `slug: "curriculo"` / `"resume"`, `aliases: ["/resume-cv/"]` on `en`, `tracks` map for `platform` & `sre` headlines/summaries, `skills` list with `tracks`, `experience` items with `role_platform`/`role_sre` and `bullets` tagged with `tracks`, `career_break`, `projects`, `education`, `certifications`).
- Produces: Built `/pt/curriculo/index.html`, `/en/resume/index.html`, and `/resume-cv/index.html` redirect, with `window.print()` trigger button, `[data-track-btn]` switcher (`platform`, `sre`), and Harvard-model ATS semantic HTML.

- [ ] **Step 1: Add resume, slug-pairing, and print CSS assertions to `tests/verify-build.mjs`**

Assert that:
1. `public/pt/curriculo/index.html`, `public/en/resume/index.html`, and `public/resume-cv/index.html` exist.
2. Language switcher on `/pt/curriculo/` links to `/en/resume/` and language switcher on `/en/resume/` links to `/pt/curriculo/` (verifies `translationKey` cross-slug pairing).
3. Both pages contain a button calling `window.print()`, track switcher controls (`data-track-btn="platform"` and `data-track-btn="sre"`), `Kuberlink` and `Akross` experience blocks, Harvard education/certifications sections, semantic `<article>` / `<h2>` / `<ul>` structure, and `.resume-block` print-break wrappers.
4. Both control bars carry `print:hidden no-print` so buttons never appear in exported PDFs.

- [ ] **Step 2: Run tests to verify failure before resume implementation**

Run: `rtk node --test tests/verify-build.mjs`
Expected: FAIL on missing `/pt/curriculo/index.html` and `/en/resume/index.html`.

- [ ] **Step 3: Implement `layouts/_default/resume.html`, `content/pt/curriculo.md`, and `content/en/resume.md`**

- `layouts/_default/resume.html`:
  - Top control bar (`print:hidden no-print`): track tabs (`Platform / Cloud / DevOps` and `SRE`, default `platform`, toggling `[data-tracks]` visibility on headline, summary, role titles, skills, and tagged bullets/projects via vanilla JS `define "scripts"` + updating `aria-selected`) and primary "Exportar PDF / Imprimir" button with `onclick="window.print()"`.
  - Harvard-model ATS Resume sheet (`max-w-4xl mx-auto`): clean single-column contact header (plain text name, location, phone, email, LinkedIn, GitHub, website), Track Headline & Summary, Technical Skills, Experience (`Kuberlink`, `Akross`, `Bom dia Supermercado`, plus `Career Break`), Featured Projects, Education, and Certifications (`<article class="resume-block">`).
- `content/pt/curriculo.md`: `layout: "resume"`, `translationKey: "resume"`, `slug: "curriculo"`, populated verbatim/faithfully from `pt_br` blocks in [docs/master.md](file:///home/lazrov/Documentos/repos/my_site/docs/master.md).
- `content/en/resume.md`: `layout: "resume"`, `translationKey: "resume"`, `slug: "resume"`, `aliases: ["/resume-cv/"]`, populated faithfully from `en_us` blocks in [docs/master.md](file:///home/lazrov/Documentos/repos/my_site/docs/master.md).

- [ ] **Step 4: Build and run tests**

Run: `rtk hugo --minify && rtk node --test tests/verify-build.mjs`
Expected: PASS including cross-slug `/pt/curriculo/` <-> `/en/resume/` and `@media print` CSS checks.

- [ ] **Step 5: Commit resume template and bilingual content**

Run: `rtk git add layouts/_default/resume.html content/pt/curriculo.md content/en/resume.md assets/css/main.css tests/verify-build.mjs && rtk git commit -m "feat: add Harvard ATS resume template with print styles and role switcher"`

---

### Task 6: No-Form Direct Contact Page (`/contato/` & `/contact/`)

**Files:**
- Create: `layouts/_default/contact.html`
- Create: `content/pt/contato.md`
- Create: `content/en/contact.md`
- Modify: `tests/verify-build.mjs`

**Interfaces:**
- Consumes: `baseof.html`, `i18n/*.toml` (`copy_email`, `email_copied`, `copy_error`), `content/{pt/contato.md,en/contact.md}` front matter (`layout: "contact"`, `translationKey: "contact"`, `slug: "contato"` / `"contact"`, `linkedin`, `whatsapp`, `email`).
- Produces: Built `/pt/contato/index.html` and `/en/contact/index.html` with 3 inline-SVG direct contact cards and vanilla JS clipboard copy handler.

- [ ] **Step 1: Add contact page & no-form assertions to `tests/verify-build.mjs`**

Assert that `public/pt/contato/index.html` and `public/en/contact/index.html`:
1. Exist and cross-link via `data-lang-switch` (`/pt/contato/` <-> `/en/contact/`).
2. Contain **zero** `<form` elements (`!/<form\b/i.test(html)`).
3. Contain `linkedin.com/in/lazarovbonifacio`, `https://wa.me/5584988135261`, `mailto:contact@lazarovbonifacio.com`, at least 3 inline `<svg` icons, and `#copy-email-btn` with `data-email="contact@lazarovbonifacio.com"`.

- [ ] **Step 2: Run tests to verify failure before contact implementation**

Run: `rtk node --test tests/verify-build.mjs`
Expected: FAIL on missing `/pt/contato/index.html` and `/en/contact/index.html`.

- [ ] **Step 3: Implement `layouts/_default/contact.html`, `content/pt/contato.md`, and `content/en/contact.md`**

- `layouts/_default/contact.html`: render 3 accessible cards (LinkedIn external link, WhatsApp `wa.me` external link, E-mail `mailto:` link + `#copy-email-btn` with inline SVG icons). In `define "scripts"`, attach click handler using `navigator.clipboard.writeText(email)` with `document.execCommand('copy')` textarea fallback and temporary `#copy-email-feedback` visual status message (`role="status"`).
- `content/pt/contato.md` & `content/en/contact.md`: set `translationKey: "contact"`, `slug: "contato"` / `"contact"`, and real contact channels from [docs/master.md](file:///home/lazrov/Documentos/repos/my_site/docs/master.md).

- [ ] **Step 4: Build and run tests**

Run: `rtk hugo --minify && rtk node --test tests/verify-build.mjs`
Expected: PASS for all site pages, i18n routes, print CSS, and no-form checks.

- [ ] **Step 5: Commit contact page template and content**

Run: `rtk git add layouts/_default/contact.html content/pt/contato.md content/en/contact.md tests/verify-build.mjs && rtk git commit -m "feat: add direct contact cards with inline SVGs and copy-email JS"`

---

### Task 7: Full Link Integrity Check, CI/CD FTPS Workflow & Documentation

**Files:**
- Create: `.github/workflows/deploy.yml`
- Create: `README.md`
- Create: `AGENTS.md`
- Modify: `tests/verify-build.mjs`

**Interfaces:**
- Consumes: `hugo.toml`, `package.json`, `tests/verify-build.mjs`.
- Produces:
  - `.github/workflows/deploy.yml` running `npm ci`, `hugo --minify`, `npm test`, and `SamKirkland/FTP-Deploy-Action@v4.3.5` with `protocol: ftps`, `server: ${{ secrets.FTP_SERVER }}`, `username: ${{ secrets.FTP_USERNAME }}`, `password: ${{ secrets.FTP_PASSWORD }}`, `local-dir: ./public/`, `server-dir: /public_html/`.
  - `README.md` and `AGENTS.md` documenting exact structure, commands, Markdown update workflow from `docs/master.md`, and operational invariants.

- [ ] **Step 1: Add internal link/asset resolution & workflow sanity assertions to `tests/verify-build.mjs`**

Add tests asserting:
1. Every internal `href` starting with `/` (excluding `//`) across all generated HTML pages resolves to a matching file or `index.html` inside `public/`.
2. `.github/workflows/deploy.yml` references `hugo --minify`, `FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD`, and `/public_html/`.

- [ ] **Step 2: Create `.github/workflows/deploy.yml`, `README.md`, and `AGENTS.md`**

- `.github/workflows/deploy.yml`:
  - Trigger on `push` to `main` and `workflow_dispatch`.
  - Minimal `permissions: { contents: read }`.
  - Steps: `actions/checkout@v4`, `actions/setup-node@v4` (`node-version: '22'`, `cache: 'npm'`), `npm ci`, `peaceiris/actions-hugo@v3` (`hugo-version: '0.145.0'`, `extended: true`), `hugo --minify`, `npm test`, `SamKirkland/FTP-Deploy-Action@v4.3.5` (`protocol: ftps`, `server-dir: /public_html/`).
- `README.md`: document directory tree, prerequisites (Hugo Extended + Node.js 22), local dev/build/test commands (`npm ci`, `hugo server -D`, `hugo --minify`, `npm test`), how to edit `content/pt/` and `content/en/` Markdown front matter while keeping `translationKey` aligned with `docs/master.md`, and Hostinger GitHub Secrets setup.
- `AGENTS.md`: document stack constraints (static-only, no forms, no SaaS APIs, no hardcoded secrets), `translationKey` i18n invariant, Tailwind + `@media print` ATS/Dark Mode override rules, and verification gate (`hugo --minify && npm test`).

- [ ] **Step 3: Run full build and verification suite**

Run: `rtk hugo --minify && rtk node --test tests/verify-build.mjs`
Expected: PASS with 0 failures across all assertions.

- [ ] **Step 4: Commit CI/CD workflow and documentation**

Run: `rtk git add .github/workflows/deploy.yml README.md AGENTS.md tests/verify-build.mjs && rtk git commit -m "docs,ci: add Hostinger FTPS deploy workflow, README, and AGENTS guide"`
