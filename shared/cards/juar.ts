import type { CardDefinition } from './types'

export const juarCard: CardDefinition = {
  slug: 'juar',
  template: 'cleaning-service',
  // Russian-speaking clientele — the card opens in RU rather than the
  // platform-wide Armenian default.
  defaultLocale: 'ru',

  meta: {
    title: 'JUAR — Салон красоты & Барбершоп',
    description: 'JUAR — салон красоты и барбершоп: мужские и женские стрижки, борода, окрашивание, укладки и брови. Онлайн-запись.',
    themeColor: '#2F2C28',
    ogTitle: 'JUAR — Салон красоты & Барбершоп',
    ogDescription: 'Мужские и женские стрижки, моделирование бороды, окрашивание, укладки и брови. Онлайн-запись.',
    schemaType: 'BeautySalon'
  },

  // Light warm concrete, sampled from the salon's own wall, with the logo's
  // gold as the only accent. `bone`/`paper` are explicit because the usual
  // derivation drops saturation to almost nothing at 97% lightness and lands
  // on plain white — a warm off-white page has to be set directly.
  // heroFrom/heroTo are explicit for two reasons: the gold accent would
  // otherwise derive a bright amber section background, and this pair is
  // tuned by hand as a wide light-concrete → near-black sweep, which reads
  // far more like the real wall than a flat mid-grey. heroFrom sits at the
  // lightest grey that still holds white text (contrast 3.2 against `bone`);
  // lifting it further needs the section text flipped to dark first.
  theme: {
    dark: '#4A4741',
    accent: '#B9A57A',
    bone: '#F7F4EE',
    paper: '#FBF9F5',
    heroFrom: '#8C8880',
    heroTo: '#2F2C28'
  },

  brand: {
    orgName: 'JUAR',
    logoPath: '/cards/juar/logo.jpg',
    faviconPath: '/cards/juar/favicon.png',
    accentColor: '#4A4741',
    accentColorSecondary: '#B9A57A'
  },

  contact: {
    phoneIntl: '+79524469691',
    phoneDisplay: '+7 (952) 446-96-91',
    // Not advertised by the salon — they route messaging through Telegram.
    whatsapp: false,
    telegramUrl: 'https://t.me/JUAR_NN',
    instagramUrl: 'https://www.instagram.com/juarstudio',
    bookingUrl: 'https://dikidi.ru/2033076'
  },

  gallery: {
    photos: [],
    videos: []
  },

  content: {
    ru: {
      hero: {
        title1: 'JUAR',
        title2: 'Studio',
        tagline: 'Салон красоты и барбершоп — стрижки, борода, окрашивание и укладки в одном месте.',
        seeContacts: 'Контакты',
        share: 'Поделиться',
        shareCopied: 'Скопировано',
        scroll: 'Прокрутить'
      },
      giftCard: {
        eyebrow: 'Подарок',
        titleLine1: 'Подарите заботу',
        titleLine2: 'о себе.',
        cardBrand: 'JUAR',
        cardSub: 'Подарочная карта',
        cardNoLabel: 'Номер карты',
        valueLine: 'Любая сумма · На любую услугу · Без срока действия',
        description: 'На день рождения, праздник или просто хороший повод — подарок, который всегда уместен.',
        ctaPrimary: 'Получить подарочную карту',
        ctaSecondary: 'или спросите в салоне'
      },
      services: {
        eyebrow: 'Что мы делаем',
        title: 'Услуги',
        bookThis: 'Записаться',
        popularLabel: 'Популярное',
        items: [
          { title: 'Модельная стрижка', description: '30 мин. Мужская стрижка с подбором формы под тип волос и черты лица.', price: 'от 800 ₽', popular: true },
          { title: 'Сложная стрижка', description: '45 мин. Фейд, кроп, андеркат, цезарь, площадка и другие технически сложные формы.', price: '1000 ₽' },
          { title: 'Комплекс: стрижка + борода', description: '1 ч. Полное обновление образа за один визит — стрижка и моделирование бороды.', price: '1500 ₽' },
          { title: 'Моделирование бороды', description: '1 ч. Придание формы, окантовка и уход.', price: 'от 700 ₽' },
          { title: 'Оформление бороды', description: '1 ч. Коррекция контура и длины.', price: '700 ₽' },
          { title: 'Укладка мужская', description: '1 ч. Мытьё и укладка стайлинговыми средствами.', price: '800 ₽' },
          { title: 'Пробор', description: 'Выбритый пробор как деталь стрижки.', price: '100 ₽' },
          { title: 'Женская стрижка', description: '30 мин. Стрижка с учётом структуры волос и формы лица.', price: '800 ₽' },
          { title: 'Сложная женская стрижка', description: '40 мин. Каре, каскад и другие многослойные формы.', price: '1000 ₽' },
          { title: 'Окрашивание', description: '1 ч. Подбор оттенка и окрашивание.', price: 'от 2500 ₽' },
          { title: 'Причёска женская (простая)', description: '1 ч. Укладка для повседневного или делового образа.', price: '1800 ₽' },
          { title: 'Причёска сложная', description: '1 ч. Вечерняя или свадебная укладка.', price: '3500 ₽' },
          { title: 'Коррекция бровей', description: '20 мин. Придание формы бровям.', price: '700 ₽' },
          { title: 'Окрашивание бровей', description: '20 мин. Подбор оттенка и окрашивание бровей.', price: '800 ₽' }
        ]
      },
      contact: {
        eyebrow: 'Свяжитесь с нами',
        title: 'Скажите привет',
        call: 'Позвонить',
        whatsapp: 'WhatsApp',
        phoneLabel: 'Телефон',
        emailLabel: 'Эл. почта',
        addressLabel: 'Адрес',
        booking: 'Онлайн-запись',
        hoursLabel: 'Часы работы',
        hoursValue: 'Ежедневно'
      },
      about: {
        eyebrow: 'О нас',
        title: 'О нас',
        quote: 'Хороший образ начинается с внимания к деталям.',
        paragraph: 'JUAR — салон красоты и барбершоп, где мужской и женский залы работают под одной крышей. Мы одинаково внимательно относимся и к классической стрижке, и к сложному окрашиванию, и подбираем образ под каждого гостя, а не по шаблону.'
      },
      gallery: {
        eyebrow: 'Наши работы',
        title: 'Галерея',
        photoLabel: 'Фото',
        videoLabel: 'Видео',
        comingSoon: 'Видео появится скоро',
        close: 'Закрыть'
      },
      footer: {
        privacy: 'Конфиденциальность',
        terms: 'Условия'
      },
      dock: {
        call: 'Позвонить',
        whatsapp: 'WhatsApp',
        gift: 'Подарочная карта'
      },
      dialog: {
        giftTitle: 'Подарочная карта',
        giftEyebrow: 'Свяжитесь с нами',
        bookTitlePrefix: 'Запись:',
        promptGift: 'Если хотите заказать подарочную карту, напишите нам или позвоните.',
        promptService: (service: string) => `Если хотите записаться на «${service}», напишите нам или позвоните.`,
        waMessageGift: 'Здравствуйте, хочу заказать подарочную карту.',
        waMessageService: (service: string) => `Здравствуйте, хочу записаться на «${service}».`,
        whatsapp: 'WhatsApp',
        call: 'Позвонить',
        close: 'Закрыть'
      }
    },
    hy: {
      hero: {
        title1: 'JUAR',
        title2: 'Studio',
        tagline: 'Գեղեցկության սրահ և բարբերշոփ՝ սանրվածք, մորուք, ներկում և հարդարում մեկ վայրում։',
        seeContacts: 'Կոնտակտներ',
        share: 'Կիսվել',
        shareCopied: 'Պատճենվեց',
        scroll: 'Ոլորել'
      },
      giftCard: {
        eyebrow: 'Նվեր',
        titleLine1: 'Նվիրիր հոգատարություն',
        titleLine2: 'ինքդ քեզ։',
        cardBrand: 'JUAR',
        cardSub: 'Նվեր-քարտ',
        cardNoLabel: 'Քարտի Հ/Հ',
        valueLine: 'Ցանկացած գումար · Ցանկացած ծառայության · Առանց ժամկետի',
        description: 'Ծննդյան օրվա, տոնի կամ ուղղակի լավ առիթի համար՝ նվեր, որը միշտ տեղին է։',
        ctaPrimary: 'Ստանալ նվեր-քարտ',
        ctaSecondary: 'կամ հարցրեք սրահում'
      },
      services: {
        eyebrow: 'Ինչ ենք անում',
        title: 'Ծառայություններ',
        bookThis: 'Ամրագրել',
        popularLabel: 'Ամենապահանջված',
        items: [
          { title: 'Մոդելային կտրվածք', description: '30 րոպե։ Տղամարդու կտրվածք՝ ձևի ընտրությամբ ըստ մազի տեսակի և դեմքի գծերի։', price: '800 ₽-ից', popular: true },
          { title: 'Բարդ կտրվածք', description: '45 րոպե։ Ֆեյդ, կրոպ, անդերկատ, ցեզար, հարթակ և այլ տեխնիկապես բարդ ձևեր։', price: '1000 ₽' },
          { title: 'Կոմպլեքս՝ կտրվածք + մորուք', description: '1 ժամ։ Ամբողջական թարմացում մեկ այցով՝ կտրվածք և մորուքի ձևավորում։', price: '1500 ₽' },
          { title: 'Մորուքի ձևավորում', description: '1 ժամ։ Ձևի տրում, եզրագծում և խնամք։', price: '700 ₽-ից' },
          { title: 'Մորուքի հարդարում', description: '1 ժամ։ Ուրվագծի և երկարության շտկում։', price: '700 ₽' },
          { title: 'Տղամարդու հարդարում', description: '1 ժամ։ Լվացում և հարդարում ստայլինգ միջոցներով։', price: '800 ₽' },
          { title: 'Բաժանվածք', description: 'Սափրված բաժանվածք՝ որպես կտրվածքի դետալ։', price: '100 ₽' },
          { title: 'Կանացի կտրվածք', description: '30 րոպե։ Կտրվածք՝ հաշվի առնելով մազի կառուցվածքը և դեմքի ձևը։', price: '800 ₽' },
          { title: 'Բարդ կանացի կտրվածք', description: '40 րոպե։ Կարե, կասկադ և այլ բազմաշերտ ձևեր։', price: '1000 ₽' },
          { title: 'Ներկում', description: '1 ժամ։ Երանգի ընտրություն և ներկում։', price: '2500 ₽-ից' },
          { title: 'Կանացի սանրվածք (պարզ)', description: '1 ժամ։ Հարդարում ամենօրյա կամ գործնական տեսքի համար։', price: '1800 ₽' },
          { title: 'Բարդ սանրվածք', description: '1 ժամ։ Երեկոյան կամ հարսանեկան հարդարում։', price: '3500 ₽' },
          { title: 'Հոնքերի շտկում', description: '20 րոպե։ Հոնքերին ձև տալը։', price: '700 ₽' },
          { title: 'Հոնքերի ներկում', description: '20 րոպե։ Երանգի ընտրություն և հոնքերի ներկում։', price: '800 ₽' }
        ]
      },
      contact: {
        eyebrow: 'Կապվեք մեզ հետ',
        title: 'Ասեք բարև',
        call: 'Զանգել',
        whatsapp: 'WhatsApp',
        phoneLabel: 'Հեռախոս',
        emailLabel: 'Էլ. փոստ',
        addressLabel: 'Հասցե',
        booking: 'Առցանց գրանցում',
        hoursLabel: 'Աշխատանքային ժամեր',
        hoursValue: 'Ամեն օր'
      },
      about: {
        eyebrow: 'Մեր մասին',
        title: 'Մեր մասին',
        quote: 'Լավ տեսքը սկսվում է դետալների նկատմամբ ուշադրությունից։',
        paragraph: 'JUAR-ը գեղեցկության սրահ և բարբերշոփ է, որտեղ տղամարդու և կանացի սրահները աշխատում են մեկ տանիքի տակ։ Մենք նույնքան ուշադիր ենք և՛ դասական կտրվածքի, և՛ բարդ ներկման նկատմամբ, և տեսքն ընտրում ենք ամեն հյուրի համար առանձին, ոչ թե կաղապարով։'
      },
      gallery: {
        eyebrow: 'Մեր աշխատանքը',
        title: 'Պատկերասրահ',
        photoLabel: 'Լուսանկար',
        videoLabel: 'Տեսանյութ',
        comingSoon: 'Տեսանյութը շուտով կհասանելի կլինի',
        close: 'Փակել'
      },
      footer: {
        privacy: 'Գաղտնիություն',
        terms: 'Պայմաններ'
      },
      dock: {
        call: 'Զանգել',
        whatsapp: 'WhatsApp',
        gift: 'Նվեր-քարտ'
      },
      dialog: {
        giftTitle: 'Նվեր-քարտ',
        giftEyebrow: 'Կապվեք մեզ հետ',
        bookTitlePrefix: 'Ամրագրել՝',
        promptGift: 'Եթե ցանկանում եք նվեր-քարտ պատվիրել, խնդրում ենք գրեք կամ զանգահարեք մեզ։',
        promptService: (service: string) => `Եթե ցանկանում եք ամրագրել «${service}», խնդրում ենք գրեք կամ զանգահարեք մեզ։`,
        waMessageGift: 'Բարև, ուզում եմ նվեր-քարտ պատվիրել։',
        waMessageService: (service: string) => `Բարև, ուզում եմ ամրագրել «${service}»։`,
        whatsapp: 'WhatsApp',
        call: 'Զանգել',
        close: 'Փակել'
      }
    },
    en: {
      hero: {
        title1: 'JUAR',
        title2: 'Studio',
        tagline: 'Beauty salon and barbershop — cuts, beards, coloring and styling under one roof.',
        seeContacts: 'See Contacts',
        share: 'Share',
        shareCopied: 'Copied',
        scroll: 'Scroll'
      },
      giftCard: {
        eyebrow: 'Gift',
        titleLine1: 'Give the gift',
        titleLine2: 'of looking after yourself.',
        cardBrand: 'JUAR',
        cardSub: 'Gift Card',
        cardNoLabel: 'Card No.',
        valueLine: 'Any amount · Any service · Never expires',
        description: 'For a birthday, a holiday, or simply a good occasion — a gift that always lands right.',
        ctaPrimary: 'Get a Gift Card',
        ctaSecondary: 'or ask us in the salon'
      },
      services: {
        eyebrow: 'What We Do',
        title: 'Services',
        bookThis: 'Book this',
        popularLabel: 'Most requested',
        items: [
          { title: 'Signature Haircut', description: '30 min. A men\'s cut shaped around your hair type and features.', price: 'from 800 ₽', popular: true },
          { title: 'Advanced Haircut', description: '45 min. Fade, crop, undercut, caesar, flat top and other technical shapes.', price: '1000 ₽' },
          { title: 'Combo: Haircut + Beard', description: '1 hr. A full reset in one visit — haircut and beard shaping together.', price: '1500 ₽' },
          { title: 'Beard Shaping', description: '1 hr. Shaping, line work and conditioning.', price: 'from 700 ₽' },
          { title: 'Beard Trim', description: '1 hr. Contour and length correction.', price: '700 ₽' },
          { title: "Men's Styling", description: '1 hr. Wash and blow-dry with professional styling products.', price: '800 ₽' },
          { title: 'Hard Part', description: 'A shaved part as a detail of the cut.', price: '100 ₽' },
          { title: "Women's Haircut", description: '30 min. Cut shaped around your hair texture and face shape.', price: '800 ₽' },
          { title: "Advanced Women's Haircut", description: '40 min. Bob, cascade and other layered shapes.', price: '1000 ₽' },
          { title: 'Hair Coloring', description: '1 hr. Shade consultation and coloring.', price: 'from 2500 ₽' },
          { title: 'Styling (simple)', description: '1 hr. An everyday or business look.', price: '1800 ₽' },
          { title: 'Styling (advanced)', description: '1 hr. Evening or bridal styling.', price: '3500 ₽' },
          { title: 'Brow Shaping', description: '20 min. Shaping and definition.', price: '700 ₽' },
          { title: 'Brow Tinting', description: '20 min. Shade selection and tinting.', price: '800 ₽' }
        ]
      },
      contact: {
        eyebrow: 'Reach Us',
        title: 'Say hello',
        call: 'Call',
        whatsapp: 'WhatsApp',
        phoneLabel: 'Phone',
        emailLabel: 'Email',
        addressLabel: 'Address',
        booking: 'Book Online',
        hoursLabel: 'Hours',
        hoursValue: 'Daily'
      },
      about: {
        eyebrow: 'About us',
        title: 'About us',
        quote: 'A good look starts with attention to detail.',
        paragraph: 'JUAR is a beauty salon and barbershop with the men\'s and women\'s floors under one roof. We give the same care to a classic cut as to complex coloring, and build the look around each guest rather than a template.'
      },
      gallery: {
        eyebrow: 'Our Work',
        title: 'Gallery',
        photoLabel: 'Photo',
        videoLabel: 'Video',
        comingSoon: 'Video will be available soon',
        close: 'Close'
      },
      footer: {
        privacy: 'Privacy',
        terms: 'Terms'
      },
      dock: {
        call: 'Call',
        whatsapp: 'WhatsApp',
        gift: 'Gift Card'
      },
      dialog: {
        giftTitle: 'Gift Card',
        giftEyebrow: 'Get in touch',
        bookTitlePrefix: 'Book:',
        promptGift: "If you'd like to order a gift card, please message us or give us a call.",
        promptService: (service: string) => `If you'd like to book "${service}", please message us or give us a call.`,
        waMessageGift: "Hi, I'd like to order a gift card.",
        waMessageService: (service: string) => `Hi, I'd like to book "${service}".`,
        whatsapp: 'WhatsApp',
        call: 'Call',
        close: 'Close'
      }
    }
  }
}
