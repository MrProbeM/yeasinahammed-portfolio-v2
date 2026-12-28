# yeasinahammed.com — Portfolio v2

Modernized v2 redesign of **[yeasinahammed.com](https://yeasinahammed.com)** built as a safe staging/preview repository before merging into the live `yeasinahammed-portfolio` repo.

## What’s new in v2

- **Unified Editorial Bento Design System (`static/v2.css`, `static/v2.js`)**: Shared across the Homepage, Consulting, Insights (index + all 18 articles), About, Contact, and Terms — zero build step, zero framework bloat.
- **Explicit Light & Dark Mode Toggle**: Instant theme switcher in the floating glass navbar with `localStorage` persistence and zero-flash boot script.
- **AI Products & Live Builds Lab**: Showcases Yeasin’s latest 2026 AI agents, Bangla Voice AI platform, DokaanAI WhatsApp Agent, Explainable Credit Scoring, Garment Payslip Checker, Truck Fare Predictor, TL-Jira, and Merchant Pulse with filter pills and live demo links.
- **Interactive Visual Stories + Lightbox**: Tabbed Field & Stage / Student Years scroll-snap galleries with click-to-zoom fullscreen lightbox.
- **Searchable & Filterable Insights Hub**: Live keyword search + topic filter pills across all 18 long-form articles.
- **One-click Copy Email + Toast Notifications** and fixed the Bohubrihi badge lookup in the certification marquee.
- **100% SEO & Agent Layer Preserved**: Every `<title>`, meta description, keywords, canonical URL (`https://yeasinahammed.com/...`), OpenGraph/Twitter Card, JSON-LD schema (`Person`, `Organization`, `WebSite`, `ProfessionalService`, `ProfilePage`, `ContactPage`, `CollectionPage`, `Article`, `FAQPage`, `BreadcrumbList`), GA4 (`G-ZR10JV6SPK`), Firebase + FormSubmit contact backend, WebMCP registration, `.htaccess`, `robots.txt`, `sitemap.xml`, `llms.txt`, `index.md`, and `.well-known/mcp/server-card.json` are kept intact.

## Merging into Live (`yeasinahammed-portfolio`)

Because all internal navigation uses relative paths (`./consulting/`, `./insights/`, `../`) and all `/assets/` photos point to `https://yeasinahammed.com/assets/...`, this codebase works identically on both **GitHub Pages preview** and the **live custom domain (`yeasinahammed.com`)** without touching existing `/assets/` media files on the server.
