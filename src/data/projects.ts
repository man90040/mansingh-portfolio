export type Language = "en" | "fr" | "de"

export type LocalizedText = Record<Language, string>

export interface Project {
  id: string
  name: string
  type: "professional" | "personal"
  category: LocalizedText
  description: LocalizedText
  highlights: Record<Language, string[]>
  technologies: string[]
  website?: string
  image?: string
}

export const projects: Project[] = [
  {
    id: "echallan",
    name: "Maharashtra E-Challan",
    type: "professional",

    category: {
      en: "Government Technology & Digital Enforcement",
      fr: "Technologie publique et contrôle routier numérique",
      de: "Verwaltungstechnologie und digitale Verkehrsüberwachung",
    },

    description: {
      en: "Production Android platform supporting approximately 3,400 traffic police officers in their daily enforcement operations across Maharashtra, India. Contributed to core application development, system integrations, offline functionality, performance optimization and production maintenance.",

      fr: "Plateforme Android en production utilisée quotidiennement par environ 3 400 agents de la police routière dans le Maharashtra, en Inde. Contribution au développement des modules principaux, aux intégrations système, aux fonctionnalités hors ligne, à l'optimisation des performances et à la maintenance.",

      de: "Produktiv eingesetzte Android-Plattform für rund 3.400 Verkehrspolizisten bei ihrer täglichen Arbeit im indischen Bundesstaat Maharashtra. Mitarbeit an zentralen Anwendungsmodulen, Systemintegrationen, Offline-Funktionen, Performance-Optimierung und Wartung.",
    },

    highlights: {
      en: [
        "Development and maintenance of core Android application modules",
        "Implementation of digital traffic enforcement workflows",
        "REST API integration with backend services",
        "Integration of payment processing workflows",
        "ANPR and CCTV system integration",
        "Offline data persistence and synchronization",
        "Application debugging and performance optimization",
        "Production maintenance and application releases",
      ],

      fr: [
        "Développement et maintenance des modules Android principaux",
        "Implémentation des processus numériques de contrôle routier",
        "Intégration des API REST avec les services backend",
        "Intégration des processus de paiement",
        "Intégration des systèmes ANPR et de vidéosurveillance",
        "Persistance et synchronisation des données hors ligne",
        "Débogage et optimisation des performances",
        "Maintenance et mises en production",
      ],

      de: [
        "Entwicklung und Wartung zentraler Android-Anwendungsmodule",
        "Implementierung digitaler Verkehrsüberwachungsprozesse",
        "REST-API-Integration mit Backend-Diensten",
        "Integration von Zahlungsprozessen",
        "Integration von ANPR- und CCTV-Systemen",
        "Offline-Datenspeicherung und Synchronisierung",
        "Debugging und Performance-Optimierung",
        "Wartung im Produktivbetrieb und Anwendungsreleases",
      ],
    },

    technologies: [
      "Kotlin",
      "Java",
      "Android SDK",
      "MVVM",
      "REST APIs",
      "Retrofit",
      "SQLite",
      "ANPR",
      "CCTV",
    ],
  },

  {
    id: "nissan",
    name: "Nissan Global Infotainment",
    type: "professional",

    category: {
      en: "Automotive Software & Android Framework",
      fr: "Logiciels automobiles et framework Android",
      de: "Automotive-Software und Android-Framework",
    },

    description: {
      en: "Contributed to framework-level development of a multilingual keyboard module for Nissan's global Android Automotive OS infotainment platform. The project involved Android Framework integration, input method functionality and software development within an automotive environment.",

      fr: "Contribution au développement d'un module de clavier multilingue au niveau du framework pour la plateforme mondiale d'infodivertissement Android Automotive OS de Nissan. Le projet comprenait l'intégration du framework Android, les méthodes de saisie et le développement logiciel dans un environnement automobile.",

      de: "Mitentwicklung eines mehrsprachigen Tastaturmoduls auf Framework-Ebene für die globale Android Automotive OS Infotainment-Plattform von Nissan. Das Projekt umfasste Android-Framework-Integration, Eingabemethoden und Softwareentwicklung in einer Automotive-Umgebung.",
    },

    highlights: {
      en: [
        "Android Automotive OS and AOSP framework development",
        "Multilingual keyboard functionality",
        "Input Method Editor (IME) development and integration",
        "Android Framework integration within automotive infotainment",
        "Investigation and debugging of production software issues",
      ],

      fr: [
        "Développement au niveau du framework Android Automotive OS et AOSP",
        "Fonctionnalités de clavier multilingue",
        "Développement et intégration des méthodes de saisie (IME)",
        "Intégration du framework Android dans l'infodivertissement automobile",
        "Analyse et débogage des incidents logiciels en production",
      ],

      de: [
        "Framework-Entwicklung für Android Automotive OS und AOSP",
        "Mehrsprachige Tastaturfunktionen",
        "Entwicklung und Integration von Eingabemethoden (IME)",
        "Android-Framework-Integration im Automotive-Infotainment",
        "Analyse und Debugging von Softwareproblemen im Produktivbetrieb",
      ],
    },

    technologies: [
      "Java",
      "AOSP",
      "Android Automotive OS",
      "Android Framework",
      "IME",
      "Android SDK",
      "Automotive Infotainment",
    ],
  },

  {
    id: "electronica-hitech",
    name: "Electronica Hitech CRM",
    type: "professional",

    category: {
      en: "Enterprise CRM & Field Service Management",
      fr: "CRM d'entreprise et gestion des interventions",
      de: "Enterprise-CRM und Außendienstmanagement",
    },

    description: {
      en: "End-to-end development of a privately distributed Android CRM application supporting approximately 500 users. The application digitizes equipment servicing workflows, including service assignment, engineer attendance, customer verification, reporting and offline data synchronization.",

      fr: "Développement de bout en bout d'une application CRM Android distribuée en interne et destinée à environ 500 utilisateurs. L'application numérise les processus de maintenance, notamment l'attribution des interventions, le suivi des techniciens, la validation client, les rapports et la synchronisation hors ligne.",

      de: "End-to-End-Entwicklung einer intern bereitgestellten Android-CRM-Anwendung für rund 500 Nutzer. Die Anwendung digitalisiert Wartungsprozesse, einschließlich Servicezuweisung, Anwesenheitserfassung der Techniker, Kundenbestätigung, Berichterstellung und Offline-Datensynchronisierung.",
    },

    highlights: {
      en: [
        "End-to-end Android application development",
        "User authentication and role-based access workflows",
        "GPS-based field engineer check-in and check-out",
        "Service request creation, assignment and lifecycle management",
        "Customer OTP verification for service completion",
        "PDF report generation for service documentation",
        "Offline data persistence and background synchronization",
        "REST API integration with enterprise backend services",
        "Camera integration and push notifications",
        "On-site client support and production troubleshooting",
      ],

      fr: [
        "Développement Android de bout en bout",
        "Authentification et gestion des accès par rôle",
        "Pointage GPS des techniciens sur le terrain",
        "Création, attribution et gestion du cycle de vie des interventions",
        "Validation client par code OTP lors de la clôture",
        "Génération de rapports PDF pour la documentation",
        "Persistance des données hors ligne et synchronisation en arrière-plan",
        "Intégration des API REST avec les services backend",
        "Intégration de la caméra et notifications push",
        "Support client sur site et résolution des incidents",
      ],

      de: [
        "End-to-End-Entwicklung der Android-Anwendung",
        "Authentifizierung und rollenbasierte Zugriffsprozesse",
        "GPS-basierte An- und Abmeldung der Außendiensttechniker",
        "Erstellung, Zuweisung und Verwaltung von Servicefällen",
        "Kundenbestätigung mittels OTP beim Serviceabschluss",
        "PDF-Berichterstellung zur Servicedokumentation",
        "Offline-Datenspeicherung und Hintergrundsynchronisierung",
        "REST-API-Integration mit Unternehmens-Backend-Diensten",
        "Kameraintegration und Push-Benachrichtigungen",
        "Kundensupport vor Ort und Fehlerbehebung im Produktivbetrieb",
      ],
    },

    technologies: [
      "Java",
      "Kotlin",
      "Android SDK",
      "XML",
      "MVVM",
      "Retrofit",
      "REST APIs",
      "SQLite",
      "Room",
      "Firebase",
      "Google Maps",
      "GPS",
      "WorkManager",
      "PDF Libraries",
    ],

    website: "https://electronicahitech.com/",
  },
]