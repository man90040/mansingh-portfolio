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
    id: "electronica-hitech",
    name: "Electronica Hitech",
    type: "professional",

    category: {
      en: "Enterprise CRM & Field Service",
      fr: "CRM et gestion des interventions",
      de: "CRM und Außendienstmanagement",
    },

    description: {
      en: "End-to-end development of a privately distributed Android CRM application supporting approximately 500 users and complete equipment servicing workflows.",

      fr: "Développement de bout en bout d'une application CRM Android privée destinée à environ 500 utilisateurs et à la gestion des interventions techniques.",

      de: "End-to-End-Entwicklung einer intern bereitgestellten Android-CRM-Anwendung für rund 500 Nutzer zur Verwaltung von Service- und Wartungsprozessen.",
    },

    highlights: {
      en: [
        "End-to-end Android application development",
        "User authentication and role-based access workflows",
        "GPS-based engineer check-in and check-out",
        "Service case creation, assignment and closure",
        "Customer OTP-based service completion",
        "Multiple PDF report generation workflows",
        "Offline data storage and synchronization",
        "Camera integration and push notifications",
        "On-site client support and production troubleshooting",
      ],

      fr: [
        "Développement Android de bout en bout",
        "Authentification et gestion des accès par rôle",
        "Pointage des techniciens par GPS",
        "Création, attribution et clôture des interventions",
        "Validation des interventions par code OTP",
        "Génération de plusieurs types de rapports PDF",
        "Stockage hors ligne et synchronisation",
        "Intégration de la caméra et notifications push",
        "Support client sur site et résolution des incidents",
      ],

      de: [
        "End-to-End-Entwicklung der Android-Anwendung",
        "Authentifizierung und rollenbasierte Zugriffsprozesse",
        "GPS-basierte An- und Abmeldung der Servicetechniker",
        "Erstellung, Zuweisung und Abschluss von Servicefällen",
        "Kundenbestätigung mittels OTP",
        "Generierung verschiedener PDF-Berichte",
        "Offline-Datenspeicherung und Synchronisierung",
        "Kameraintegration und Push-Benachrichtigungen",
        "Kundensupport vor Ort und Fehlerbehebung im Produktivbetrieb",
      ],
    },

    technologies: [
      "Java",
      "Kotlin",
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

  {
    id: "nissan",
    name: "Nissan Global Infotainment",
    type: "professional",

    category: {
      en: "Android Automotive",
      fr: "Android automobile",
      de: "Android Automotive",
    },

    description: {
      en: "Contributed to Android Automotive keyboard framework development for Nissan's global infotainment platform.",

      fr: "Contribution au développement du framework clavier Android Automotive pour la plateforme d'infodivertissement mondiale de Nissan.",

      de: "Mitwirkung an der Entwicklung des Android-Automotive-Tastaturframeworks für die globale Infotainment-Plattform von Nissan.",
    },

    highlights: {
      en: [
        "Android Automotive OS development",
        "Multilingual keyboard functionality",
        "Android framework integration",
        "Production issue investigation",
      ],

      fr: [
        "Développement Android Automotive OS",
        "Fonctionnalités de clavier multilingue",
        "Intégration du framework Android",
        "Analyse des incidents en production",
      ],

      de: [
        "Entwicklung für Android Automotive OS",
        "Mehrsprachige Tastaturfunktionen",
        "Integration des Android-Frameworks",
        "Analyse von Produktionsproblemen",
      ],
    },

    technologies: [
      "Java",
      "Android Framework",
      "AAOS",
      "IME",
      "Android SDK",
    ],
  },

  {
    id: "echallan",
    name: "Maharashtra E-Challan",
    type: "professional",

    category: {
      en: "Government Technology",
      fr: "Technologie gouvernementale",
      de: "Technologie für öffentliche Verwaltung",
    },

    description: {
      en: "Government traffic enforcement platform supporting approximately 3,400 traffic police officers in their daily operations.",

      fr: "Plateforme de contrôle routier utilisée par environ 3 400 agents de la police de la circulation.",

      de: "Plattform zur Verkehrsüberwachung, die rund 3.400 Verkehrspolizisten bei ihrer täglichen Arbeit unterstützt.",
    },

    highlights: {
      en: [
        "Digital traffic enforcement workflows",
        "Payment processing integration",
        "ANPR and CCTV integration",
        "Offline data synchronization",
        "Application performance optimization",
        "Production maintenance and releases",
      ],

      fr: [
        "Gestion numérique des infractions routières",
        "Intégration des paiements",
        "Intégration ANPR et vidéosurveillance",
        "Synchronisation des données hors ligne",
        "Optimisation des performances",
        "Maintenance et mises en production",
      ],

      de: [
        "Digitale Verkehrsüberwachungsprozesse",
        "Integration der Zahlungsabwicklung",
        "ANPR- und CCTV-Integration",
        "Offline-Datensynchronisierung",
        "Optimierung der Anwendungsleistung",
        "Produktionswartung und Releases",
      ],
    },

    technologies: [
      "Android SDK",
      "Java",
      "Kotlin",
      "REST APIs",
      "SQLite",
      "ANPR",
      "CCTV",
    ],
  },
]