import type { Project } from "./projects"

export const personalProjects: Project[] = [
  {
    id: "fintrack",
    name: "FinTrack",
    type: "personal",

    category: {
      en: "Fintech & Modern Android Engineering",
      fr: "Fintech et ingénierie Android moderne",
      de: "Fintech und moderne Android-Entwicklung",
    },

    description: {
      en: "An independent Android personal finance application demonstrating modern Android engineering through Kotlin, Jetpack Compose, Clean Architecture, reactive state management, local data persistence and automated testing.",

      fr: "Une application Android indépendante de gestion financière démontrant les pratiques modernes de développement avec Kotlin, Jetpack Compose, Clean Architecture, la gestion réactive des états, la persistance locale et les tests automatisés.",

      de: "Eine eigenständig entwickelte Android-Finanzanwendung zur Demonstration moderner Android-Entwicklung mit Kotlin, Jetpack Compose, Clean Architecture, reaktiver Zustandsverwaltung, lokaler Datenspeicherung und automatisierten Tests.",
    },

    highlights: {
      en: [
        "Personal expense management and financial tracking",
        "Declarative UI using Jetpack Compose and Material 3",
        "MVVM and Clean Architecture",
        "Reactive state management using StateFlow",
        "Dependency injection with Hilt",
        "Local data persistence using Room",
        "Background task execution with WorkManager",
        "Automated unit testing with JUnit",
        "Continuous integration using GitHub Actions",
      ],

      fr: [
        "Gestion des dépenses et suivi financier",
        "Interface déclarative avec Jetpack Compose et Material 3",
        "MVVM et Clean Architecture",
        "Gestion réactive des états avec StateFlow",
        "Injection de dépendances avec Hilt",
        "Persistance locale des données avec Room",
        "Exécution des tâches en arrière-plan avec WorkManager",
        "Tests unitaires automatisés avec JUnit",
        "Intégration continue avec GitHub Actions",
      ],

      de: [
        "Verwaltung persönlicher Ausgaben und Finanzübersicht",
        "Deklarative Benutzeroberfläche mit Jetpack Compose und Material 3",
        "MVVM und Clean Architecture",
        "Reaktive Zustandsverwaltung mit StateFlow",
        "Dependency Injection mit Hilt",
        "Lokale Datenspeicherung mit Room",
        "Hintergrundaufgaben mit WorkManager",
        "Automatisierte Unit-Tests mit JUnit",
        "Continuous Integration mit GitHub Actions",
      ],
    },

    technologies: [
      "Kotlin",
      "Jetpack Compose",
      "Material 3",
      "MVVM",
      "Clean Architecture",
      "Hilt",
      "Room",
      "WorkManager",
      "StateFlow",
      "JUnit",
      "GitHub Actions",
    ],

    website: "https://github.com/man90040/FinTrack-Android",
  },

  {
    id: "autodrive",
    name: "AutoDrive",
    type: "personal",

    category: {
      en: "Automotive Software & Vehicle Telemetry",
      fr: "Logiciels automobiles et télémétrie",
      de: "Automotive-Software und Fahrzeugtelemetrie",
    },

    description: {
      en: "An Android-based vehicle telemetry simulator demonstrating automotive software concepts, simulated vehicle data processing, Kotlin and Java interoperability, and testable engineering logic.",

      fr: "Un simulateur de télémétrie automobile basé sur Android démontrant les concepts logiciels automobiles, le traitement de données simulées, l'interopérabilité Kotlin et Java ainsi que la logique logicielle testable.",

      de: "Ein Android-basierter Fahrzeugtelemetrie-Simulator zur Demonstration von Automotive-Softwarekonzepten, simulierter Fahrzeugdatenverarbeitung, Kotlin-Java-Interoperabilität und testbarer Softwarelogik.",
    },

    highlights: {
      en: [
        "Simulation of vehicle telemetry data",
        "Vehicle data processing and calculations",
        "Kotlin and Java interoperability",
        "Automated unit testing of application logic",
        "Reproducible Gradle build configuration",
        "Continuous integration using GitHub Actions",
      ],

      fr: [
        "Simulation des données de télémétrie automobile",
        "Traitement et calcul des données du véhicule",
        "Interopérabilité Kotlin et Java",
        "Tests unitaires automatisés de la logique applicative",
        "Configuration Gradle reproductible",
        "Intégration continue avec GitHub Actions",
      ],

      de: [
        "Simulation von Fahrzeugtelemetriedaten",
        "Verarbeitung und Berechnung von Fahrzeugdaten",
        "Kotlin-Java-Interoperabilität",
        "Automatisierte Unit-Tests der Anwendungslogik",
        "Reproduzierbare Gradle-Build-Konfiguration",
        "Continuous Integration mit GitHub Actions",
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

    website: "https://github.com/man90040/AutoDrive-Android",
  },

  {
    id: "retailiq",
    name: "RetailIQ",
    type: "personal",

    category: {
      en: "Data Engineering & Business Intelligence",
      fr: "Ingénierie des données et Business Intelligence",
      de: "Data Engineering und Business Intelligence",
    },

    description: {
      en: "An end-to-end retail analytics project combining relational database migration, SQL-based business analysis, data validation and interactive Streamlit dashboards. Built using synthetic retail data to demonstrate practical data engineering and business intelligence workflows.",

      fr: "Un projet complet d'analyse commerciale combinant migration de bases de données relationnelles, analyse métier avec SQL, validation des données et tableaux de bord Streamlit. Développé avec des données synthétiques pour démontrer des processus d'ingénierie des données et de Business Intelligence.",

      de: "Ein End-to-End-Projekt für Handelsanalysen, das relationale Datenbankmigration, SQL-basierte Geschäftsanalysen, Datenvalidierung und interaktive Streamlit-Dashboards kombiniert. Entwickelt mit synthetischen Handelsdaten zur Demonstration von Data-Engineering- und Business-Intelligence-Prozessen.",
    },

    highlights: {
      en: [
        "Analysis of 40,000 synthetic retail orders",
        "Processing of 79,982 order line records",
        "Relational dataset containing 8,000 customers",
        "Database migration from SQLite to PostgreSQL",
        "Revenue, gross profit and margin analysis",
        "Advanced SQL queries and window functions",
        "Interactive business intelligence dashboards",
        "Data integrity validation and automated testing",
      ],

      fr: [
        "Analyse de 40 000 commandes synthétiques",
        "Traitement de 79 982 lignes de commande",
        "Jeu de données relationnel de 8 000 clients",
        "Migration de SQLite vers PostgreSQL",
        "Analyse du chiffre d'affaires, du bénéfice brut et des marges",
        "Requêtes SQL avancées et fonctions de fenêtrage",
        "Tableaux de bord décisionnels interactifs",
        "Validation de l'intégrité des données et tests automatisés",
      ],

      de: [
        "Analyse von 40.000 synthetischen Bestellungen",
        "Verarbeitung von 79.982 Bestellpositionen",
        "Relationaler Datensatz mit 8.000 Kunden",
        "Datenbankmigration von SQLite zu PostgreSQL",
        "Analyse von Umsatz, Bruttogewinn und Margen",
        "Erweiterte SQL-Abfragen und Fensterfunktionen",
        "Interaktive Business-Intelligence-Dashboards",
        "Validierung der Datenintegrität und automatisierte Tests",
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
      "Data Validation",
    ],

    website: "https://github.com/man90040/RetailIQ-Analytics",
  },

  {
    id: "shophub",
    name: "ShopHub",
    type: "personal",

    category: {
      en: "Android E-commerce Application",
      fr: "Application Android de commerce électronique",
      de: "Android-E-Commerce-Anwendung",
    },

    description: {
      en: "An independently developed Android e-commerce application exploring mobile shopping workflows and the implementation of a consumer-facing Android application.",

      fr: "Une application Android de commerce électronique développée indépendamment pour explorer les parcours d'achat mobiles et la réalisation d'une application destinée aux consommateurs.",

      de: "Eine eigenständig entwickelte Android-E-Commerce-Anwendung zur Umsetzung mobiler Einkaufsprozesse und einer verbraucherorientierten Android-Anwendung.",
    },

    highlights: {
      en: [
        "Mobile shopping workflows",
        "Android user interface development",
        "Gradle-based application build",
        "Git-based source code management",
      ],

      fr: [
        "Parcours d'achat mobiles",
        "Développement d'interfaces Android",
        "Compilation de l'application avec Gradle",
        "Gestion du code source avec Git",
      ],

      de: [
        "Mobile Einkaufsprozesse",
        "Entwicklung von Android-Benutzeroberflächen",
        "Anwendungsbuild mit Gradle",
        "Quellcodeverwaltung mit Git",
      ],
    },

    technologies: [
      "Android",
      "Gradle",
      "Git",
    ],

    website: "https://github.com/man90040/ShopHub-Android",
  },

  {
    id: "newsplus",
    name: "NewsPulse",
    type: "personal",

    category: {
      en: "Android News & Digital Content",
      fr: "Actualités Android et contenu numérique",
      de: "Android-Nachrichten und digitale Inhalte",
    },

    description: {
      en: "An independent Android news application focused on mobile content presentation and the development of a user-facing digital news experience.",

      fr: "Une application Android indépendante d'actualités axée sur la présentation de contenus mobiles et le développement d'une expérience numérique destinée aux lecteurs.",

      de: "Eine eigenständig entwickelte Android-Nachrichtenanwendung mit Schwerpunkt auf mobiler Inhaltsdarstellung und einer benutzerorientierten digitalen Nachrichtenerfahrung.",
    },

    highlights: {
      en: [
        "Mobile news content presentation",
        "Android user interface development",
        "Gradle-based application build",
        "Git-based source code management",
      ],

      fr: [
        "Présentation mobile de contenus d'actualité",
        "Développement d'interfaces Android",
        "Compilation de l'application avec Gradle",
        "Gestion du code source avec Git",
      ],

      de: [
        "Mobile Darstellung von Nachrichteninhalten",
        "Entwicklung von Android-Benutzeroberflächen",
        "Anwendungsbuild mit Gradle",
        "Quellcodeverwaltung mit Git",
      ],
    },

    technologies: [
      "Android",
      "Gradle",
      "Git",
    ],

    website: "https://github.com/man90040/NewsPulse-Android",
  },
]