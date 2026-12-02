# AGENTS.md — Repository Engineering & Operational Invariants

## Architecture & Stack Constraints

- **100% static output only:** Hugo Extended compiles templates and Tailwind CSS v3 (via Hugo Pipes `css.PostCSS`) into `public/`. Never introduce databases, PHP, WordPress, server-side runtimes, or third-party SaaS form/API dependencies.
- **No contact forms:** `/pt/contato/` and `/en/contact/` must never contain `<form>` elements. Use direct channels (LinkedIn, WhatsApp `wa.me`, `mailto:` + vanilla JS clipboard copy).
- **No hardcoded secrets:** Deployment credentials must only be referenced via GitHub Actions secrets (`FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD`) in `.github/workflows/deploy.yml`.
- **Markdown safety:** Keep `[markup.goldmark.renderer] unsafe = false` in `hugo.toml`.

## Bilingual i18n Contract

- Default language is `en` with `defaultContentLanguageInSubdir = true` (`/en/` and `/pt/`).
- Every localized page pair **must** share the exact same `translationKey` in front matter (`home`, `portfolio`, `resume`, `contact`, `links`) so `.Translations`, `data-lang-switch`, and `<link rel="alternate" hreflang="...">` pair cross-slug routes (`/pt/curriculo/` <-> `/en/resume/`, `/pt/contato/` <-> `/en/contact/`).
- Every UI label key in `i18n/pt.toml` must exist in `i18n/en.toml` (and vice versa).
- Keep `languageCode` and `languageName` in `hugo.toml` for compatibility with CI's Hugo `0.145.0` until CI is upgraded beyond `0.158.0`.
- Legacy `/resume-cv/` redirect lives at `static/resume-cv/index.html` (and `aliases: ["/resume-cv/"]` on `content/en/resume.md`).

## Styling & ATS Print Rules (`assets/css/main.css`)

- Dark Mode uses `darkMode: 'class'` toggled on `<html>` with an anti-FOUC inline script in `layouts/_default/baseof.html`.
- `@media print` **must** always:
  - Set `@page { size: A4; margin: 10mm 12mm; }`.
  - Force `#ffffff` background and `#000000` text with `!important` on `html`, `html.dark`, `body`, and descendants so Dark Mode never bleeds into PDF exports.
  - Hide `.no-print`, `.hidden`, `body > header`, `body > header nav`, and `body > footer` (`display: none !important`; never match `.resume-header` inside `.resume-sheet`).
  - Keep `.resume-block` and `.resume-sheet li` with `break-inside: avoid`, `.resume-job-head` with `break-after: avoid`, and compact typography targeting at most 2 A4 pages.

## Verification Gate

Before any commit or completion claim, run:

```bash
hugo --minify && npm test
```

All tests in `tests/verify-build.mjs` must pass with 0 failures.
