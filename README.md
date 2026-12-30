# Evolved DNA Privacy Center

Privacy-policy site for Android apps published by **Evolved DNA**. The site is built with React, TypeScript, and Vite and deploys automatically to GitHub Pages after every push to `main`.

## Local development

```bash
npm install
npm run dev
```

## Production checks

```bash
npm run lint
npm run build
```

## Privacy-policy URLs

After GitHub Pages is enabled for this repository with **GitHub Actions** as its source:

- CR Stickers: `https://nikunj3011.github.io/Google-Play-Policy/#/privacy/clash-royale-stickers`
- Genshin Impact Stickers: `https://nikunj3011.github.io/Google-Play-Policy/#/privacy/genshin-impact-stickers`
- Honkai: Star Rail Stickers: `https://nikunj3011.github.io/Google-Play-Policy/#/privacy/honkai-star-rail-stickers`
- Wuthering Waves Stickers: `https://nikunj3011.github.io/Google-Play-Policy/#/privacy/wuthering-waves-stickers`
- Zenless Zone Zero Stickers: `https://nikunj3011.github.io/Google-Play-Policy/#/privacy/zenless-zone-zero-stickers`
- PaperLedger: Receipt Scanner: `https://nikunj3011.github.io/Google-Play-Policy/#/privacy/paperledger`
- Space Infinity 3D Solar System: `https://nikunj3011.github.io/Google-Play-Policy/#/privacy/space-infinity`

## Updating an app

App names, package names, colors, and URL slugs are maintained in `src/apps.ts`. Each app's `policy` value picks its text:

- `stickers`: `src/pages/StickerPolicy.tsx`, shared by all sticker apps.
- `paperledger`: `src/pages/PaperLedgerPolicy.tsx`. The app shows the same wording under Settings, About, so change both together.
- `spaceinfinity`: `src/pages/SpaceInfinityPolicy.tsx`. The Space-App repository keeps a spare copy in `play-store/privacy-policy.html`.

The page layout is in `src/components/PolicyPage.tsx`.

> Privacy policies should be reviewed whenever an app adds a new SDK, account system, analytics service, backend, permission, or data use.
