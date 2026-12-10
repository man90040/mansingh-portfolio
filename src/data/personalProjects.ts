import type { Project } from "./projects"

export const personalProjects: Project[] = [
  {
    id: "fintrack",
    name: "FinTrack",
    type: "personal",

    category: {
      en: "Personal Finance & Fintech",
      fr: "Finance personnelle et Fintech",
      de: "Persönliche Finanzen und Fintech",
    },

    description: {
      en: "A modern Android personal finance application built using Jetpack Compose and Clean Architecture.",
      fr: "Une application Android moderne de gestion financière utilisant Jetpack Compose et Clean Architecture.",
      de: "Eine moderne Android-Finanzanwendung mit Jetpack Compose und Clean Architecture.",
    },

    highlights: {
      en: [
        "Personal expense management",
        "Modern Material 3 interface",
        "MVVM and Clean Architecture",
        "Dependency injection using Hilt",
        "Local persistence with Room",
        "Background processing with WorkManager",
        "Unit testing and GitHub Actions",
      ],
      fr: [
        "Gestion des dépenses personnelles",
        "Interface moderne Material 3",
        "Architecture MVVM et Clean Architecture",
        "Injection de dépendances avec Hilt",
        "Stockage local avec Room",
        "Traitement en arrière-plan avec WorkManager",
        "Tests unitaires et GitHub Actions",
      ],
      de: [
        "Verwaltung persönlicher Ausgaben",
        "Moderne Material-3-Oberfläche",
        "MVVM und Clean Architecture",
        "Dependency Injection mit Hilt",
        "Lokale Datenspeicherung mit Room",
        "Hintergrundverarbeitung mit WorkManager",
        "Unit-Tests und GitHub Actions",
      ],
    },

    technologies: [
      "Kotlin",
      "Jetpack Compose",
      "Material 3",
      "MVVM",
      "Hilt",
      "Room",
      "WorkManager",
      "StateFlow",
      "JUnit",
    ],

    website: "https://github.com/man90040/FinTrack-Android",
  },

  {
    id: "autodrive",
    name: "AutoDrive",
    type: "personal",

    category: {
      en: "Automotive Engineering",
      fr: "Ingénierie automobile",
      de: "Automotive-Entwicklung",
    },

    description: {
      en: "An Android automotive telemetry simulator demonstrating vehicle data processing and automotive software concepts.",
      fr: "Un simulateur de télémétrie automobile Android démontrant le traitement des données du véhicule.",
      de: "Ein Android-Fahrzeugtelemetrie-Simulator zur Demonstration der Fahrzeugdatenverarbeitung.",
    },

    highlights: {
      en: [
        "Vehicle telemetry simulation",
        "Kotlin and Java interoperability",
        "Vehicle data calculations",
        "Automated unit testing",
        "Reproducible Gradle builds",
        "GitHub Actions integration",
      ],
      fr: [
        "Simulation de télémétrie automobile",
        "Interopérabilité Kotlin et Java",
        "Calcul des données du véhicule",
        "Tests unitaires automatisés",
        "Builds Gradle reproductibles",
        "Intégration GitHub Actions",
      ],
      de: [
        "Simulation von Fahrzeugtelemetrie",
        "Kotlin- und Java-Interoperabilität",
        "Berechnung von Fahrzeugdaten",
        "Automatisierte Unit-Tests",
        "Reproduzierbare Gradle-Builds",
        "GitHub-Actions-Integration",
      ],
    },

    technologies: [
      "Kotlin",
      "Java",
      "Android SDK",
      "JUnit",
      "Gradle",
      "GitHub Actions",
    ],

    website: "https://github.com/man90040",
  },

  {
    id: "shophub",
    name: "ShopHub",
    type: "personal",

    category: {
      en: "Mobile E-commerce",
      fr: "Commerce électronique mobile",
      de: "Mobiler E-Commerce",
    },

    description: {
      en: "An independent Android e-commerce application demonstrating mobile shopping application development.",
      fr: "Une application Android indépendante de commerce électronique.",
      de: "Eine eigenständig entwickelte Android-E-Commerce-Anwendung.",
    },

    highlights: {
      en: [
        "Android application development",
        "Mobile shopping experience",
        "Independent project implementation",
      ],
      fr: [
        "Développement Android",
        "Expérience d'achat mobile",
        "Réalisation indépendante du projet",
      ],
      de: [
        "Android-Anwendungsentwicklung",
        "Mobiles Einkaufserlebnis",
        "Eigenständige Projektumsetzung",
      ],
    },

    technologies: [
      "Android",
      "Gradle",
      "Git",
    ],

    website: "https://github.com/man90040",
  },

  {
    id: "newsplus",
    name: "NewsPlus",
    type: "personal",

    category: {
      en: "Mobile News Application",
      fr: "Application mobile d'actualités",
      de: "Mobile Nachrichtenanwendung",
    },

    description: {
      en: "An independent Android news application demonstrating mobile content presentation.",
      fr: "Une application Android indépendante de présentation de contenus d'actualité.",
      de: "Eine eigenständige Android-Nachrichtenanwendung zur Darstellung mobiler Inhalte.",
    },

    highlights: {
      en: [
        "Android application development",
        "Mobile content presentation",
        "Independent project implementation",
      ],
      fr: [
        "Développement Android",
        "Présentation de contenus mobiles",
        "Réalisation indépendante du projet",
      ],
      de: [
        "Android-Anwendungsentwicklung",
        "Mobile Inhaltsdarstellung",
        "Eigenständige Projektumsetzung",
      ],
    },

    technologies: [
      "Android",
      "Gradle",
      "Git",
    ],

    website: "https://github.com/man90040",
  },

  {
    id: "retailiq",
    name: "RetailIQ",
    website: "https://github.com/man90040/RetailIQ-Analytics",
    type: "personal",

    category: {
      en: "Business Intelligence & Data Analytics",
      fr: "Business Intelligence et analyse de données",
      de: "Business Intelligence und Datenanalyse",
    },

    description: {
      en: "An end-to-end retail analytics platform using synthetic business data, SQL analysis, PostgreSQL and interactive Streamlit dashboards.",
      fr: "Une plateforme complète d'analyse commerciale utilisant des données synthétiques, SQL, PostgreSQL et des tableaux de bord Streamlit.",
      de: "Eine End-to-End-Plattform für Handelsanalysen mit synthetischen Geschäftsdaten, SQL, PostgreSQL und interaktiven Streamlit-Dashboards.",
    },

    highlights: {
      en: [
        "40,000 synthetic retail orders",
        "79,982 order line records",
        "8,000 customer records",
        "SQLite to PostgreSQL migration",
        "Revenue and gross margin analysis",
        "Advanced SQL and window functions",
        "Interactive business dashboards",
        "Data validation and automated testing",
      ],
      fr: [
        "40 000 commandes synthétiques",
        "79 982 lignes de commande",
        "8 000 clients",
        "Migration SQLite vers PostgreSQL",
        "Analyse du chiffre d'affaires et des marges",
        "SQL avancé et fonctions de fenêtrage",
        "Tableaux de bord interactifs",
        "Validation des données et tests automatisés",
      ],
      de: [
        "40.000 synthetische Bestellungen",
        "79.982 Bestellpositionen",
        "8.000 Kundendatensätze",
        "Migration von SQLite zu PostgreSQL",
        "Umsatz- und Margenanalyse",
        "Erweitertes SQL und Fensterfunktionen",
        "Interaktive Business-Dashboards",
        "Datenvalidierung und automatisierte Tests",
      ],
    },

    technologies: [
      "Python",
      "SQL",
      "PostgreSQL",
      "SQLite",
      "Streamlit",
      "Data Analytics",
      "Business Intelligence",
    ],
  },
]