import type { CardDefinition } from './types'

export const bladeBarbershopCard: CardDefinition = {
  slug: 'blade-barbershop',
  template: 'cleaning-service',
  // Page is parked for now — everything below (content, prices, logo, colours)
  // stays intact; delete this one line to put the card back online.
  redirectTo: '/sayad-harutyunyan',

  meta: {
    title: 'Blade Barbershop — Թվային քարտ',
    description: 'Դասական բարբերշոփ Երևանում՝ ճշգրիտ կտրվածք, մորուքի խնամք և ածելիով սափրում — Blade Barbershop-ի թվային քարտը։',
    themeColor: '#302E2C',
    ogTitle: 'Blade Barbershop — Թվային քարտ',
    ogDescription: 'Դասական բարբերշոփ Երևանում՝ ճշգրիտ կտրվածք, մորուքի խնամք և ածելիով սափրում։',
    // The layout is the cleaning-service template, but the business is a
    // barbershop — without this override the JSON-LD would claim it's a
    // HomeAndConstructionBusiness.
    schemaType: 'HairSalon'
  },

  // Grey stone + chestnut leather. `dark` is a near-neutral warm grey that the
  // whole page ladder (bone/paper/moss/stone) derives from; `accent` is the
  // chestnut brown used for buttons and highlights — dark enough that its
  // labels resolve to white automatically (see `onAccent` in theme.ts).
  // heroFrom/heroTo are explicit because the derived pair forces 78%
  // saturation, which would turn this restrained brown into a loud orange
  // across every full-bleed section; instead the gradient drifts quietly from
  // grey toward the chestnut end.
  theme: {
    dark: '#302E2C',
    accent: '#A06B45',
    heroFrom: '#7A6B5E',
    heroTo: '#332E2A'
  },

  brand: {
    orgName: 'Blade Barbershop',
    logoPath: '/cards/blade-barbershop/logo.jpg',
    faviconPath: '/cards/blade-barbershop/favicon.png',
    accentColor: '#302E2C',
    accentColorSecondary: '#A06B45'
  },

  contact: {
    // Calls go to the shop line; WhatsApp/Telegram/Viber all live on a second,
    // messaging-only number — hence whatsappPhoneIntl rather than reusing phoneIntl.
    phoneIntl: '+37498259009',
    phoneDisplay: '098 25-90-09',
    whatsapp: true,
    whatsappPhoneIntl: '+37498280228',
    telegramUrl: 'https://t.me/+37498280228',
    viberUrl: 'viber://chat?number=+37498280228',
    instagramUrl: 'https://www.instagram.com/blade_barbershop_evn',
    bookingUrl: 'https://n699724.alteg.io/company/660912/personal/menu',
    address: 'Komitas Ave 58, Yerevan',
    // Exact pin — a plain text search for "Komitas Ave 58" lands on the wrong
    // side of the avenue. `address` above stays as the human-readable label;
    // this is only where the tap actually goes.
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=40.206217,44.519393',
    openingHoursSchema: 'Mo-Su 10:00-21:00'
  },

  gallery: {
    photos: [],
    videos: []
  },

  content: {
    hy: {
      hero: {
        title1: 'Blade',
        title2: 'Barbershop',
        tagline: 'Ճշգրիտ սանրվածք, մորուքի խնամք և տղամարդու ոճ՝ դասական բարբերի ձեռագրով։',
        seeContacts: 'Կոնտակտներ',
        share: 'Կիսվել',
        shareCopied: 'Պատճենվեց',
        scroll: 'Ոլորել'
      },
      giftCard: {
        eyebrow: 'Blade-ի ոճը',
        titleLine1: 'Նվիրիր ոճ',
        titleLine2: 'քո սիրելի տղամարդուն',
        cardBrand: 'Blade Barbershop',
        cardSub: 'Նվեր-քարտ',
        cardNoLabel: 'Քարտի Հ/Հ',
        valueLine: 'Ցանկացած գումար · Թվային կամ ֆիզիկական · Առանց ժամկետի',
        description: 'Ծննդյան օրվա, տոնի կամ ուղղակի լավ առիթի համար՝ նվեր, որը միշտ տեղին է։',
        ctaPrimary: 'Ստանալ նվեր-քարտ',
        ctaSecondary: 'կամ հարցրեք անձամբ'
      },
      services: {
        eyebrow: 'Ինչ ենք անում',
        title: 'Ծառայություններ',
        bookThis: 'Ամրագրել',
        popularLabel: 'Ամենապահանջված',
        items: [
          { title: 'Կտրվածք', description: '45 րոպե։ Դասական կամ ժամանակակից կտրվածք՝ ընտրված ըստ Ձեր դեմքի ձևի, մազի կառուցվածքի և առօրյա ոճի։', price: '5 000 – 6 000 դր', popular: true },
          { title: 'Մորուքի կտրվածք', description: '30 րոպե։ Մորուքի ճշգրիտ գծերի ձևավորում, կարճացում և խնամք։', price: '4 000 – 5 000 դր' },
          { title: 'Կտրվածք մեկ գլխիկով', description: '30 րոպե։ Հավասար երկարությամբ կտրվածք մեկ գլխիկով՝ արագ և կոկիկ։', price: '2 000 – 4 000 դր' },
          { title: 'Սափրում ածելիով՝ գլխի', description: '1 ժամ։ Գլուխը ծածկվում է տաք սրբիչով, որպեսզի գլխամաշկը լավ գոլորշիանա։ Գրգռումներից խուսափելու համար կիրառվում է հատուկ յուղ, ապա հանգստացնող յուղը քսվում է գլխամաշկին և մերսվում։', price: '6 000 դր' },
          { title: 'Սափրում ածելիով՝ դեմքի', description: '45 րոպե։ Թագավորական մորուքի սափրում միանգամյա օգտագործման ածելիով՝ մաշկի գոլորշիացում, գործիքի ավելի լավ սահելու համար միջոցների կիրառում, սափրում և խնամք դրանից հետո։', price: '5 000 դր' },
          { title: 'Սափրում էլեկտրոմեքենայով', description: '30 րոպե։ Արագ և ճշգրիտ սափրում էլեկտրական մեքենայով։', price: '2 000 – 3 000 դր' },
          { title: 'Մազերի հարդարում', description: '15 րոպե։ Մազերի լվացում և հարդարում հատուկ միջոցներով՝ ձև, ծավալ և ամրացում տալու համար։', price: '2 000 դր' },
          { title: 'Մանկական կտրվածք', description: '45 րոպե։ 4-ից 12 տարեկան երեխաների կտրվածք մազկտրիչով և մկրատով։ Ներառում է խորհրդատվություն, մազերի լվացում և հարդարում։', price: '5 000 – 6 000 դր' },
          { title: 'Դեմքի սպա', description: '45 րոպե։ Դեմքի գոլորշիացում հատուկ սարքով, ծակոտիների մաքրում սկրաբով, աչքերի շուրջ մաշկի խնամք և կավի կիրառում՝ ծակոտիները նեղացնելու համար։', price: '5 000 դր' },
          { title: 'Մոմով մազահեռացում', description: '15 րոպե։ Դեմքի ցանկացած հատվածի անցանկալի մազերի հեռացում տաք մոմով։', price: '2 000 – 3 000 դր' },
          { title: 'Սև դիմակ', description: '30 րոպե։ Մաքրող սև դիմակ՝ ծակոտիների խորը մաքրման համար։', price: '3 000 դր' },
          { title: 'Մորուքի տոնավորում', description: '30 րոպե։ Մորուքի գույնի հավասարեցում և տոնավորում։', price: '3 000 դր' },
          { title: 'Մազերի տոնավորում', description: '45 րոպե։ Մազերի գույնի հավասարեցում և տոնավորում։', price: '4 000 – 6 000 դր' },
          { title: 'Կոմբո՝ կտրվածք + մորուք + մազահեռացում', description: '1 ժամ 30 րոպե։ Ամբողջական տեսքի թարմացում մեկ այցով՝ կտրվածք, մորուքի ուղղում և մոմով մազահեռացում։', price: '10 000 – 12 000 դր' },
          { title: 'Կոմբո՝ կտրվածք + մազահեռացում', description: '45 րոպե։ Կտրվածք և մոմով մազահեռացում մեկ այցով։', price: '7 000 – 8 000 դր' }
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
        hoursValue: 'Երկ–Կիր, 10:00–21:00'
      },
      about: {
        eyebrow: 'Մեր պատմությունը',
        title: 'Մեր մասին',
        quote: 'Լավ սանրվածքը զգացվում է դեռ հայելուն նայելուց առաջ։',
        paragraph: 'Blade Barbershop-ը տեղ է, որտեղ տղամարդը գալիս է ոչ միայն սանրվածքի համար։ Մենք աշխատում ենք հանգիստ ռիթմով, ուշադիր ամեն գծի նկատմամբ, և հետևում ենք դասական բարբերի ավանդույթին՝ ժամանակակից տեխնիկայով և որակյալ միջոցներով։'
      },
      gallery: {
        eyebrow: 'Տեսանելի արդյունք',
        title: 'Մեր աշխատանքը',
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
        title1: 'Blade',
        title2: 'Barbershop',
        tagline: "A precise cut, proper beard care, and a man's own style — in the classic barber tradition.",
        seeContacts: 'See Contacts',
        share: 'Share',
        shareCopied: 'Copied',
        scroll: 'Scroll'
      },
      giftCard: {
        eyebrow: 'The Blade Style',
        titleLine1: 'Give style to',
        titleLine2: 'the man you care about.',
        cardBrand: 'Blade Barbershop',
        cardSub: 'Gift Card',
        cardNoLabel: 'Card No.',
        valueLine: 'Any amount · Digital or physical · Never expires',
        description: 'For a birthday, a holiday, or simply a good occasion — a gift that always lands right.',
        ctaPrimary: 'Get a Gift Card',
        ctaSecondary: 'or ask us in person'
      },
      services: {
        eyebrow: 'What We Do',
        title: 'Services',
        bookThis: 'Book this',
        popularLabel: 'Most requested',
        items: [
          { title: 'Haircut', description: '45 min. A classic or modern cut, chosen around your face shape, hair type, and everyday style.', price: '5 000 – 6 000 AMD', popular: true },
          { title: 'Beard Trim', description: '30 min. Precise line work, trimming, and conditioning for your beard.', price: '4 000 – 5 000 AMD' },
          { title: 'Haircut with One Comb', description: '30 min. A single-length clipper cut — quick and clean.', price: '2 000 – 4 000 AMD' },
          { title: 'Head Shave with Straight Razor', description: '1 hr. The head is covered with a hot towel to thoroughly steam the skin. A special oil is applied to avoid cuts and irritation, then soothing oil is applied and massaged in.', price: '6 000 AMD' },
          { title: 'Face Shave with Straight Razor', description: '45 min. The royal beard shave, using a disposable straight razor. Includes steaming the skin, applying products for better glide, the shave itself, and aftercare.', price: '5 000 AMD' },
          { title: 'Shaving with Electric Machine', description: '30 min. A fast, precise shave with an electric machine.', price: '2 000 – 3 000 AMD' },
          { title: 'The Blowout', description: '15 min. Washing and styling with professional products for shape, volume, and hold.', price: '2 000 AMD' },
          { title: "Children's Haircut", description: '45 min. For ages 4 to 12, using clipper and scissors. Includes consultation, hair wash, and styling with professional products.', price: '5 000 – 6 000 AMD' },
          { title: 'Facial Spa', description: '45 min. Steaming the face with a special device, cleansing the pores by scrubbing, care for the skin around the eyes, and a clay application to tighten pores.', price: '5 000 AMD' },
          { title: 'Waxing', description: '15 min. Removal of unwanted hair on any part of the face using warm wax.', price: '2 000 – 3 000 AMD' },
          { title: 'Black Mask', description: '30 min. A purifying black mask for deep pore cleansing.', price: '3 000 AMD' },
          { title: 'Beard Camouflage', description: '30 min. Evening out and toning the color of your beard.', price: '3 000 AMD' },
          { title: 'Hair Camouflage', description: '45 min. Evening out and toning your hair color.', price: '4 000 – 6 000 AMD' },
          { title: 'Combo: Haircut + Beard + Waxing', description: '1 hr 30 min. A full reset in one visit — haircut, beard trim, and waxing.', price: '10 000 – 12 000 AMD' },
          { title: 'Combo: Haircut + Waxing', description: '45 min. Haircut and waxing together in one visit.', price: '7 000 – 8 000 AMD' }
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
        hoursValue: 'Mon–Sun, 10:00–21:00'
      },
      about: {
        eyebrow: 'Our Story',
        title: 'About us',
        quote: 'A good haircut is felt before you even look in the mirror.',
        paragraph: 'Blade Barbershop is a place a man comes to for more than just a haircut. We work at an unhurried pace, attentive to every line, following the classic barber tradition with modern technique and quality products.'
      },
      gallery: {
        eyebrow: 'Visible Results',
        title: 'Our Work',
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
    },
    ru: {
      hero: {
        title1: 'Blade',
        title2: 'Barbershop',
        tagline: 'Точная стрижка, уход за бородой и мужской стиль — в традициях классического барбершопа.',
        seeContacts: 'Контакты',
        share: 'Поделиться',
        shareCopied: 'Скопировано',
        scroll: 'Прокрутить'
      },
      giftCard: {
        eyebrow: 'Стиль Blade',
        titleLine1: 'Подарите стиль',
        titleLine2: 'близкому мужчине.',
        cardBrand: 'Blade Barbershop',
        cardSub: 'Подарочная карта',
        cardNoLabel: 'Номер карты',
        valueLine: 'Любая сумма · Цифровая или физическая · Без срока действия',
        description: 'На день рождения, праздник или просто хороший повод — подарок, который всегда уместен.',
        ctaPrimary: 'Получить подарочную карту',
        ctaSecondary: 'или спросите лично'
      },
      services: {
        eyebrow: 'Что мы делаем',
        title: 'Услуги',
        bookThis: 'Записаться',
        popularLabel: 'Самая популярная',
        items: [
          { title: 'Стрижка', description: '45 мин. Классическая или современная стрижка, подобранная под форму лица, тип волос и ваш повседневный стиль.', price: '5 000 – 6 000 драм', popular: true },
          { title: 'Моделирование бороды', description: '30 мин. Точная линия, укорачивание и уход за бородой.', price: '4 000 – 5 000 драм' },
          { title: 'Стрижка одной насадкой', description: '30 мин. Стрижка машинкой одной длины — быстро и аккуратно.', price: '2 000 – 4 000 драм' },
          { title: 'Бритьё головы опасной бритвой', description: '1 ч. Голову накрывают горячим полотенцем, чтобы хорошенько распарить кожу. Наносят специальное масло, позволяющее избежать порезов и раздражений, затем на кожу наносят успокаивающее масло и массируют её.', price: '6 000 драм' },
          { title: 'Бритьё лица опасной бритвой', description: '45 мин. Королевское бритьё бороды одноразовой опасной бритвой. В услугу входит: распаривание кожи, нанесение средств для лучшего скольжения инструмента, само бритьё и уход после него.', price: '5 000 драм' },
          { title: 'Бритьё электромашиной', description: '30 мин. Быстрое и точное бритьё электрической машинкой.', price: '2 000 – 3 000 драм' },
          { title: 'Укладка волос', description: '15 мин. Мытьё головы и укладка с использованием специальных стайлинговых средств для придания формы, объёма и фиксации.', price: '2 000 драм' },
          { title: 'Детская стрижка', description: '45 мин. Для детей от 4 до 12 лет, машинкой и ножницами. Включает консультацию, мытьё головы и укладку профессиональными средствами.', price: '5 000 – 6 000 драм' },
          { title: 'Спа для лица', description: '45 мин. Распаривание лица специальным устройством, очищение пор скрабом, уход за кожей вокруг глаз и нанесение глины, сужающей поры.', price: '5 000 драм' },
          { title: 'Восковая эпиляция', description: '15 мин. Удаление нежелательных волос на любых участках лица с использованием тёплого воска.', price: '2 000 – 3 000 драм' },
          { title: 'Чёрная маска', description: '30 мин. Очищающая чёрная маска для глубокого очищения пор.', price: '3 000 драм' },
          { title: 'Камуфляж бороды', description: '30 мин. Выравнивание и тонирование цвета бороды.', price: '3 000 драм' },
          { title: 'Камуфляж волос', description: '45 мин. Выравнивание и тонирование цвета волос.', price: '4 000 – 6 000 драм' },
          { title: 'Комбо: стрижка + борода + эпиляция', description: '1 ч 30 мин. Полное обновление образа за один визит — стрижка, моделирование бороды и восковая эпиляция.', price: '10 000 – 12 000 драм' },
          { title: 'Комбо: стрижка + эпиляция', description: '45 мин. Стрижка и восковая эпиляция за один визит.', price: '7 000 – 8 000 драм' }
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
        hoursValue: 'Пн–Вс, 10:00–21:00'
      },
      about: {
        eyebrow: 'Наша история',
        title: 'О нас',
        quote: 'Хорошая стрижка чувствуется ещё до того, как посмотришь в зеркало.',
        paragraph: 'Blade Barbershop — место, куда мужчина приходит не только за стрижкой. Мы работаем в спокойном ритме, внимательно к каждой линии, следуя традиции классического барбершопа — с современной техникой и качественными средствами.'
      },
      gallery: {
        eyebrow: 'Наглядный результат',
        title: 'Наши работы',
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
        promptGift: 'Если хотите заказать подарочную карту, пожалуйста, напишите нам или позвоните.',
        promptService: (service: string) => `Если хотите записаться на «${service}», пожалуйста, напишите нам или позвоните.`,
        waMessageGift: 'Здравствуйте, хочу заказать подарочную карту.',
        waMessageService: (service: string) => `Здравствуйте, хочу записаться на «${service}».`,
        whatsapp: 'WhatsApp',
        call: 'Позвонить',
        close: 'Закрыть'
      }
    }
  }
}
