# Yucore Industrial — English site

Static site for [gzyucore.com](https://gzyucore.com/), the English site of Guangzhou Xiaoyu Import & Export Co., Ltd. (广州市小彧进出口有限公司), trading as Yucore Industrial.

Yucore is an electrical supply and export company in Nansha, Guangzhou. It is not the manufacturer of the equipment it quotes. The lead range is power instruments and switchgear electrical equipment.

GitHub Pages serves this repository as static files. There is no build step. `CNAME` stays `gzyucore.com`.

## What a visitor can do

- Home, five electrical product groups, and one page per device
- Six cabinet types, each with a set quotation
- Eight industry pages (equipment types only — no project claims)
- About, FAQ, and an on-site quote form plus WhatsApp
- Older category URLs still resolve, either as a real page or as a redirect to the new one

Public email on every page: summer@yucore.ltd. Phone and WhatsApp: +86 150 1848 5957.

Markets named on this site: the Middle East, Europe, and the United States.

## Quote form — one setup step

The form posts to [FormSubmit](https://formsubmit.co/). The single config value is the `action` on `#quote-form` in `quote/index.html`:

`https://formsubmit.co/summer@yucore.ltd`

No access key is stored in the repository. This pull request does not mean mail is already arriving.

1. After this site is published, open `https://gzyucore.com/quote/`.
2. Submit one test inquiry with a real note that it is a test.
3. Open the activation message FormSubmit sends to **summer@yucore.ltd** and confirm it.
4. Submit a second test and confirm it arrives in that mailbox.

Until step 3 is done, do not treat the form as delivering mail. WhatsApp and summer@yucore.ltd still work. If JavaScript is available, a failed delivery shows those alternatives on the form. Without JavaScript, the browser posts the form directly and FormSubmit redirects to `/quote/thanks/` after it accepts the inquiry.

## www certificate — owner DNS step

Checked 2026-11-30, and **not changed by the repository**:

- `https://gzyucore.com/` presents a certificate for `gzyucore.com`.
- `https://www.gzyucore.com/` presents a certificate for `*.github.io`, which does not match `www`. Browsers stop before any redirect.
- DNS: apex `A` → `185.199.108.153`. The name `www` has no `CNAME`. It also answers as `A` → `185.199.108.153`.
- The `CNAME` file in this repo correctly contains only `gzyucore.com`. Do not change it to `www`.

GitHub Pages issues the www certificate only after `www` is a CNAME to the account's Pages host. Repository files cannot issue that certificate.

At the DNS host (nameservers `ns1.myhostadmin.net` and `ns2.myhostadmin.net`):

1. Remove the `A` record on the host `www` (currently `185.199.108.153`). A `CNAME` cannot share the name with an `A` record. If `www` is only covered by a wildcard, still add the specific record below; do not use a wildcard for this name. GitHub warns that wildcard DNS records are a takeover risk.
2. Add a `CNAME`:
   - Host: `www`
   - Target: `xiaoyultd.github.io`
   - Do not point `www` at `gzyucore.com`.
   - Do not point `www` at `yucore-power-meter.github.io`. That is the repository name, not the Pages host. The target must not include the repository name.
3. Leave the apex `A` records in place or the site will go offline. GitHub's published Pages addresses are all four:
   - `185.199.108.153`
   - `185.199.109.153`
   - `185.199.110.153`
   - `185.199.111.153`
   The apex currently has only the first. Adding the other three is GitHub's redundancy guidance. Optional `AAAA` records: `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`.
4. In GitHub: Settings → Pages → Custom domain stays `gzyucore.com`. After the `www` CNAME resolves, turn on **Enforce HTTPS**.

Confirm in a browser: `https://www.gzyucore.com/` should show a certificate whose names include `www.gzyucore.com`, then redirect to `https://gzyucore.com/`. Issuance can take time after DNS is correct. Re-check the IP list against [GitHub's custom-domain documentation](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site) on the day the records are edited.

## Fonts

`fonts/yucore-han.woff2` is a subset of Droid Sans Fallback so the legal name renders 彧 (U+5F67) and 进 (U+8FDB). See `fonts/NOTICE.txt`. Inter is under `fonts/OFL.txt`.
