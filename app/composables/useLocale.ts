import { computed } from 'vue'
import type { Locale, LocaleContent } from '#shared/cards'
import { useCurrentCard } from './useCurrentCard'

const LOCALES: Locale[] = ['hy', 'en', 'ru']

// Per-card, not global: cards are separate businesses with separate audiences,
// so a visitor picking EN on one client's card must not silently override
// another card's own default language on a later visit.
function storageKey(slug: string) {
  return `digicard-locale:${slug}`
}

/**
 * Minimal, dependency-free i18n: a single reactive locale (Nuxt useState keeps it
 * SSR-safe and per-request) plus a computed dictionary of the current card's copy
 * in that language. Card-aware: the actual content dictionary comes from whichever
 * CardDefinition the current page set via useCurrentCard(), so every section
 * component stays identical across every client card. Default locale is the
 * card's own `defaultLocale` (falling back to Armenian); a visitor's explicit
 * choice is persisted per card and wins on revisit.
 */
export function useLocale() {
  const card = useCurrentCard()
  const locale = useState<Locale>('locale', () => card.value?.defaultLocale ?? 'hy')

  const t = computed<LocaleContent>(() => {
    if (!card.value) {
      throw new Error('useLocale() was called before the current card was set — call setCurrentCard(card) in the page setup first.')
    }
    if (!card.value.content) {
      throw new Error(`useLocale() expects a 'cleaning-service' template card with 'content' — "${card.value.slug}" has none (use useLuxuryContent() for 'luxury-beauty' cards instead).`)
    }
    return card.value.content[locale.value]
  })

  function setLocale(next: Locale) {
    locale.value = next
    if (import.meta.client && card.value) {
      localStorage.setItem(storageKey(card.value.slug), next)
    }
  }

  function initFromStorage() {
    if (!import.meta.client || !card.value) return
    const saved = localStorage.getItem(storageKey(card.value.slug)) as Locale | null
    // Only a previously-saved choice for *this* card overrides the card's own
    // defaultLocale (already applied during page setup).
    if (saved && LOCALES.includes(saved)) {
      locale.value = saved
    }
  }

  return { locale, t, setLocale, initFromStorage, locales: LOCALES }
}
