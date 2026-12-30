export type PublishedApp = {
  slug: string
  name: string
  shortName: string
  packageName: string
  accent: string
  /** Which policy text the app uses. */
  policy: 'stickers' | 'paperledger' | 'spaceinfinity'
}

export const apps: PublishedApp[] = [
  {
    slug: 'clash-royale-stickers',
    name: 'CR Stickers - WhatsApp',
    shortName: 'CR Stickers',
    packageName: 'com.nikunj.ClashRoyaleStickers',
    accent: '#ff7356',
    policy: 'stickers',
  },
  {
    slug: 'genshin-impact-stickers',
    name: 'Genshin Impact Stickers',
    shortName: 'Genshin Stickers',
    packageName: 'com.genshin.stickers',
    accent: '#d8b872',
    policy: 'stickers',
  },
  {
    slug: 'honkai-star-rail-stickers',
    name: 'Honkai: Star Rail Stickers - WhatsApp',
    shortName: 'Honkai: Star Rail',
    packageName: 'com.nikunj.HonkaiStarRailStickers',
    accent: '#6ca8ff',
    policy: 'stickers',
  },
  {
    slug: 'wuthering-waves-stickers',
    name: 'Wuthering Waves Stickers - WhatsApp',
    shortName: 'Wuthering Waves',
    packageName: 'com.evolveddna.wuwastickers',
    accent: '#56d8cb',
    policy: 'stickers',
  },
  {
    slug: 'zenless-zone-zero-stickers',
    name: 'Zenless Zone Zero Stickers - WhatsApp',
    shortName: 'Zenless Zone Zero',
    packageName: 'com.nikunj.ZZZStickers',
    accent: '#e6dd48',
    policy: 'stickers',
  },
  {
    slug: 'paperledger',
    name: 'PaperLedger: Receipt Scanner',
    shortName: 'PaperLedger',
    packageName: 'com.evolveddna.ledger',
    accent: '#7fd1a0',
    policy: 'paperledger',
  },
  {
    slug: 'space-infinity',
    name: 'Space Infinity 3D Solar System',
    shortName: 'Space Infinity',
    packageName: 'evolveddna.spaceinfinity',
    accent: '#d9d2ce',
    policy: 'spaceinfinity',
  },
]

export const playUrl = (packageName: string) =>
  `https://play.google.com/store/apps/details?id=${packageName}`
