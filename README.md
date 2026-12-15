# ONE LINK Data Centre Service

Site for [www.onelinkdcs.com](https://www.onelinkdcs.com). Hong Kong is the first market, and the wider market is Asia. This repository does not change DNS and does not change GitHub Pages settings.

ONE LINK Data Centre Service is a brand of ONE LINK (HK) TECHNOLOGY CO., LIMITED, working in partnership with Shenzhen Vode Communications Co., Ltd. (深圳網度科技有限公司). After the first mention, the short forms are 深圳網度, 深圳网度, and Vode. The public brand remains ONE LINK Data Centre Service.

## Preview locally

```bash
npm install
npm run build
npm run preview
```

Open `http://localhost:4321/`. `/` redirects to `/zh-hk/`. Simplified Chinese is at `/zh-cn/`. English is at `/en/`. The switcher order is 繁, 简, EN.

For a watch server while editing: `npm run dev`.

## Offline folder

`npm run build:offline` writes `dist-offline/` and does not change the GitHub Pages build. Unzip that folder and double-click `index.html`. Links are relative and name `index.html`, so navigation works from `file://`. The enquiry form cannot be delivered without a network. The three intro films are included.

## Pages

`/zh-hk/`, `/zh-cn/`, and `/en/` each have:

- Home
- Services, plus one page per service family
- Supported brands (one section per brand)
- Locations, and Hong Kong
- Free EOSL health check (booking form)
- About
- Contact (inquiry form)

There is no equipment-sales page. Do not add one.

## Service catalogue and sources

Copy is taken from the 2026 AIDC service deck (English “Full-Lifecycle AIDC Services” and the matching Chinese deck), the public site [global.one-link.net](https://global.one-link.net), and the owner brief for the Hong Kong hardware offer. Statistics, client names, certificates, phone numbers and street addresses from those sources are **not** published. See the open questions below.

| Service | Page | Source |
| --- | --- | --- |
| Operations and facilities | `/services/operations-and-maintenance/` | Deck “Data Center Operations”; public page “Operations & Maintenance” (facility and IT operations, remote hands, site manager, ITIL-style control, colocation support, audit) |
| Data centre infrastructure maintenance | `/services/infrastructure-maintenance/` | Owner brief for facility M&E (power, cooling, fire protection, water). Listed before IT equipment maintenance |
| Third-party maintenance and spare parts | `/services/maintenance-and-spare-parts/` | Deck “Warranty & Maintenance” and facility warranty; public page “After-Sales Maintenance”. Hong Kong warehouse, 2–4 hour onsite attendance, failed-drive retention, and SLA packages: owner brief |
| GPU and compute server repair | `/services/gpu-compute-repair/` | Deck chip-level / BGA repair sequence. H100, H200 and H800: owner brief. No repair location and no transport details |
| Equipment rental | `/services/equipment-rental/` | Owner brief. The deck and the public site do not describe a rate card. Terms stay `[RENTAL TERMS – pending]` |
| Multi-vendor technical support | `/services/technical-support/` | Owner brief, read against the deck’s engineering and firmware support. Separate from a parts contract and from resident operations |
| GPU full-stack delivery | `/services/gpu-full-stack-delivery/` | Deck “GPU Full-Stack Delivery” and the public GPU page (rack, InfiniBand/RoCE, scheduling, CUDA and named frameworks, acceptance). The deck’s hardware-supply slide is omitted |

Also on the site, not separate families: free EOSL health check (owner brief; the public site describes EOSL cover, not a free check), supported brands (owner list), Hong Kong location page.

Not offered: planning and construction (removed at the owner’s request), IT asset disposition, and a network / points-of-presence product. The public homepage still describes a build service; this site does not.

## Add a language

Locales are the list in `src/i18n/locales.ts`, in switcher order. Traditional Chinese (`zh-hk`) is the default: `/` redirects there, and `x-default` points at it. Astro’s i18n config imports that list (`prefixDefaultLocale`, so every URL is prefixed). Page templates are shared (`src/pages/[locale]/`). A new language is the config entry plus a content folder.

Prepared names, not enabled: `th`, `vi`, `id`, `ms`, `en-sg`.

1. Add an entry to `localeDefs` in `src/i18n/locales.ts` (`path`, BCP 47 `code`, `htmlLang`, `hreflang`, `ogLocale`, switcher labels).
2. Put every browser tag that should match in `codes` (for example `zh-HK` and `zh-Hant-HK`). `astro.config.mjs` reads that list.
3. Copy `src/content/en/` to `src/content/<path>/` and translate. `index.ts` must `satisfy` the `Dict` type. The build loads every folder under `src/content/*/index.ts` and fails if a configured locale has no folder.
4. `npm run build` and open `/<path>/`.

Hong Kong Traditional Chinese uses 伺服器, not 服务器.

## Add a location

Locations are data in `src/data/catalog.ts`.

1. The id must already be in `locationIds`, or you add one there and in `marketNames` for every language.
2. Add the id to `activeLocationIds`.
3. Add a `locations.<id>` block (the `LocationCopy` shape) in each content folder.
4. Rebuild. `/locations/<id>/` is generated in every language. Until then, the locations index lists the market as not yet published, with no address.

`singapore` is already in the index as a later market. Promoting it is the three steps above. Do not publish an address you have not been given.

## Production site

The public address is [https://www.onelinkdcs.com](https://www.onelinkdcs.com). This repository does not create DNS records and does not change the GitHub Pages custom domain. The owner points the domain at Pages.

A plain `npm run build` uses these defaults:

- `SITE_URL` is `https://www.onelinkdcs.com` (origin only, no path). Canonical, hreflang, Open Graph, and JSON-LD use that origin.
- `BASE_PATH` is empty, so pages and assets are served from `/`.
- `ALLOW_INDEXING` is on only when the value is exactly `true`. The production workflow sets it to `true`. Content pages then send `index, follow`. `robots.txt` allows crawling and names `https://www.onelinkdcs.com/sitemap-index.xml`. A copy of that sitemap index is also written to `/sitemap.xml`. The root redirect, the 404 page, and each contact thank-you page stay `noindex` and are left out of the sitemap.
- `public/CNAME` contains `www.onelinkdcs.com`. The production build keeps that file in the output. A build with `DEPLOY_ENV=test` removes it.
- `public/.nojekyll` is present so a branch deploy would not drop `_astro`.

`.github/workflows/deploy-github-pages.yml` is the only workflow that deploys. A push to `main` builds with `SITE_URL=https://www.onelinkdcs.com`, an empty `BASE_PATH`, `DEPLOY_ENV=production`, and `ALLOW_INDEXING=true`, then publishes the `dist` folder. The former test workflow (`.github/workflows/pages.yml`) is removed so a second deploy cannot race this one.

Search indexing is on for that production build. To turn it off again, change `ALLOW_INDEXING: true` to `ALLOW_INDEXING: false` in `.github/workflows/deploy-github-pages.yml` and push. The root redirect, the 404 page, and each contact thank-you page stay `noindex` either way.

Forms cannot use Pages Functions here. Enquiry and EOSL forms POST to FormSubmit. The default action is `https://formsubmit.co/tom@one-link.net`. Set `PUBLIC_FORM_ENDPOINT` to a hashed FormSubmit alias when that plain address should be replaced. FormSubmit’s captcha stays on. Turnstile loads only after `PUBLIC_TURNSTILE_SITE_KEY` is set. See `.env.example` and `PLACEHOLDERS.md`. The first real submission activates FormSubmit; do not send a test from this repository.

## Intro film

`src/components/IntroVideo.astro` is on Home and About. `/zh-hk/` plays Cantonese, `/zh-cn/` plays Mandarin, and `/en/` plays English.

## Open questions for the owner

1. **Public contact.** The inquiry form is the main contact method and posts to FormSubmit for `tom@one-link.net`. The Hong Kong office phone is +852 2138 9377. No email address is published.
2. **Addresses.** The Hong Kong office address is published on the contact page and in the footer. The warehouse street address is not published.
3. **Onsite map.** 2–4 hour attendance is stated for Hong Kong. Which districts or sites are inside it?
4. **Insurance.** The site says ONE LINK will take out appropriate commercial insurance for its maintenance services. It does not name an insurer or a coverage amount.
5. **Telecom partners.** The site says ONE LINK works with local telecom partners in Hong Kong. It does not name a carrier and does not show a partner logo.
6. **Figures.** The public site and the deck quote years of operation, cabinets, devices under maintenance, points of presence and depot counts (including 18+, 375K+, 670K+, 250+, 40+). None are on this site. Which figures belong to this company and may be published?
7. **Licences and ISO.** The public site refers to telecom licences (IDC, CDN, ISP, data transmission) and to ISO/IEC 20000 and ISO/IEC 27001 alignment. This site does not claim them. What, if anything, may ONE LINK Data Centre Service say?
8. **Incident clock.** The deck shows indicative priority times, including a 15-minute response. The site uses only the Hong Kong packages you specified (5×8 NBD, 7×24×4, custom, 2–4 hour onsite). Should the indicative tiers be added?
9. **Values line.** Public site: Sincerity, Simplicity, Excellence, Distinction. Deck: Integrity, Simplicity, Excellence, Originality. The site uses the public-site set.
10. **Brand list.** The site uses the brief: Cisco, Huawei, H3C, Dell, Lenovo, Inspur, Fortinet, Dell EMC, Juniper, NetApp, F5. The deck’s repair slide shows further manufacturer names that are not listed. Add or drop any?
11. **H100 / H200 / H800.** Named from the brief. The deck describes chip-level repair without those model names. Confirm the list.
12. **Rental.** Confirm categories, term lengths, and whether a rate card should replace `[RENTAL TERMS – pending]`.
13. **Free EOSL check.** Included from the brief. Confirm the deliverable (the site promises a written view of exposure and options, with no fee and no obligation).
14. **Project references.** Home and About do not include a reference section. Do not add client names or campus figures unless the owner supplies an approved story.
15. **GPU supply slide.** The deck has a slide on supplying GPUs, memory and drives. It is omitted because equipment sales is out of scope. Confirm delivery projects must not describe hardware sales.
16. **“Five pillars” and network.** The public homepage says five lines and mentions a global network, but there is no network service page. This site does not add one. Should connectivity be its own page, and what exactly is offered?
17. **IT asset disposition.** Not in the sources, so not offered. Say if a later page is required.
18. **Intro films.** English, Cantonese, and Mandarin films are in `public/videos/`.
