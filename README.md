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

## Updating an app

App names, package names, colors, and URL slugs are maintained in `src/apps.ts`. Shared policy language lives in `src/pages/PrivacyPolicy.tsx`.

> Privacy policies should be reviewed whenever an app adds a new SDK, account system, analytics service, backend, permission, or data use.
