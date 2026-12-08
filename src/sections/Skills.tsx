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
    label: "MY TECHNICAL TOOLKIT",
    title: "Technical Skills",
    subtitle:
      "Technologies, frameworks and tools I use to build reliable software and data-driven solutions.",
    core: "Core expertise",
    professional: "Professional experience",
    applied: "Applied experience",
    developing: "Developing expertise",
  },
  fr: {
    label: "MES COMPÉTENCES TECHNIQUES",
    title: "Compétences techniques",
    subtitle:
      "Technologies, frameworks et outils que j'utilise pour créer des logiciels fiables et des solutions basées sur les données.",
    core: "Expertise principale",
    professional: "Expérience professionnelle",
    applied: "Expérience pratique",
    developing: "Compétences en développement",
  },
  de: {
    label: "MEIN TECHNISCHES TOOLKIT",
    title: "Technische Kenntnisse",
    subtitle:
      "Technologien, Frameworks und Werkzeuge, die ich zur Entwicklung zuverlässiger Software und datenbasierter Lösungen verwende.",
    core: "Kernkompetenz",
    professional: "Berufserfahrung",
    applied: "Praktische Erfahrung",
    developing: "Kenntnisse im Aufbau",
  },
}

const skillGroups = [
  {
    id: "mobile",
    icon: Smartphone,
    level: "core",
    title: {
      en: "Mobile Development",
      fr: "Développement mobile",
      de: "Mobile Entwicklung",
    },
    skills: [
      "Kotlin",
      "Java",
      "Android SDK",
      "Jetpack Compose",
      "XML",
      "AndroidX",
      "Material Design 3",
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
      "Dependency Injection",
      "Coroutines",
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
      en: "Automotive Engineering",
      fr: "Ingénierie automobile",
      de: "Automotive Engineering",
    },
    skills: [
      "Android Automotive OS",
      "Android Framework",
      "IME",
      "Infotainment Systems",
      "Multilingual Input",
    ],
  },
  {
    id: "database",
    icon: Database,
    level: "applied",
    title: {
      en: "Databases & APIs",
      fr: "Bases de données et API",
      de: "Datenbanken & APIs",
    },
    skills: [
      "Room",
      "SQLite",
      "PostgreSQL",
      "Retrofit",
      "REST APIs",
      "JSON",
      "Firebase",
      "Offline Data Sync",
    ],
  },
  {
    id: "analytics",
    icon: ChartNoAxesCombined,
    level: "developing",
    title: {
      en: "Data Analytics",
      fr: "Analyse de données",
      de: "Datenanalyse",
    },
    skills: [
      "Python",
      "SQL",
      "Pandas",
      "Power BI (Basic)",
      "Excel",
      "Streamlit",
      "Data Visualization",
      "Business Intelligence",
    ],
  },
  {
    id: "tools",
    icon: Terminal,
    level: "applied",
    title: {
      en: "Development & Testing",
      fr: "Développement et tests",
      de: "Entwicklung & Tests",
    },
    skills: [
      "Git",
      "GitHub",
      "GitHub Actions",
      "Gradle",
      "JUnit",
      "Android Studio",
      "VS Code",
      "Debugging",
      "Performance Optimization",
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
