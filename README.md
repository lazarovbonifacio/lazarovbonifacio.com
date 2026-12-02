# lazarovbonifacio.com — Bilingual DevOps / Platform / SRE Portfolio & Resume

100% static, open-source bilingual (`pt` / `en`) portfolio and Harvard-model ATS resume site for **Lázaro V. Bonifácio**, built with **Hugo Extended** and **Tailwind CSS v3**, and deployed via FTPS to Hostinger Single Web Hosting.

## Directory Structure

```text
.
├── .github/workflows/deploy.yml   # CI build, verification, and FTPS deploy to /domains/lazarovbonifacio.com/public_html/
├── assets/css/main.css            # Tailwind directives + @media print A4 / Dark Mode overrides
├── content/
│   ├── pt/                        # Portuguese: _index.md, portfolio.md, curriculo.md, contato.md, links.md
│   └── en/                        # English (default): _index.md, portfolio.md, resume.md, contact.md, links.md
├── docs/                          # Content & resume sources of truth (master.md, WEBSITE_REPOSITIONING_COPY.md)
├── i18n/                          # UI strings (pt.toml, en.toml)
├── layouts/
│   ├── _default/                  # baseof.html, portfolio.html, resume.html, contact.html, links.html
│   ├── partials/                  # header.html (nav, theme toggle, lang switcher), footer.html
│   └── index.html                 # Landing page template
├── static/
│   ├── links/index.html           # Root /links/ redirect to /en/links/
│   ├── qr/                        # Pre-generated QR SVGs for /pt/links/ and /en/links/
│   └── resume-cv/index.html       # Legacy root /resume-cv/ redirect to /en/resume/
├── tests/verify-build.mjs         # Node.js build & link integrity test suite
├── hugo.toml                      # Multilingual site config, menus, and author params
├── package.json                   # Tailwind/PostCSS devDependencies and npm scripts
├── postcss.config.js              # PostCSS plugins (tailwindcss, autoprefixer)
└── tailwind.config.js             # Dark mode class strategy and content globs
```

## Prerequisites

- **Hugo Extended** (`>= 0.139.0`; CI pins `0.145.0`)
- **Node.js** `22+` and `npm`

## Local Development, Build & Verification

```bash
# Install Tailwind CSS, PostCSS, postcss-cli, and Autoprefixer
npm ci

# Start local live-reload server
npm run dev
# (equivalent to: hugo server -D)

# Build minified static site into public/
npm run build
# (equivalent to: hugo --minify)

# Run automated HTML/CSS/link/workflow verification suite
npm test
# (equivalent to: node --test tests/verify-build.mjs)
```

## Updating Bilingual Content

All resume blocks and positioning copy trace back to [docs/master.md](docs/master.md) and [docs/WEBSITE_REPOSITIONING_COPY.md](docs/WEBSITE_REPOSITIONING_COPY.md):

1. Edit the corresponding Markdown front matter in **both** `content/pt/` and `content/en/`:
   - Landing: `content/pt/_index.md` <-> `content/en/_index.md` (`translationKey: "home"`)
   - Portfolio: `content/pt/portfolio.md` <-> `content/en/portfolio.md` (`translationKey: "portfolio"`)
   - Resume: `content/pt/curriculo.md` <-> `content/en/resume.md` (`translationKey: "resume"`)
   - Contact: `content/pt/contato.md` <-> `content/en/contact.md` (`translationKey: "contact"`)
   - Links: `content/pt/links.md` <-> `content/en/links.md` (`translationKey: "links"`)
2. Preserve `translationKey` identically across paired files so Hugo's `.Translations`, language switcher, and `hreflang` tags stay linked across localized slugs (`/pt/curriculo/` <-> `/en/resume/`).
3. Run `hugo --minify && npm test` before committing.

## Hostinger FTPS Deployment Setup

In GitHub repository **Settings → Secrets and variables → Actions**, configure:

| Secret | Value |
| --- | --- |
| `FTP_SERVER` | Hostinger FTP/FTPS hostname (e.g., `ftp.lazarovbonifacio.com` or server IP) |
| `FTP_USERNAME` | Hostinger FTP account username |
| `FTP_PASSWORD` | Hostinger FTP account password |

Pushes to `main` (or manual `workflow_dispatch` runs) install dependencies, compile `public/` with `hugo --minify`, run `npm test`, and upload `./public/` over FTPS to `/domains/lazarovbonifacio.com/public_html/`.
