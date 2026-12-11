# Placeholders

These tokens are visible on the site, or are configuration values with no live secret. Replace them before go-live. Do not invent the missing facts in copy.

| Token | Where it appears | What to supply |
| --- | --- | --- |
| `[EMAIL]` | Footer, Contact | Public enquiry address |
| `[PHONE]` | Footer, Contact | Public phone number |
| `[WHATSAPP NUMBER]` | Contact, until `PUBLIC_WHATSAPP_E164` is set | WhatsApp number, digits with country code |
| `[OFFICE ADDRESS]` | Contact | Office address, if it should be published |
| `[HK WAREHOUSE ADDRESS]` | Home, maintenance, Hong Kong | Street address of the Hong Kong spare-parts warehouse |
| `[ONSITE COVERAGE – Hong Kong; precise zones pending]` | Hong Kong location | Districts or sites included in the 2–4 hour attendance |
| `[INSURANCE DETAILS – pending]` | Home, maintenance, Hong Kong | Insurer, limits, exclusions |
| `[RENTAL TERMS – pending]` | Equipment rental | Term, deposit, failure arrangements, rate card if any |
| `[CASE STUDY – pending]` | Home, About | Approved public references, or leave unpublished |
| `[FORM ENDPOINT]` | Enquiry and EOSL forms, until configured | Web3Forms or Formspree URL. See `.env.example` |
| `[FORM ACCESS KEY]` | Forms, Web3Forms only | Access key. Do not commit a real key if the repo is shared |
| `[TURNSTILE SITE KEY]` | Forms | Cloudflare Turnstile site key. Widget stays a placeholder until set |
## Intro film

Home and About each show one film for the page language. `/zh-hk/` plays Cantonese (`intro-yue.mp4`). `/zh-cn/` plays Mandarin (`intro-cmn.mp4`). `/en/` plays English (`intro-en.mp4`). Nothing autoplays. Captions are off until the viewer turns them on. All three films, posters, and caption tracks are in `public/videos/`.
