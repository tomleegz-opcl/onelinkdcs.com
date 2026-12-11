# ONE LINK Data Centre Service

Preview site for [www.onelinkdcs.com](https://www.onelinkdcs.com). Hong Kong is the first market, and the wider market is Asia. The domain is registered and **not live**. This repository does not change DNS.

ONE LINK Data Centre Service Limited is a joint venture between Shenzhen Vode Communications Co., Ltd. (深圳網度科技有限公司) and ONE LINK (HK) TECHNOLOGY CO., LIMITED. After the first mention, the short forms are 深圳網度, 深圳网度, and Vode. The public brand remains ONE LINK Data Centre Service.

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
- Contact (enquiry form and WhatsApp placeholder)

There is no equipment-sales page. Do not add one.

## Service catalogue and sources

Copy is taken from the 2026 AIDC service deck (English “Full-Lifecycle AIDC Services” and the matching Chinese deck), the public site [global.one-link.net](https://global.one-link.net), and the owner brief for the Hong Kong hardware offer. Statistics, client names, certificates, phone numbers and street addresses from those sources are **not** published. See the open questions below.

| Service | Page | Source |
| --- | --- | --- |
| Operations and facilities | `/services/operations-and-maintenance/` | Deck “Data Center Operations”; public page “Operations & Maintenance” (facility and IT operations, remote hands, site manager, ITIL-style control, colocation support, audit) |
| Data centre infrastructure maintenance | `/services/infrastructure-maintenance/` | Owner brief for facility M&E (power, cooling, fire protection, water). Listed before IT equipment maintenance |
| Third-party maintenance and spare parts | `/services/maintenance-and-spare-parts/` | Deck “Warranty & Maintenance” and facility warranty; public page “After-Sales Maintenance”. Hong Kong warehouse, 2–4 hour onsite attendance, failed-drive retention, commercial insurance, SLA packages and China Telecom Hong Kong: owner brief |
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

The registered domain is [https://www.onelinkdcs.com](https://www.onelinkdcs.com). It is not live. Do not create DNS records from this repository.

A plain `npm run build` uses these defaults:

- `SITE_URL` is `https://www.onelinkdcs.com` (origin only, no path).
- `BASE_PATH` is empty, so pages are served from `/`.
- `public/CNAME` contains `www.onelinkdcs.com` for a later custom-domain deploy.
- `public/.nojekyll` is present so a branch deploy would not drop `_astro`.
- `.github/workflows/deploy-github-pages.yml` is the production workflow and is **not enabled**. Push does not run it. A manual run also does nothing unless the repository variable `ENABLE_GITHUB_PAGES_DEPLOY` is `true`.

Do not enable that workflow until the owner says the production site is finished. When that day comes:

1. Push this project to GitHub.
2. Settings → Pages → Source: GitHub Actions.
3. Settings → Secrets and variables → Actions → Variables → `ENABLE_GITHUB_PAGES_DEPLOY` = `true`.
4. Uncomment the `push` trigger in the workflow if deploys should follow `main`.
5. Only then add DNS at the registrar. GitHub’s current apex records are the four A records `185.199.108.153`, `185.199.109.153`, `185.199.110.153` and `185.199.111.153`. A `www` name is a CNAME to `<user>.github.io`. Confirm those addresses in GitHub’s own Pages docs before using them. Enabling the custom domain in the GitHub UI is separate from this repo and should wait with the DNS change.

## Test site on GitHub Pages

`.github/workflows/pages.yml` deploys a test build of `main` to [tomleegz-opcl/onelinkdcs.com](https://github.com/tomleegz-opcl/onelinkdcs.com). The address is [https://tomleegz-opcl.github.io/onelinkdcs.com/](https://tomleegz-opcl.github.io/onelinkdcs.com/).

That build sets `SITE_URL=https://tomleegz-opcl.github.io`, `BASE_PATH=/onelinkdcs.com`, and `DEPLOY_ENV=test`. Pages send `noindex, nofollow`. `robots.txt` is `Disallow: /`. The `CNAME` file is left out, so the test site does not claim `www.onelinkdcs.com`. No DNS records are created.

Forms cannot use Pages Functions here. They POST to a third-party endpoint (`PUBLIC_FORM_ENDPOINT`). Web3Forms also needs `PUBLIC_FORM_ACCESS_KEY`. Formspree uses only the form URL. Turnstile loads only after `PUBLIC_TURNSTILE_SITE_KEY` is set. See `.env.example` and `PLACEHOLDERS.md`.

## Intro film

`src/components/IntroVideo.astro` is on Home and About. `/zh-hk/` plays Cantonese, `/zh-cn/` plays Mandarin, and `/en/` plays English.

## Open questions for the owner

1. **Email and phone.** The public site shows `marketing@one-link.net` and a hotline field. Neither is copied. What should `[EMAIL]` and `[PHONE]` be for www.onelinkdcs.com? Leave the site on `[EMAIL]` until that is decided.
2. **Addresses.** The public site publishes a Hong Kong office (Kingsford Industrial Building, San Po Kong). This site uses `[OFFICE ADDRESS]` and `[HK WAREHOUSE ADDRESS]`. Confirm both, and whether that office is the warehouse.
3. **Onsite map.** 2–4 hour attendance is stated for Hong Kong. Which districts or sites are inside it?
4. **Insurance.** Commercial insurance is mentioned without an insurer or a limit. What may be said?
5. **China Telecom Hong Kong.** The sentence is neutral and there is no logo. Confirm the approved wording, and whether a logo will be licensed.
6. **Figures.** The public site and the deck quote years of operation, cabinets, devices under maintenance, points of presence and depot counts (including 18+, 375K+, 670K+, 250+, 40+). None are on this site. Which figures belong to this company and may be published?
7. **Licences and ISO.** The public site refers to telecom licences (IDC, CDN, ISP, data transmission) and to ISO/IEC 20000 and ISO/IEC 27001 alignment. This site does not claim them. What, if anything, may ONE LINK Data Centre Service say?
8. **Incident clock.** The deck shows indicative priority times, including a 15-minute response. The site uses only the Hong Kong packages you specified (5×8 NBD, 7×24×4, custom, 2–4 hour onsite). Should the indicative tiers be added?
9. **Values line.** Public site: Sincerity, Simplicity, Excellence, Distinction. Deck: Integrity, Simplicity, Excellence, Originality. The site uses the public-site set.
10. **Brand list.** The site uses the brief: Cisco, Huawei, H3C, Dell, Lenovo, Inspur, Fortinet, Dell EMC, Juniper, NetApp, F5. The deck’s repair slide shows further manufacturer names that are not listed. Add or drop any?
11. **H100 / H200 / H800.** Named from the brief. The deck describes chip-level repair without those model names. Confirm the list.
12. **Rental.** Confirm categories, term lengths, and whether a rate card should replace `[RENTAL TERMS – pending]`.
13. **Free EOSL check.** Included from the brief. Confirm the deliverable (the site promises a written view of exposure and options, with no fee and no obligation).
14. **Case studies.** The deck has project references with sites and figures. None are published. `[CASE STUDY – pending]`. Which stories, names or numbers are approved?
15. **GPU supply slide.** The deck has a slide on supplying GPUs, memory and drives. It is omitted because equipment sales is out of scope. Confirm delivery projects must not describe hardware sales.
16. **“Five pillars” and network.** The public homepage says five lines and mentions a global network, but there is no network service page. This site does not add one. Should connectivity be its own page, and what exactly is offered?
17. **IT asset disposition.** Not in the sources, so not offered. Say if a later page is required.
18. **Intro films.** English, Cantonese, and Mandarin films are in `public/videos/`.
