import type { CardDefinition } from './types'

/** Volume tiers are the same across both paper grades — declared once. */
const COLUMNS = ['Չափս (սմ)', '5,000+ հ.', '10,000+ հ.']
const SIZES = [
  '42 × 31 × 12',
  '36 × 32 × 15',
  '35 × 26 × 12',
  '31 × 29 × 14',
  '28 × 26 × 11',
  '28 × 22 × 10',
  '20 × 15 × 8'
]

/** One price covers a one-colour logo or no logo at all, so each grade now
 *  has a single table rather than a printed / unprinted pair. */
const TABLE_TITLE = 'Մեկ գույնի լոգոյով կամ առանց լոգոյի'

/** Builds a price table from the seven standard sizes, top to bottom. */
function table(title: string, prices: [string, string][]) {
  return {
    title,
    rows: SIZES.map((size, i) => ({ size, prices: prices[i]! }))
  }
}

export const gurgenHarutyunyanCard: CardDefinition = {
  slug: 'gurgen-harutyunyan',
  template: 'packaging',

  meta: {
    title: 'Ecopack — Կրաֆտ թղթե տոպրակներ անմիջապես արտադրողից',
    description: 'Ecopack — կրաֆտ թղթե տոպրակների արտադրություն Հայաստանում։ Անհատական տպագրություն Ձեր լոգոյով, մեծածախ գներ, սննդային անվտանգության սերտիֆիկատ։',
    themeColor: '#0E0E10',
    ogTitle: 'Ecopack — Կրաֆտ թղթե տոպրակներ անմիջապես արտադրողից',
    ogDescription: 'Որակյալ արտադրություն · Անհատական տպագրություն · Մեծածախ գներ',
    ogImage: '/cards/gurgen-harutyunyan/bags.jpg',
    schemaType: 'Organization'
  },

  brand: {
    orgName: 'Ecopack',
    logoPath: '/cards/gurgen-harutyunyan/logo.png',
    faviconPath: '/cards/gurgen-harutyunyan/favicon.png',
    accentColor: '#0E0E10',
    accentColorSecondary: '#D3AF68'
  },

  contact: {
    phoneIntl: '+37493999913',
    phoneDisplay: '093 99 99 13',
    email: 'info@ecopackgroup.am',
    whatsapp: true,
    telegramUrl: 'https://t.me/+37493999913',
    viberUrl: 'viber://chat?number=+37493999913',
    instagramUrl: 'https://www.instagram.com/ecopackarmenia',
    address: 'Երևան, Էջմիածնի մայրուղի, գ. Մուսալեռ'
  },

  gallery: {
    photos: [],
    videos: []
  },

  // Single language by design — the client asked for Armenian only, so this
  // template carries no locale map and renders no language switcher.
  packagingContent: {
    hero: {
      headlineLine1: 'Կրաֆտ թղթե',
      headlineLine2: 'տոպրակներ',
      subline: 'Ուղիղ մատակարարում անմիջապես արտադրողից',
      cta: 'Զանգահարել'
    },

    // These are the partner panel's list items: the separate icon strip above
    // it repeated three of them, so the two were merged into one block and the
    // longer wording kept as each item's detail clause.
    features: [
      { icon: 'leaf', label: 'GNS-100 (խտություն 100գ/մ²)' },
      {
        icon: 'shield',
        label: 'Առաջնային հումք՝ սննդի անվտանգության սերտիֆիկատով',
        detail: 'լիովին անվնաս'
      },
      {
        icon: 'gift',
        label: 'Անվճար նմուշներ',
        detail: 'որակին տեղում ծանոթանալու համար'
      },
      {
        icon: 'printer',
        label: 'Անհատական տպագրություն՝ սկսած 5,000-ից',
        detail: 'Ձեր լոգոյով և դիզայնով'
      },
      { icon: 'recycle', label: 'Վերամշակված հումք՝ ավելի մատչելի' }
    ],

    banner: {
      line1: 'Որակյալ արտադրանք՝',
      line2: 'մրցունակ գներով'
    },

    partner: {
      title: 'Հարգելի՛ գործընկեր',
      intro: 'Ecopack ընկերությունն առաջարկում է փոխշահավետ համագործակցություն մեծածախ մատակարարման ծավալներով։'
    },

    pricing: {
      tiers: [
        {
          title: 'Առաջին կարգի թուղթ — 100 գ/մ²',
          note: '+ Ունի սննդային անվտանգության սերտիֆիկատ • 100% Էկոլոգիապես մաքուր և անվնաս',
          columns: COLUMNS,
          tables: [
            table(TABLE_TITLE, [
              ['75 դր.', '70 դր.'],
              ['70 դր.', '65 դր.'],
              ['62 դր.', '57 դր.'],
              ['54 դր.', '49 դր.'],
              ['49 դր.', '44 դր.'],
              ['45 դր.', '40 դր.'],
              ['39 դր.', '34 դր.']
            ])
          ],
          footnote: 'Մեկ գույն տպագրությամբ (լոգոյով) կամ առանց տպագրության'
        },
        {
          title: 'Երկրորդ կարգի թուղթ — 100 գ/մ²',
          titleLine2: '(վերամշակված հումք)',
          // Temporarily off the page at the client's request; flip to false
          // (or drop the line) to show it again.
          hidden: true,
          columns: COLUMNS,
          tables: [
            // Five drams under the first grade at every size, the same spread
            // the two grades carried before.
            table(TABLE_TITLE, [
              ['70 դր.', '65 դր.'],
              ['65 դր.', '60 դր.'],
              ['57 դր.', '52 դր.'],
              ['49 դր.', '44 դր.'],
              ['44 դր.', '39 դր.'],
              ['40 դր.', '35 դր.'],
              ['34 դր.', '29 դր.']
            ])
          ]
        }
      ],
      notes: [
        'Նշվածները ստանդարտ չափսերն են, անհատական չափսեր՝ մինչև 42 սմ բարձրություն, 31 սմ լայնություն, 15 սմ բացվածք',
        'Մանրածախ պատվերներ (մինչև 5,000 հատ)՝ առանց լոգոյի, պայմանագրային առանձին գնով',
        'Տրամադրում ենք նմուշներ՝ որակին տեղում ծանոթանալու համար'
      ]
    },

    contact: {
      callLabel: 'Զանգահարել',
      whatsapp: 'WhatsApp',
      telegram: 'Telegram',
      viber: 'Viber',
      orderNote: 'Պատվերներն ընդունվում են հեռախոսով, WhatsApp, Telegram կամ Viber հավելվածներով'
    }
  }
}
