import { motion } from "motion/react"
import { useTranslation } from "react-i18next"
import {
  Smartphone,
  CarFront,
  ChartNoAxesCombined,
  Building2,
} from "lucide-react"

import { useRegion } from "../context/RegionContext"

const translations = {
  en: {
    label: "PROFESSIONAL PROFILE",
    title: "Engineering Background",
    headline:
      "Android engineering across government, automotive and enterprise applications.",

    paragraphs: [
      "Professional experience spans the development and maintenance of production Android applications, from government traffic enforcement systems to automotive infotainment and enterprise field-service solutions.",

      "Key contributions include a traffic enforcement application supporting approximately 3,400 daily users, Android Automotive OS keyboard framework development for Nissan infotainment systems, and an enterprise CRM application supporting approximately 500 field-service users.",

      "Technical expertise includes Kotlin, Java, Jetpack Compose, AOSP, AAOS, MVVM, Clean Architecture, REST API integration, offline data synchronization, performance optimization and automated testing.",

      "Complementary experience in Python, SQL, PostgreSQL and data analytics through independent engineering projects.",
    ],

    areas: [
      "Android Engineering",
      "Automotive & AOSP",
      "Enterprise Applications",
      "Data & Backend Engineering",
    ],

    years: "Years of Android experience",
    officers: "Daily traffic enforcement users",
    users: "Enterprise CRM users",
    projects: "Portfolio projects",
  },

  fr: {
    label: "PROFIL PROFESSIONNEL",
    title: "Parcours professionnel",
    headline:
      "Ingénierie Android dans les secteurs public, automobile et des entreprises.",

    paragraphs: [
      "Expérience professionnelle dans le développement et la maintenance d'applications Android en production, notamment dans les domaines du contrôle routier, de l'infodivertissement automobile et des solutions d'entreprise.",

      "Contributions à une application de contrôle routier utilisée quotidiennement par environ 3 400 utilisateurs, au développement d'un framework de clavier Android Automotive OS pour Nissan et à une application CRM destinée à environ 500 utilisateurs sur le terrain.",

      "Compétences techniques en Kotlin, Java, Jetpack Compose, AOSP, AAOS, MVVM, Clean Architecture, intégration d'API REST, synchronisation hors ligne, optimisation des performances et tests automatisés.",

      "Expérience complémentaire en Python, SQL, PostgreSQL et analyse de données à travers des projets indépendants.",
    ],

    areas: [
      "Ingénierie Android",
      "Automobile & AOSP",
      "Applications d'entreprise",
      "Données & Backend",
    ],

    years: "Années d'expérience Android",
    officers: "Utilisateurs quotidiens",
    users: "Utilisateurs du CRM",
    projects: "Projets du portfolio",
  },

  de: {
    label: "BERUFLICHES PROFIL",
    title: "Beruflicher Hintergrund",
    headline:
      "Android-Entwicklung für öffentliche Verwaltung, Automotive und Unternehmensanwendungen.",

    paragraphs: [
      "Berufserfahrung in der Entwicklung und Wartung produktiv eingesetzter Android-Anwendungen, insbesondere in den Bereichen Verkehrsüberwachung, Automotive-Infotainment und Außendienstlösungen für Unternehmen.",

      "Zu den wichtigsten Beiträgen zählen eine Verkehrsüberwachungsanwendung mit rund 3.400 täglichen Nutzern, die Entwicklung eines Android Automotive OS Tastatur-Frameworks für Nissan-Infotainmentsysteme sowie eine CRM-Anwendung für rund 500 Außendienstmitarbeiter.",

      "Technische Schwerpunkte sind Kotlin, Java, Jetpack Compose, AOSP, AAOS, MVVM, Clean Architecture, REST-API-Integration, Offline-Datensynchronisation, Performance-Optimierung und automatisierte Tests.",

      "Ergänzende Erfahrung in Python, SQL, PostgreSQL und Datenanalyse durch eigenständig entwickelte Softwareprojekte.",
    ],

    areas: [
      "Android-Entwicklung",
      "Automotive & AOSP",
      "Unternehmensanwendungen",
      "Daten & Backend",
    ],

    years: "Jahre Android-Erfahrung",
    officers: "Tägliche Nutzer der Verkehrsüberwachung",
    users: "CRM-Anwender",
    projects: "Portfolio-Projekte",
  },
}

const icons = [
  Smartphone,
  CarFront,
  Building2,
  ChartNoAxesCombined,
]

export default function About() {
  const { i18n } = useTranslation()
  const { region } = useRegion()

  const currentLanguage = i18n.language.split("-")[0]

  const language =
    region === "germany" && currentLanguage === "de"
      ? "de"
      : "en"

  const text = translations[language]

  const stats = [
    { value: "5+", label: text.years },
    { value: "3,400", label: text.officers },
    { value: "500", label: text.users },
    { value: "5", label: text.projects },
  ]

  return (
    <section
      id="about"
      className="mx-auto max-w-7xl scroll-mt-24 px-6 py-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <p
          className="mb-3 text-sm font-semibold tracking-widest"
          style={{ color: "var(--accent)" }}
        >
          {text.label}
        </p>

        <h2 className="text-4xl font-bold md:text-5xl">
          {text.title}
        </h2>

        <div className="mt-12 grid items-start gap-12 lg:grid-cols-2">
          <div>
            <h3 className="mb-6 text-2xl font-bold leading-snug md:text-3xl">
              {text.headline}
            </h3>

            <div className="space-y-5">
              {text.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="leading-relaxed"
                  style={{
                    color: "var(--text-secondary)",
                  }}
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border p-5 md:p-7"
                  style={{
                    borderColor: "var(--border)",
                    background: "var(--card, transparent)",
                  }}
                >
                  <p
                    className="text-3xl font-bold md:text-4xl"
                    style={{ color: "var(--accent)" }}
                  >
                    {stat.value}
                  </p>

                  <p
                    className="mt-3 text-sm leading-relaxed"
                    style={{
                      color: "var(--text-secondary)",
                    }}
                  >
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-4">
              {text.areas.map((area, index) => {
                const Icon = icons[index]

                return (
                  <div
                    key={area}
                    className="flex flex-col gap-3 rounded-2xl border p-5"
                    style={{
                      borderColor: "var(--border)",
                    }}
                  >
                    <Icon
                      size={26}
                      style={{ color: "var(--accent)" }}
                    />

                    <span className="text-sm font-semibold">
                      {area}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}