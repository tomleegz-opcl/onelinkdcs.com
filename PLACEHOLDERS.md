# Placeholders

These tokens are visible on the site, or are configuration values with no live secret. Replace them before go-live. Do not invent the missing facts in copy.

The site does not publish an email address or a phone number. The inquiry form is the only contact method. Enquiry and EOSL forms post to FormSubmit at `https://formsubmit.co/tom@one-link.net` unless `PUBLIC_FORM_ENDPOINT` overrides that with a hashed alias.

| Token | Where it appears | What to supply |
| --- | --- | --- |
| `[OFFICE ADDRESS]` | Contact | Office address, if it should be published |
| `[HK WAREHOUSE ADDRESS]` | Home, maintenance, Hong Kong | Street address of the Hong Kong spare-parts warehouse |
| `[ONSITE COVERAGE – Hong Kong; precise zones pending]` | Hong Kong location | Districts or sites included in the 2–4 hour attendance |
| `[INSURANCE DETAILS – pending]` | Home, maintenance, Hong Kong | Insurer, limits, exclusions |
| `[RENTAL TERMS – pending]` | Equipment rental | Term, deposit, failure arrangements, rate card if any |
| `PUBLIC_FORM_ENDPOINT` | Optional override of the form action | Hashed FormSubmit alias, if the plain address should be replaced |
| `[TURNSTILE SITE KEY]` | Forms, only when Turnstile is enabled | Cloudflare Turnstile site key. The widget is omitted until set |
## Intro film

Home and About each show one film for the page language. `/zh-hk/` plays Cantonese (`intro-yue.mp4`). `/zh-cn/` plays Mandarin (`intro-cmn.mp4`). `/en/` plays English (`intro-en.mp4`). Nothing autoplays. Captions are off until the viewer turns them on. All three films, posters, and caption tracks are in `public/videos/`.
