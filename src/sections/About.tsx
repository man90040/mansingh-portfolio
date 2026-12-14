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
    label: "GET TO KNOW ME",
    title: "About Me",
    headline: "Engineering reliable software for real-world challenges.",
    paragraphs: [
      "I am a software engineer with over five years of Android development experience across government technology, automotive infotainment and enterprise applications.",
      "My expertise includes Kotlin, Java, Android SDK, modern application architecture, API integration, offline data management and performance optimization.",
      "I enjoy solving practical business problems through reliable software. My experience includes government traffic enforcement systems, automotive keyboard frameworks and enterprise field-service CRM applications.",
      "Alongside mobile engineering, I am expanding my capabilities in data analytics, SQL, Python and business intelligence through independent hands-on projects.",
    ],
    areas: [
      "Mobile Engineering",
      "Automotive Software",
      "Enterprise Solutions",
      "Data Analytics",
    ],
    years: "Years of Android experience",
    officers: "Traffic officers supported",
    users: "Enterprise CRM users",
    projects: "Independent projects",
  },

  fr: {
    label: "DÉCOUVREZ MON PROFIL",
    title: "À propos de moi",
    headline: "Concevoir des logiciels fiables pour des défis concrets.",
    paragraphs: [
      "Je suis ingénieur logiciel avec plus de cinq ans d'expérience en développement Android dans les secteurs public, automobile et des applications d'entreprise.",
      "Mes compétences comprennent Kotlin, Java, Android SDK, les architectures modernes, l'intégration d'API, la gestion des données hors ligne et l'optimisation des performances.",
      "J'aime résoudre des problèmes concrets grâce à des logiciels fiables. Mon expérience couvre les systèmes de contrôle routier, les frameworks de clavier automobile et les applications CRM de terrain.",
      "En parallèle, je développe mes compétences en analyse de données, SQL, Python et business intelligence à travers des projets indépendants.",
    ],
    areas: [
      "Ingénierie mobile",
      "Logiciels automobiles",
      "Solutions d'entreprise",
      "Analyse de données",
    ],
    years: "Années d'expérience Android",
    officers: "Agents de police accompagnés",
    users: "Utilisateurs du CRM",
    projects: "Projets indépendants",
  },

  de: {
    label: "LERNEN SIE MICH KENNEN",
    title: "Über mich",
    headline: "Zuverlässige Software für reale Herausforderungen.",
    paragraphs: [
      "Ich bin Softwareentwickler mit über fünf Jahren Erfahrung in der Android-Entwicklung in den Bereichen öffentliche Verwaltung, Automotive-Infotainment und Unternehmensanwendungen.",
      "Meine Fachkenntnisse umfassen Kotlin, Java, Android SDK, moderne Softwarearchitekturen, API-Integration, Offline-Datenverwaltung und Performance-Optimierung.",
      "Ich löse gerne praktische Geschäftsprobleme durch zuverlässige Software. Meine Erfahrung umfasst Verkehrsüberwachungssysteme, Automotive-Tastatur-Frameworks und CRM-Anwendungen für den Außendienst.",
      "Neben der mobilen Softwareentwicklung erweitere ich meine Kenntnisse in Datenanalyse, SQL, Python und Business Intelligence durch eigenständige Projekte.",
    ],
    areas: [
      "Mobile Softwareentwicklung",
      "Automotive-Software",
      "Unternehmenslösungen",
      "Datenanalyse",
    ],
    years: "Jahre Android-Erfahrung",
    officers: "Unterstützte Verkehrspolizisten",
    users: "CRM-Anwender",
    projects: "Eigenständige Projekte",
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
  const { region, loading } = useRegion()

  const currentLanguage = i18n.language.split("-")[0]

  const language =
    region === "germany" && currentLanguage === "de"
      ? "de"
      : "en"

  const text = translations[language]

  const regionalParagraph =
    region === "india"
      ? "I am open to challenging software engineering opportunities, with a preference for Pune, and flexible regarding relocation and remote work."
      : region === "germany"
        ? language === "de"
          ? "Derzeit lebe ich in Berlin und bin offen für berufliche Möglichkeiten sowie einen Umzug innerhalb Deutschlands."
          : "Currently based in Berlin, Germany, I am open to software engineering opportunities and relocation across Germany."
        : "I am open to international software engineering opportunities, remote collaboration and relocation, with a strong interest in building impactful technology products."

  const paragraphs = loading
    ? text.paragraphs
    : [...text.paragraphs, regionalParagraph]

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
              {paragraphs.map((paragraph, index) => (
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