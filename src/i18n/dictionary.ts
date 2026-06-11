import type { Locale } from './locales'

// Tiny UI dictionary for the few hardcoded frontend strings.
// Content itself is localized in Payload — this is only for chrome (search, lists, 404).
export const dictionary: Record<
  Locale,
  {
    allPosts: string
    categoryHeading: (category: string) => string
    consentAcceptAll: string
    consentMedia: string
    consentMediaDesc: string
    consentNecessary: string
    consentNecessaryDesc: string
    consentNecessaryOnly: string
    consentPrivacyLink: string
    consentSave: string
    consentSettings: string
    consentSettingsLink: string
    consentStatistics: string
    consentStatisticsDesc: string
    consentText: string
    consentTitle: string
    embedAlways: string
    embedHint: (provider: string) => string
    embedLoadButton: string
    formPrivacyLabel: string
    formPrivacyLinkText: string
    formPrivacyRequired: string
    formPrivacySuffix: string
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
    countdownDays: string
    countdownHours: string
    countdownMinutes: string
    countdownSeconds: string
  }
> = {
  de: {
    allPosts: 'Alle Beiträge',
    categoryHeading: (category) => `News: ${category}`,
    consentAcceptAll: 'Alle akzeptieren',
    consentMedia: 'Externe Medien',
    consentMediaDesc:
      'Videos und Karten von YouTube, Vimeo und Google Maps. Beim Laden werden Daten (z.B. Ihre IP-Adresse) an die Anbieter übertragen.',
    consentNecessary: 'Notwendig',
    consentNecessaryDesc: 'Erforderlich für den Betrieb der Website. Kann nicht deaktiviert werden.',
    consentNecessaryOnly: 'Nur notwendige',
    consentPrivacyLink: 'Datenschutzerklärung',
    consentSave: 'Auswahl speichern',
    consentSettings: 'Einstellungen',
    consentSettingsLink: 'Cookie-Einstellungen',
    consentStatistics: 'Statistik',
    consentStatisticsDesc:
      'Google Analytics hilft uns zu verstehen, wie die Website genutzt wird. Es werden Cookies gesetzt und Daten an Google übertragen.',
    consentText:
      'Wir verwenden Cookies und externe Dienste. Einige sind notwendig, andere helfen uns, die Website zu verbessern oder externe Inhalte anzuzeigen. Ihre Auswahl können Sie jederzeit über „Cookie-Einstellungen" im Footer ändern.',
    consentTitle: 'Datenschutz-Einstellungen',
    embedAlways: 'Externe Medien immer laden',
    embedHint: (provider) =>
      `Beim Laden werden Daten (z.B. Ihre IP-Adresse) an ${provider} übertragen.`,
    embedLoadButton: 'Inhalt laden',
    formPrivacyLabel: 'Ich habe die',
    formPrivacyLinkText: 'Datenschutzerklärung',
    formPrivacyRequired: 'Bitte bestätigen Sie die Datenschutzerklärung.',
    formPrivacySuffix: 'zur Kenntnis genommen.',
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
    countdownDays: 'Tage',
    countdownHours: 'Stunden',
    countdownMinutes: 'Minuten',
    countdownSeconds: 'Sekunden',
  },
  en: {
    allPosts: 'All posts',
    categoryHeading: (category) => `News: ${category}`,
    consentAcceptAll: 'Accept all',
    consentMedia: 'External media',
    consentMediaDesc:
      'Videos and maps from YouTube, Vimeo and Google Maps. Loading transfers data (e.g. your IP address) to the providers.',
    consentNecessary: 'Necessary',
    consentNecessaryDesc: 'Required to operate the website. Cannot be disabled.',
    consentNecessaryOnly: 'Necessary only',
    consentPrivacyLink: 'Privacy policy',
    consentSave: 'Save selection',
    consentSettings: 'Settings',
    consentSettingsLink: 'Cookie settings',
    consentStatistics: 'Statistics',
    consentStatisticsDesc:
      'Google Analytics helps us understand how the website is used. Cookies are set and data is transferred to Google.',
    consentText:
      'We use cookies and external services. Some are necessary, others help us improve the website or display external content. You can change your selection at any time via "Cookie settings" in the footer.',
    consentTitle: 'Privacy settings',
    embedAlways: 'Always load external media',
    embedHint: (provider) => `Loading transfers data (e.g. your IP address) to ${provider}.`,
    embedLoadButton: 'Load content',
    formPrivacyLabel: 'I have read the',
    formPrivacyLinkText: 'privacy policy',
    formPrivacyRequired: 'Please confirm the privacy policy.',
    formPrivacySuffix: '.',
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
    countdownDays: 'Days',
    countdownHours: 'Hours',
    countdownMinutes: 'Minutes',
    countdownSeconds: 'Seconds',
  },
  fr: {
    allPosts: 'Tous les articles',
    categoryHeading: (category) => `Actualités : ${category}`,
    consentAcceptAll: 'Tout accepter',
    consentMedia: 'Médias externes',
    consentMediaDesc:
      'Vidéos et cartes de YouTube, Vimeo et Google Maps. Le chargement transmet des données (p. ex. votre adresse IP) aux fournisseurs.',
    consentNecessary: 'Nécessaire',
    consentNecessaryDesc: 'Indispensable au fonctionnement du site. Ne peut pas être désactivé.',
    consentNecessaryOnly: 'Nécessaires uniquement',
    consentPrivacyLink: 'Politique de confidentialité',
    consentSave: 'Enregistrer la sélection',
    consentSettings: 'Paramètres',
    consentSettingsLink: 'Paramètres des cookies',
    consentStatistics: 'Statistiques',
    consentStatisticsDesc:
      "Google Analytics nous aide à comprendre l'utilisation du site. Des cookies sont déposés et des données sont transmises à Google.",
    consentText:
      'Nous utilisons des cookies et des services externes. Certains sont nécessaires, d\'autres nous aident à améliorer le site ou à afficher des contenus externes. Vous pouvez modifier votre choix à tout moment via « Paramètres des cookies » dans le pied de page.',
    consentTitle: 'Paramètres de confidentialité',
    embedAlways: 'Toujours charger les médias externes',
    embedHint: (provider) =>
      `Le chargement transmet des données (p. ex. votre adresse IP) à ${provider}.`,
    embedLoadButton: 'Charger le contenu',
    formPrivacyLabel: "J'ai lu la",
    formPrivacyLinkText: 'politique de confidentialité',
    formPrivacyRequired: 'Veuillez confirmer la politique de confidentialité.',
    formPrivacySuffix: '.',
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
    countdownDays: 'Jours',
    countdownHours: 'Heures',
    countdownMinutes: 'Minutes',
    countdownSeconds: 'Secondes',
  },
}
