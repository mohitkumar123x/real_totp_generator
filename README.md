# Real TOTP Generator — Free Online RFC 6238 Two-Factor Authentication (2FA) Tools

[![Live Site](https://img.shields.io/badge/Live%20Site-realtotpgenerator.com-10b981?style=flat-square)](https://realtotpgenerator.com/en/)
[![RFC 6238](https://img.shields.io/badge/Standard-RFC%206238%20TOTP-3b82f6?style=flat-square)](https://datatracker.ietf.org/doc/html/rfc6238)
[![Built with Astro](https://img.shields.io/badge/Built%20with-Astro-ff5d01?style=flat-square)](https://astro.build/)
[![MIT License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](./LICENSE)

**Real TOTP Generator** ([realtotpgenerator.com](https://realtotpgenerator.com/en/)) is a **100% client-side, privacy-first online TOTP generator and 2FA utility suite**. Generate RFC 6238 compliant 6-digit and 8-digit two-factor authentication codes, validate and debug TOTP codes with clock drift inspection, scan 2FA QR codes, build `otpauth://` QR codes, and decode Google Authenticator export batches (`otpauth-migration://`) directly in your browser using the native **Web Crypto API**—your Base32 secrets never leave your device.

> **Try the Live Tools:** [Online TOTP Generator](https://realtotpgenerator.com/en/) · [All 2FA Tools Hub](https://realtotpgenerator.com/en/tools/) · [2FA & TOTP Security Guides](https://realtotpgenerator.com/en/blog/)

---

## Screenshots

### Online TOTP Generator & Local Vault
![Real TOTP Generator — Free RFC 6238 online two-factor authentication code generator with QR scanner, SHA-1/SHA-256/SHA-512 support, and local vault](docs/screenshots/totp-generator-home.jpg)

### Free Online 2FA & TOTP Security Tools Hub
![Free Online 2FA and TOTP Security Tools hub — Online TOTP Generator, TOTP QR Code Scanner, otpauth QR Generator, and Google Authenticator Export Decoder](docs/screenshots/2fa-tools-hub.jpg)

---

## Included 2FA & TOTP Utilities

| Tool | Description | Live URL |
| :--- | :--- | :--- |
| **Online TOTP Generator** | Generate live 6 or 8-digit RFC 6238 codes from any Base32 secret with SHA-1, SHA-256, and SHA-512 support, auto-copy, and a local browser vault. | [realtotpgenerator.com/en/](https://realtotpgenerator.com/en/) |
| **TOTP QR Code Scanner & Reader** | Scan any 2FA QR code via webcam, image upload, or `Ctrl+V` screenshot paste to extract the Base32 secret and `otpauth://` parameters. | [realtotpgenerator.com/en/totp-qr-scanner/](https://realtotpgenerator.com/en/totp-qr-scanner/) |
| **otpauth:// URI & 2FA QR Generator** | Convert any Base32 secret key, issuer, and account label into a standard scannable `otpauth://` QR code and downloadable PNG. | [realtotpgenerator.com/en/otpauth-qr-generator/](https://realtotpgenerator.com/en/otpauth-qr-generator/) |
| **Google Authenticator Export Decoder** | Decode Google Authenticator batch transfer QR codes (`otpauth-migration://`) offline to extract individual Base32 secrets and standalone QR codes. | [realtotpgenerator.com/en/google-auth-export-decoder/](https://realtotpgenerator.com/en/google-auth-export-decoder/) |
| **Online TOTP Validator & Debugger** | Verify 6 or 8-digit TOTP codes against any Base32 secret with ±1/±2 clock drift tolerance, custom Unix timestamps, and RFC 6238 HMAC debug output. | [realtotpgenerator.com/en/totp-validator/](https://realtotpgenerator.com/en/totp-validator/) |
| **All 2FA Tools Directory** | Browse all client-side 2FA and TOTP utilities in one place. | [realtotpgenerator.com/en/tools/](https://realtotpgenerator.com/en/tools/) |

---

## 2FA & TOTP Security Guides

Explore in-depth, practical guides on two-factor authentication, authenticator apps, and RFC 6238 cryptography on the [TOTP Generator Blog](https://realtotpgenerator.com/en/blog/):

- **[TOTP vs SMS 2FA: Why Authenticator Codes Are Safer (2026)](https://realtotpgenerator.com/en/blog/totp-vs-sms-2fa/)** — Compare TOTP, SMS OTP, Email OTP, and HOTP against SIM swapping and SS7 attacks.
- **[How TOTP Works (RFC 6238): Visual Guide & SHA-1 vs SHA-256](https://realtotpgenerator.com/en/blog/how-totp-works-rfc-6238/)** — 5-step visual pipeline, RFC 6238 formula, and SHA-1 vs SHA-256 vs SHA-512 comparison.
- **[How to Set Up 2FA with an Authenticator App (5-Step Guide)](https://realtotpgenerator.com/en/blog/how-to-setup-2fa/)** — Step-by-step checklist from choosing an authenticator app to storing backup codes safely.
- **[Best 2FA Authenticator Apps & Password Managers (2026 Comparison)](https://realtotpgenerator.com/en/blog/best-authenticator-apps/)** — Side-by-side 2026 comparison of 1Password, Bitwarden, Proton Pass, Google Authenticator, Microsoft Authenticator, and YubiKey 5 Series.
- **[Safe Online TOTP Generators: Danhersam & 2FA.live Alternatives (2026)](https://realtotpgenerator.com/en/blog/danhersam-totp-alternative/)** — Objective comparison of browser-based TOTP generators, offline support, QR tooling, and Web Crypto security.
- **[How to Export Google Authenticator Codes (2026 Guide)](https://realtotpgenerator.com/en/blog/export-google-authenticator-codes/)** — Step-by-step walkthrough for exporting Google Authenticator accounts via QR transfer and migrating to 1Password, Bitwarden, or Proton Pass.

---

## Key Features & Architecture

- **100% Client-Side Execution:** All HMAC-SHA-1 / SHA-256 / SHA-512 hashing uses the browser's native `crypto.subtle` Web Crypto API. Zero secrets or QR images are ever sent to a backend server.
- **Works Offline:** Once loaded, code generation, QR scanning (`jsqr`), QR creation (`qrcode`), and Google Authenticator protobuf decoding work without network requests.
- **25-Language Localization:** Localized core pages (`/`, `/about/`, `/blog/`) across 25 languages (`en`, `es`, `ja`, `fr`, `de`, `pt`, `ko`, `it`, `zh-cn`, `zh-tw`, `ar`, `nl`, `tr`, `pl`, `ru`, `id`, `vi`, `th`, `hi`, `sv`, `da`, `no`, `cs`, `uk`, `ro`).
- **SEO & Structured Data:** Static HTML output via Astro, `WebApplication`, `Article`, `CollectionPage`, `FAQPage`, and `BreadcrumbList` JSON-LD schemas, clean `hreflang` mapping, and a curated [XML Sitemap](https://realtotpgenerator.com/sitemap-index.xml).

---

## Project Structure

```text
/
├── docs/
│   └── screenshots/          # README product screenshots
├── public/
│   ├── _headers              # Static security & cache headers
│   ├── _redirects            # 301/302 redirect rules
│   └── robots.txt            # Crawler directives & sitemap pointer
├── src/
│   ├── components/           # Navbar, Footer, TotpGenerator, ToolSwitcher, Vault, FAQ, etc.
│   ├── i18n/                 # 25 language dictionaries & translation utilities
│   ├── layouts/              # Base SEO layout (canonical, robots, hreflang, JSON-LD)
│   └── pages/
│       ├── [lang]/           # Localized home, about, blog hub, and legal pages
│       └── en/               # Standalone English tools hub, 2FA tools, and blog guides
├── astro.config.mjs          # Astro + Tailwind CSS v4 + Sitemap filter config
└── package.json
```

---

## Local Development & Build

```sh
# Install dependencies
npm install

# Start local dev server at http://localhost:4321
npm run dev

# Build static production site to ./dist/
npm run build

# Preview production build locally
npm run preview
```

---

## Trust, Legal & Contact

- [About Real TOTP Generator](https://realtotpgenerator.com/en/about/)
- [Privacy Policy](https://realtotpgenerator.com/en/privacy/)
- [Terms of Service](https://realtotpgenerator.com/en/terms/)
- [Disclaimer](https://realtotpgenerator.com/en/disclaimer/)
- [Contact Us](https://realtotpgenerator.com/en/contact/)

---

## License

This project is licensed under the [MIT License](./LICENSE).
