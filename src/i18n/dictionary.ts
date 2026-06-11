import type { Locale } from './locales'

// Tiny UI dictionary for the few hardcoded frontend strings.
// Content itself is localized in Payload — this is only for chrome (search, lists, 404).
export const dictionary: Record<
  Locale,
  {
    allPosts: string
    categoryHeading: (category: string) => string
    loading: string
    noResults: string
    notFoundText: string
    notFoundTitle: string
    posts: string
    search: string
    searchPlaceholder: string
    sliderGoTo: string
    sliderNext: string
    sliderPrev: string
  }
> = {
  de: {
    allPosts: 'Alle Beiträge',
    categoryHeading: (category) => `News: ${category}`,
    loading: 'Wird geladen …',
    noResults: 'Keine Ergebnisse gefunden.',
    notFoundText: 'Diese Seite existiert nicht oder wurde verschoben.',
    notFoundTitle: 'Seite nicht gefunden',
    posts: 'News',
    search: 'Suche',
    searchPlaceholder: 'Suchen …',
    sliderGoTo: 'Zu Folie wechseln',
    sliderNext: 'Nächste Folie',
    sliderPrev: 'Vorherige Folie',
  },
  en: {
    allPosts: 'All posts',
    categoryHeading: (category) => `News: ${category}`,
    loading: 'Loading …',
    noResults: 'No results found.',
    notFoundText: 'This page does not exist or has been moved.',
    notFoundTitle: 'Page not found',
    posts: 'News',
    search: 'Search',
    searchPlaceholder: 'Search …',
    sliderGoTo: 'Go to slide',
    sliderNext: 'Next slide',
    sliderPrev: 'Previous slide',
  },
  fr: {
    allPosts: 'Tous les articles',
    categoryHeading: (category) => `Actualités : ${category}`,
    loading: 'Chargement …',
    noResults: 'Aucun résultat trouvé.',
    notFoundText: "Cette page n'existe pas ou a été déplacée.",
    notFoundTitle: 'Page non trouvée',
    posts: 'Actualités',
    search: 'Recherche',
    searchPlaceholder: 'Rechercher …',
    sliderGoTo: 'Aller à la diapositive',
    sliderNext: 'Diapositive suivante',
    sliderPrev: 'Diapositive précédente',
  },
}
