# linu public website and legal documents

Static GitHub Pages site: public landing page and multilingual legal documents
for linu (EN / DE / ES). **Go-live texts** (self-maintained; stand in
`js/site.js` → `OPERATOR.lastUpdated`).

## Operator fields (`js/site.js`)

Operator block: **LinuLab – Fabian Schmid** (Kleingewerbe), Augsburg address,
`linuteam@yahoo.com`. Imprint lists **USt-IdNr. DE465871191**; commercial register
not applicable. Do **not** publish Steuernummer or W-IdNr. Unterscheidungsmerkmal.
After edits, redeploy Pages (copy into `C:\website` / `fabianschmid25/linu-privacy`
and push `main`).

The published texts cover:

- GDPR-oriented privacy categories, purposes, children (16+), deletion rules
- No advertising / no sale of family media
- Terms: content licence, invites, acceptable use, Linu Plus / store billing
- Website local-storage note (language preference; no ad cookies)

## Live URLs

```text
https://littlelinu.com/index.html
https://littlelinu.com/privacy.html?lang=en
https://littlelinu.com/terms.html?lang=en
https://littlelinu.com/imprint.html?lang=en
https://littlelinu.com/delete-account.html
```

## Social store redirects

Share these in TikTok / Instagram / YouTube bios or posts:

```text
https://littlelinu.com/go/tiktok/
https://littlelinu.com/go/instagram/
https://littlelinu.com/go/youtube/
```

In-app „Linu teilen“ uses one link for every recipient (`utm_medium=app_share`):

```text
https://littlelinu.com/go/app/
```

Shared invite codes (members → invite) link to their own source (`utm_medium=invite`, App Store `ct=invite`):

```text
https://littlelinu.com/go/invite/
```

Behaviour (`js/store.js`):

- **Android** → Google Play (`app.linu`) with UTM (`utm_source=tiktok|instagram|youtube`, `utm_medium=social`, `utm_campaign=linu_store`)
- **iOS** → App Store (`IOS_APP_STORE_ID` in `js/store.js`, campaign `ct=…`)
- **Other / desktop** → `index.html?src=…` with both store buttons (same UTM / campaign params on clicks)

Landing buttons keep the warm custom shape, with Apple/Play glyphs. On iOS the App Store button is primary (Play quieter); on Android the reverse; desktop both equal.

No website analytics cookies — attribution is via store campaign parameters (Play Console / App Store Connect). Keep `IOS_APP_STORE_ID` in sync with the app (`lib/storePresence.ts`).

Use the privacy URL in Google Play Console and App Store Connect. Use
`https://littlelinu.com/delete-account.html` as the account-deletion web
resource in Play Console Data safety. Keep the repository public so store
reviewers can access the documents.

App Settings already link Privacy / Terms / Imprint via `constants/legal.ts`.
Complete Play Data safety / Age Rating from the production SDK configuration.

## Redeploy

1. Copy contents of this `website/` directory into the Pages repo root (`C:\website`).
2. Commit and push `main`.
3. Confirm Pages deploy and language selectors on the live URLs above.
