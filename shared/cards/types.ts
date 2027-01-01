/**
 * Shared card data model — the single source of truth for a client's digital
 * business card. Lives under shared/ (not app/ or server/) so both the Nuxt
 * app (pages, components, composables) and the Nitro server (the .vcf route)
 * can import the exact same registry via the `#shared/cards` alias, with no
 * duplicated types and no risk of the two drifting apart.
 *
 * Adding a new client card is a two-step, isolated change:
 *   1. Create shared/cards/<slug>.ts implementing CardDefinition.
 *   2. Register it in shared/cards/index.ts.
 * Nothing else in the app needs to change — every section component, the
 * page route, and the vCard route all resolve everything from this object.
 */

import type { CardTheme } from './theme'

export type Locale = 'hy' | 'en' | 'ru'

export interface ServiceItem {
  title: string
  description: string
  /** Optional — omit to show the service without a listed price (e.g. "contact for quote" style offerings). */
  price?: string
  popular?: boolean
}

export interface LocaleContent {
  hero: {
    title1: string
    title2: string
    tagline: string
    seeContacts: string
    share: string
    shareCopied: string
    scroll: string
  }
  giftCard: {
    eyebrow: string
    titleLine1: string
    titleLine2: string
    cardBrand: string
    cardSub: string
    cardNoLabel: string
    valueLine: string
    description: string
    ctaPrimary: string
    ctaSecondary: string
  }
  services: {
    eyebrow: string
    title: string
    bookThis: string
    popularLabel: string
    items: ServiceItem[]
  }
  contact: {
    eyebrow: string
    title: string
    call: string
    whatsapp: string
    phoneLabel: string
    emailLabel: string
    hoursLabel: string
    hoursValue: string
    /** Only needed when the card sets `contact.address`. */
    addressLabel?: string
    /** Only needed when the card sets `contact.bookingUrl`. */
    booking?: string
  }
  about: {
    eyebrow: string
    title: string
    quote: string
    paragraph: string
  }
  gallery: {
    eyebrow: string
    title: string
    photoLabel: string
    videoLabel: string
    comingSoon: string
    close: string
  }
  footer: {
    privacy: string
    terms: string
  }
  dock: {
    call: string
    whatsapp: string
    gift: string
  }
  /**
   * Optional — text for the flip-card grid embedded in GiftCardSection (see
   * CardDefinition.cardDesigns below). Only needed when this card actually
   * has printed card artwork to show; a cleaning-service card with no
   * `cardDesigns` just never reads this.
   */
  cardShowcase?: {
    /** Appended to each card's aria-label, e.g. "Business card — tap to flip". */
    flipHint: string
    /**
     * Alt text per design, in file order: items[0] describes card-1, items[1]
     * card-2, and so on. Keep its length in sync with `cardDesignCount`.
     */
    items: string[]
  }
  dialog: {
    giftTitle: string
    giftEyebrow: string
    bookTitlePrefix: string
    /** Shown for the gift-card CTA — a plain hand-off prompt, no form. */
    promptGift: string
    /** Shown for a service's "book" CTA — takes the service name. */
    promptService: (service: string) => string
    /**
     * Pre-filled into the WhatsApp message box (wa.me?text=...) when the WhatsApp
     * button is tapped — written in the customer's own voice, unlike `promptGift`
     * above (which is instructional copy shown inside the dialog itself).
     */
    waMessageGift: string
    /** Same as `waMessageGift`, for a specific service's "book" CTA. */
    waMessageService: (service: string) => string
    /** WhatsApp button label — hidden entirely when contact.whatsapp is false. */
    whatsapp: string
    /** Call button label. */
    call: string
    close: string
  }
}

export interface CardGalleryPhoto {
  src: string
  /** Renders wider (spans 2 grid columns on mobile) — use for the lead/hero shot. */
  wide?: boolean
}

export interface CardGalleryVideo {
  poster: string
  mp4: string
}

export interface CardGallery {
  photos: CardGalleryPhoto[]
  videos: CardGalleryVideo[]
}

/**
 * Resolved front/back image pair for one printed card design. Not authored by
 * hand — built from the naming convention in `cardDesignPaths()` below.
 */
export interface CardDesignPair {
  id: string
  front: string
  back: string
}

/**
 * Printed card artwork follows a fixed convention per card, so adding a design
 * is "drop two files in, bump the count" rather than writing out four paths:
 *
 *   public/cards/<slug>/card-1.png       ← front
 *   public/cards/<slug>/card-1-back.png  ← back
 *   public/cards/<slug>/card-2.png
 *   public/cards/<slug>/card-2-back.png
 *   ...
 *
 * The alt text for each design comes from `content.<locale>.cardShowcase.items`
 * in the same order (item 0 describes card-1), so it stays translatable.
 */
export function cardDesignPaths(slug: string, count: number, ext = 'png'): CardDesignPair[] {
  return Array.from({ length: count }, (_, i) => {
    const n = i + 1
    return {
      id: `card-${n}`,
      front: `/cards/${slug}/card-${n}.${ext}`,
      back: `/cards/${slug}/card-${n}-back.${ext}`
    }
  })
}

export interface CardMeta {
  /** <title> and og:title fallback */
  title: string
  /** meta description and og:description fallback */
  description: string
  /** theme-color meta tag, matches the card's dark hero background */
  themeColor: string
  ogTitle?: string
  ogDescription?: string
  /**
   * Public path (served from /public) used as og:image / twitter:image for link
   * previews (WhatsApp, Instagram, iMessage, etc.) when this card's URL is shared.
   * Omit to fall back to `brand.logoPath` automatically — a square logo still
   * previews fine and means every card gets a correct share image "for free"
   * with zero extra asset work when it's first created.
   */
  ogImage?: string
  /**
   * schema.org @type for this business, e.g. 'HairSalon', 'Restaurant'.
   * Omit to fall back to a sensible default for the card's template — but the
   * template only implies a *layout*, not an industry (a barbershop can use
   * the cleaning-service layout), so set this whenever the default is wrong.
   */
  schemaType?: string
}

export interface CardBrand {
  /** Organization / display name — also used as vCard ORG and JSON-LD name. */
  orgName: string
  /** Public path to the logo asset (served from /public), e.g. '/cards/acme/logo.jpg'. */
  logoPath: string
  /**
   * Optional public path to a per-card favicon, e.g. '/cards/acme/favicon.png'
   * (a square ~180px PNG cropped from the logo). Set it and this card's browser
   * tab shows the client's own mark instead of the shared DigiCard one — which
   * matters because a card is usually opened as a standalone page, not as part
   * of the DigiCard site. Omit to inherit the site-wide /favicon.ico.
   */
  faviconPath?: string
  /** Primary brand accent — drives the QR code's foreground color. */
  accentColor: string
  /** Secondary accent — used for the QR gradient preset. */
  accentColorSecondary: string
  /**
   * Optional muted/looping background video for the hero (luxury-beauty template only).
   * Public path, e.g. '/cards/acme/hero-bg.mp4'. Should be pre-compressed, no audio track
   * (rendered with autoplay+muted+loop). Omit to keep the static hero-portrait.jpg only.
   */
  heroVideoPath?: string
}

export interface CardContact {
  /** E.164-ish international format, no spaces — used for tel:, wa.me, and the vCard TEL field. */
  phoneIntl: string
  /** Human-friendly display format shown in the UI. */
  phoneDisplay: string
  /**
   * Optional — plenty of walk-in businesses (barbershops, salons) have no
   * public email and route everything through phone/WhatsApp. Omit it and the
   * email row, footer icon, vCard EMAIL line and JSON-LD field all drop out.
   */
  email?: string
  /** Whether to show the WhatsApp quick-action. */
  whatsapp: boolean
  /**
   * Optional — only when WhatsApp lives on a *different* number than
   * `phoneIntl` (common when a business keeps a landline/booking line separate
   * from the messaging one). Defaults to `phoneIntl` when omitted.
   */
  whatsappPhoneIntl?: string
  instagramUrl?: string
  telegramUrl?: string
  viberUrl?: string
  tiktokUrl?: string
  facebookUrl?: string
  linkedinUrl?: string
  /**
   * Explicit Google Maps link, if you have a precise place pin. When omitted,
   * components that need a maps link derive one from `address` automatically
   * (a plain Google Maps text-search URL), so you never have to guess a place ID.
   */
  googleMapsUrl?: string
  /** External booking system link, if the business uses one instead of/alongside call+WhatsApp. */
  bookingUrl?: string
  /** Optional — omit when the business has no public street address to show. */
  address?: string
  /** schema.org openingHours format, e.g. 'Mo-Su 09:00-18:00'. Omit to leave it out of JSON-LD. */
  openingHoursSchema?: string
}

/**
 * Which section-component family renders this card. 'cleaning-service' is the
 * original boarding-pass-style template (Hero/GiftCard/Services/Contact/About/
 * Gallery, driven by `content`). 'luxury-beauty' is an editorial, black/gold
 * template for premium personal-brand businesses (driven by `luxuryContent`).
 * 'portfolio' is a dark, gold-accented template for an individual professional/
 * freelancer showcasing their own projects (driven by `portfolioContent`).
 * Adding another template later means: add the value here, add its section
 * components, add one branch in pages/[slug].vue — existing templates untouched.
 */
export type CardTemplate = 'cleaning-service' | 'luxury-beauty' | 'portfolio' | 'packaging'

/** One size row in a packaging price table: the size, then one price per volume tier. */
export interface PackagingPriceRow {
  size: string
  /** Same length and order as PackagingTier.columns minus the leading size column. */
  prices: string[]
}

export interface PackagingPriceTable {
  title: string
  rows: PackagingPriceRow[]
}

export interface PackagingTier {
  title: string
  /** Second line of the title, e.g. the raw-material qualifier in brackets.
   *  Kept apart so the title itself stays on one line at any width. */
  titleLine2?: string
  /** Optional short qualifier under the title, e.g. certification notes. */
  note?: string
  /** Optional line under the tables, e.g. what the price covers. */
  footnote?: string
  /** Temporarily keeps a tier off the page without deleting its prices. */
  hidden?: boolean
  /** Header cells, starting with the size column: ['Չափս (սմ)', '5,000+ հ.', ...]. */
  columns: string[]
  /** Usually two: with printing and without. */
  tables: PackagingPriceTable[]
}

/**
 * Single-language content — this template is for a card the client wants in
 * one language only, so there is deliberately no Record<Locale> wrapper and
 * no language switcher. Adding translations later means wrapping this type,
 * not reshaping it.
 */
/** Icon keys the packaging feature strip can use, mapped to components in the
 *  section itself — content data stays free of component references. */
export type PackagingFeatureIcon = 'leaf' | 'shield' | 'gift' | 'printer' | 'recycle'

export interface PackagingFeature {
  icon: PackagingFeatureIcon
  label: string
  /** Optional second clause, shown after an em dash on the same line. */
  detail?: string
}

export interface PackagingContent {
  hero: {
    headlineLine1: string
    headlineLine2: string
    /** Supporting line under the headline rule. */
    subline: string
    cta: string
  }
  /** Headline selling points. Rendered as the partner panel's own list — the
   *  separate icon strip was folded into that block so the card carries the
   *  information once. */
  features: PackagingFeature[]
  /** Production banner: two lines of gold type beside a photo of the plant. */
  banner: {
    line1: string
    line2: string
  }
  partner: {
    title: string
    intro: string
  }
  pricing: {
    tiers: PackagingTier[]
    notes: string[]
  }
  contact: {
    callLabel: string
    whatsapp: string
    telegram: string
    viber: string
    /** Closing line, e.g. how orders are accepted. */
    orderNote: string
  }
}

export interface LuxuryServiceItem {
  title: string
  description: string
  /** Public path to a photo representing this service — omit to show a tasteful placeholder instead. */
  image?: string
}

export interface LuxuryTestimonial {
  quote: string
  name: string
  /** 1-5. Defaults to 5 if omitted. */
  rating?: number
}

export interface LuxuryCertificate {
  title: string
  issuer?: string
  year?: string
}

export interface LuxuryLocaleContent {
  hero: {
    name: string
    role: string
    studioLabel: string
    tags: string[]
    /** Single hero CTA — scrolls to the on-page #contact section (all channels live there). */
    ctaContacts: string
  }
  about: {
    eyebrow: string
    quote: string
    paragraph: string
  }
  services: {
    eyebrow: string
    title: string
    items: LuxuryServiceItem[]
  }
  gallery: {
    eyebrow: string
    title: string
  }
  testimonials: {
    eyebrow: string
    title: string
    /** Leave empty until real client reviews exist — the section hides itself when there are none. */
    items: LuxuryTestimonial[]
  }
  certificates: {
    eyebrow: string
    title: string
    items: LuxuryCertificate[]
  }
  contact: {
    eyebrow: string
    title: string
    call: string
    whatsapp: string
    telegram: string
    instagram: string
    maps: string
    booking: string
    phoneLabel: string
    emailLabel: string
    hoursLabel: string
    hoursValue: string
  }
  nav: {
    book: string
    instagram: string
    whatsapp: string
    call: string
  }
  footer: {
    privacy: string
    terms: string
  }
}

export interface PortfolioProjectItem {
  /** Anchor id (e.g. 'menus') used for #project-<id> deep links from the footer. */
  id: string
  title: string
  tagline: string
  description: string
  features: string[]
  ctaLabel: string
  /**
   * External URL to visit (e.g. the live product). Omit for a project that
   * has no public link yet (e.g. a bespoke/commissioned offering) — its CTA
   * then opens a WhatsApp inquiry instead, pre-filled with the project name.
   */
  href?: string
}

export interface PortfolioWhyItem {
  title: string
  description: string
}

export interface PortfolioLocaleContent {
  hero: {
    name: string
    role: string
    bio: string
    /** Single hero CTA — scrolls to the on-page #contact section. */
    ctaContacts: string
  }
  contact: {
    eyebrow: string
    title: string
    call: string
    whatsapp: string
    telegram: string
    email: string
    instagram: string
    facebook: string
    linkedin: string
    saveContact: string
  }
  projects: {
    eyebrow: string
    title: string
    items: PortfolioProjectItem[]
    /** WhatsApp inquiry text for a project with no `href` yet — takes the project title. */
    inquiryMessage: (project: string) => string
  }
  capabilities: {
    eyebrow: string
    title: string
    items: string[]
  }
  why: {
    eyebrow: string
    title: string
    items: PortfolioWhyItem[]
  }
  finalCta: {
    eyebrow: string
    title: string
    body: string
    discuss: string
    whatsapp: string
    call: string
  }
  footer: {
    tagline: string
  }
}

export interface CardDefinition {
  /** URL slug — becomes the route /[slug] and the vCard route /[slug].vcf. */
  slug: string
  /** Defaults to 'cleaning-service' when omitted, so existing cards need no change. */
  template?: CardTemplate
  /**
   * Which language the card opens in. Defaults to 'hy' — right for Armenian
   * clients, wrong for a card whose actual audience reads Russian. A visitor's
   * saved choice still wins on revisit.
   */
  defaultLocale?: Locale
  /**
   * Take this card's page offline by sending visitors somewhere else, while
   * keeping all of its content and assets in the repo. Deliberately a 302
   * (temporary): a 301 would be cached by browsers indefinitely, so bringing
   * the card back later would still land returning visitors on the redirect.
   * Delete this one line to publish the card again.
   */
  redirectTo?: string
  meta: CardMeta
  brand: CardBrand
  contact: CardContact
  gallery: CardGallery
  /**
   * How many printed card designs this client has, shown as a flip-card grid
   * inside GiftCardSection. Files must follow the convention documented on
   * `cardDesignPaths()` — /cards/<slug>/card-N.png + card-N-back.png.
   * Omit (or 0) to keep GiftCardSection's original single-card layout.
   */
  cardDesignCount?: number
  /** Extension of those files, when they aren't .png. */
  cardDesignExt?: string
  /**
   * 'cleaning-service' template only. Two brand hex colors that the entire
   * page's palette (backgrounds, text, hairlines, shadows, accent states) is
   * derived from — see shared/cards/theme.ts. Omit to keep the template's
   * original charcoal-green/mint look untouched.
   */
  theme?: CardTheme
  /** Required for template 'cleaning-service'. */
  content?: Record<Locale, LocaleContent>
  /** Required for template 'luxury-beauty'. */
  luxuryContent?: Record<Locale, LuxuryLocaleContent>
  /** Required for template 'portfolio'. */
  portfolioContent?: Record<Locale, PortfolioLocaleContent>
  /** Required for template 'packaging'. Single-language by design — see PackagingContent. */
  packagingContent?: PackagingContent
}
