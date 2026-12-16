import { computed } from 'vue'
import type { PackagingContent } from '#shared/cards'
import { useCurrentCard } from './useCurrentCard'

/**
 * Content accessor for the 'packaging' template. Unlike useLocale /
 * useLuxuryContent / usePortfolioContent there is no locale dimension here:
 * this template is deliberately single-language (see PackagingContent), so
 * there is nothing to switch and no LanguageSwitch rendered on the page.
 */
export function usePackagingContent() {
  const card = useCurrentCard()

  const t = computed<PackagingContent>(() => {
    if (!card.value) {
      throw new Error('usePackagingContent() was called before the current card was set — call setCurrentCard(card) in the page setup first.')
    }
    if (!card.value.packagingContent) {
      throw new Error(`usePackagingContent() expects a 'packaging' template card with 'packagingContent' — "${card.value.slug}" has none.`)
    }
    return card.value.packagingContent
  })

  return { t }
}
