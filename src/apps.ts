export type StickerApp = {
  slug: string
  name: string
  shortName: string
  packageName: string
  accent: string
}

export const apps: StickerApp[] = [
  {
    slug: 'clash-royale-stickers',
    name: 'CR Stickers - WhatsApp',
    shortName: 'CR Stickers',
    packageName: 'com.nikunj.ClashRoyaleStickers',
    accent: '#ff7356',
  },
  {
    slug: 'genshin-impact-stickers',
    name: 'Genshin Impact Stickers',
    shortName: 'Genshin Stickers',
    packageName: 'com.genshin.stickers',
    accent: '#d8b872',
  },
  {
    slug: 'honkai-star-rail-stickers',
    name: 'Honkai: Star Rail Stickers - WhatsApp',
    shortName: 'Honkai: Star Rail',
    packageName: 'com.nikunj.HonkaiStarRailStickers',
    accent: '#6ca8ff',
  },
  {
    slug: 'wuthering-waves-stickers',
    name: 'Wuthering Waves Stickers - WhatsApp',
    shortName: 'Wuthering Waves',
    packageName: 'com.evolveddna.wuwastickers',
    accent: '#56d8cb',
  },
  {
    slug: 'zenless-zone-zero-stickers',
    name: 'Zenless Zone Zero Stickers - WhatsApp',
    shortName: 'Zenless Zone Zero',
    packageName: 'com.nikunj.ZZZStickers',
    accent: '#e6dd48',
  },
]

export const playUrl = (packageName: string) =>
  `https://play.google.com/store/apps/details?id=${packageName}`
