import { motion } from "motion/react"
import { useTranslation } from "react-i18next"
import {
  Smartphone,
  Layers,
  CarFront,
  Database,
  ChartNoAxesCombined,
  Terminal,
} from "lucide-react"

const translations = {
  en: {
    label: "ENGINEERING COMPETENCIES",
    title: "Technical Skills",
    subtitle:
      "Core expertise in Android and automotive software engineering, supported by experience in software architecture, system integration, testing and complementary backend and data technologies.",
    core: "Core expertise",
    professional: "Professional experience",
    applied: "Professional & project experience",
    developing: "Complementary skills",
  },

  fr: {
    label: "COMPÉTENCES EN INGÉNIERIE",
    title: "Compétences techniques",
    subtitle:
      "Expertise principale en ingénierie Android et automobile, complétée par des compétences en architecture logicielle, intégration de systèmes, tests, développement backend et technologies de données.",
    core: "Expertise principale",
    professional: "Expérience professionnelle",
    applied: "Expérience professionnelle et projets",
    developing: "Compétences complémentaires",
  },

  de: {
    label: "ENGINEERING-KOMPETENZEN",
    title: "Technische Kenntnisse",
    subtitle:
      "Kernkompetenzen in der Android- und Automotive-Softwareentwicklung, ergänzt durch Erfahrung in Softwarearchitektur, Systemintegration, Tests sowie Backend- und Datentechnologien.",
    core: "Kernkompetenz",
    professional: "Berufserfahrung",
    applied: "Berufs- und Projekterfahrung",
    developing: "Ergänzende Kenntnisse",
  },
}

const skillGroups = [
  {
    id: "mobile",
    icon: Smartphone,
    level: "core",

    title: {
      en: "Android Engineering",
      fr: "Ingénierie Android",
      de: "Android-Entwicklung",
    },

    skills: [
      "Kotlin",
      "Java",
      "Android SDK",
      "Jetpack Compose",
      "Material 3",
      "AndroidX",
      "XML",
      "Jetpack Navigation",
    ],
  },

  {
    id: "architecture",
    icon: Layers,
    level: "core",

    title: {
      en: "Software Architecture",
      fr: "Architecture logicielle",
      de: "Softwarearchitektur",
    },

    skills: [
      "MVVM",
      "Clean Architecture",
      "Hilt",
      "Dagger",
      "Dependency Injection",
      "Coroutines",
      "Flow",
      "StateFlow",
      "WorkManager",
      "OOP",
    ],
  },

  {
    id: "automotive",
    icon: CarFront,
    level: "professional",

    title: {
      en: "Automotive & Android Framework",
      fr: "Automobile et framework Android",
      de: "Automotive & Android-Framework",
    },

    skills: [
      "AOSP",
      "Android Automotive OS (AAOS)",
      "Android Framework",
      "IME",
      "Infotainment Systems",
      "Multilingual Input",
    ],
  },

  {
    id: "database",
    icon: Database,
    level: "professional",

    title: {
      en: "API Integration & Data Persistence",
      fr: "Intégration API et persistance des données",
      de: "API-Integration & Datenpersistenz",
    },

    skills: [
      "REST APIs",
      "Retrofit",
      "JSON",
      "Room",
      "SQLite",
      "Firebase",
      "Offline Data Sync",
    ],
  },

  {
    id: "tools",
    icon: Terminal,
    level: "applied",

    title: {
      en: "Testing, CI/CD & Development",
      fr: "Tests, CI/CD et développement",
      de: "Tests, CI/CD & Entwicklung",
    },

    skills: [
      "JUnit",
      "Espresso",
      "Jenkins",
      "GitHub Actions",
      "Git",
      "GitHub",
      "Gradle",
      "Android Studio",
      "VS Code",
      "Debugging",
      "Performance Optimization",
    ],
  },

  {
    id: "analytics",
    icon: ChartNoAxesCombined,
    level: "developing",

    title: {
      en: "Backend & Data Analytics",
      fr: "Backend et analyse de données",
      de: "Backend & Datenanalyse",
    },

    skills: [
      "Python",
      "SQL",
      "FastAPI",
      "PostgreSQL",
      "Pandas",
      "Streamlit",
      "Docker",
      "Excel",
      "Power BI (Basic)",
      "Data Visualization",
      "Business Intelligence",
    ],
  },
] as const

export default function Skills() {
  const { i18n } = useTranslation()

  const currentLanguage = i18n.language.split("-")[0]

  const language =
    currentLanguage === "fr" || currentLanguage === "de"
      ? currentLanguage
      : "en"

  const text = translations[language]

  return (
    <section
      id="skills"
      className="mx-auto max-w-7xl scroll-mt-24 px-6 py-24"
    >
      <div className="mb-12">
        <p
          className="mb-3 text-sm font-semibold tracking-widest"
          style={{ color: "var(--accent)" }}
        >
          {text.label}
        </p>

        <h2 className="text-4xl font-bold md:text-5xl">
          {text.title}
        </h2>

        <p
          className="mt-4 max-w-3xl leading-relaxed"
          style={{ color: "var(--text-secondary)" }}
        >
          {text.subtitle}
        </p>
      </div>

      <div className="grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, index) => {
          const Icon = group.icon

          return (
            <motion.article
              key={group.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.4,
                delay: (index % 3) * 0.1,
              }}
              whileHover={{ y: -5 }}
              className="flex h-full flex-col rounded-3xl border p-7 transition-shadow duration-300 hover:shadow-lg"
              style={{
                borderColor: "var(--border)",
                background: "var(--surface)",
              }}
            >
              <div
                className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl"
                style={{
                  background:
                    "color-mix(in srgb, var(--accent) 12%, transparent)",
                  color: "var(--accent)",
                }}
              >
                <Icon size={28} strokeWidth={1.8} />
              </div>

              <h3 className="text-xl font-bold">
                {group.title[language]}
              </h3>

              <p
                className="mt-2 text-xs font-semibold tracking-wide"
                style={{ color: "var(--accent)" }}
              >
                {text[group.level]}
              </p>

              <div className="mt-6 flex flex-wrap content-start gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border px-3 py-2 text-xs font-medium"
                    style={{
                      borderColor: "var(--border)",
                      color: "var(--text-secondary)",
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.article>
          )
        })}
      </div>
    </section>
  )
}