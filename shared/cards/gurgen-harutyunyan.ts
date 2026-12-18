import type { CardDefinition } from './types'

/** Volume tiers are the same across both paper grades — declared once. */
const COLUMNS = ['Չափս (սմ)', '5,000+ հ.', '15,000+ հ.', '50,000+ հ.']
const SIZES = ['42 × 31 × 12', '35 × 26 × 12', '28 × 22 × 10', '20 × 15 × 8']

/** Builds a price table from the four standard sizes, top to bottom. */
function table(title: string, prices: [string, string, string][]) {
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
            table('Տպագրությամբ (Լոգոյով)', [
              ['85 դր.', '80 դր.', '75 դր.'],
              ['75 դր.', '70 դր.', '65 դր.'],
              ['65 դր.', '60 դր.', '55 դր.'],
              ['55 դր.', '50 դր.', '45 դր.']
            ]),
            table('Առանց տպագրության', [
              ['70 դր.', '65 դր.', '60 դր.'],
              ['60 դր.', '55 դր.', '50 դր.'],
              ['50 դր.', '45 դր.', '40 դր.'],
              ['40 դր.', '35 դր.', '30 դր.']
            ])
          ]
        },
        {
          title: 'Երկրորդ կարգի թուղթ — 100 գ/մ²',
          titleLine2: '(վերամշակված հումք)',
          columns: COLUMNS,
          tables: [
            table('Տպագրությամբ (Լոգոյով)', [
              ['80 դր.', '75 դր.', '70 դր.'],
              ['70 դր.', '65 դր.', '60 դր.'],
              ['60 դր.', '55 դր.', '50 դր.'],
              ['50 դր.', '45 դր.', '40 դր.']
            ]),
            table('Առանց տպագրության', [
              ['65 դր.', '60 դր.', '55 դր.'],
              ['55 դր.', '50 դր.', '45 դր.'],
              ['45 դր.', '40 դր.', '35 դր.'],
              ['35 դր.', '30 դր.', '25 դր.']
            ])
          ]
        }
      ],
      notes: [
        '15,000+ հատ պատվերին՝ -5 դրամ/հատ • 50,000+ հատ պատվերին՝ -10 դրամ/հատ',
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
