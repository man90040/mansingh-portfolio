import { useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import { useTranslation } from "react-i18next"
import {
  FolderOpen,
  GraduationCap,
  ShieldCheck,
  BriefcaseBusiness,
  ChevronDown,
  LockKeyhole,
  Mail,
} from "lucide-react"

const translations = {
  en: {
    label: "QUALIFICATIONS & VERIFICATION",
    title: "Professional Credentials",
    subtitle:
      "Supporting documentation for my academic qualifications and professional experience.",
    explore: "Explore my credentials",
    exploreDescription:
      "Academic records and employment references",
    degree: "Academic Degree",
    degreeDescription:
      "Bachelor of Technology — Computer Science & Engineering",
    recognition: "Academic Recognition",
    recognitionDescription:
      "Anabin university and degree records",
    employment: "Employment References",
    employmentDescription:
      "Experience certificates from five previous employers",
    available: "Available upon request",
    privacy:
      "Original documents are shared privately for professional verification.",
    request: "Request supporting documents",
  },

  fr: {
    label: "QUALIFICATIONS ET VÉRIFICATION",
    title: "Justificatifs professionnels",
    subtitle:
      "Documents justificatifs de mes qualifications académiques et de mon expérience professionnelle.",
    explore: "Explorer mes justificatifs",
    exploreDescription:
      "Documents académiques et références professionnelles",
    degree: "Diplôme universitaire",
    degreeDescription:
      "Bachelor of Technology — Informatique et ingénierie",
    recognition: "Reconnaissance académique",
    recognitionDescription:
      "Documents universitaires et diplômes Anabin",
    employment: "Références professionnelles",
    employmentDescription:
      "Certificats de travail de cinq anciens employeurs",
    available: "Disponible sur demande",
    privacy:
      "Les documents originaux sont partagés en privé pour vérification professionnelle.",
    request: "Demander les justificatifs",
  },

  de: {
    label: "QUALIFIKATIONEN & NACHWEISE",
    title: "Berufliche Nachweise",
    subtitle:
      "Nachweise meiner akademischen Qualifikationen und beruflichen Erfahrung.",
    explore: "Meine Nachweise ansehen",
    exploreDescription:
      "Akademische Dokumente und Arbeitsnachweise",
    degree: "Hochschulabschluss",
    degreeDescription:
      "Bachelor of Technology — Informatik und Ingenieurwesen",
    recognition: "Akademische Anerkennung",
    recognitionDescription:
      "Anabin-Hochschul- und Abschlussnachweise",
    employment: "Arbeitsnachweise",
    employmentDescription:
      "Arbeitsbescheinigungen von fünf früheren Arbeitgebern",
    available: "Auf Anfrage verfügbar",
    privacy:
      "Originaldokumente werden zur beruflichen Überprüfung vertraulich bereitgestellt.",
    request: "Nachweise anfragen",
  },
}

export default function Certifications() {
  const [expanded, setExpanded] = useState(false)
  const { i18n } = useTranslation()

  const currentLanguage = i18n.language.split("-")[0]

  const language =
    currentLanguage === "fr" || currentLanguage === "de"
      ? currentLanguage
      : "en"

  const text = translations[language]

  const credentials = [
    {
      icon: GraduationCap,
      title: text.degree,
      description: text.degreeDescription,
    },
    {
      icon: ShieldCheck,
      title: text.recognition,
      description: text.recognitionDescription,
    },
    {
      icon: BriefcaseBusiness,
      title: text.employment,
      description: text.employmentDescription,
    },
  ]

  return (
    <section
      id="credentials"
      className="mx-auto max-w-7xl scroll-mt-24 px-6 py-16"
    >
      <div className="mb-10">
        <p
          className="mb-3 text-sm font-semibold tracking-widest"
          style={{ color: "var(--accent)" }}
        >
          {text.label}
        </p>

        <h2 className="text-3xl font-bold md:text-4xl">
          {text.title}
        </h2>

        <p
          className="mt-4 max-w-3xl leading-relaxed"
          style={{ color: "var(--text-secondary)" }}
        >
          {text.subtitle}
        </p>
      </div>

      <div
        className="overflow-hidden rounded-3xl border"
        style={{
          borderColor: "var(--border)",
          background: "var(--surface)",
        }}
      >
        <button
          type="button"
          aria-expanded={expanded}
          aria-controls="credential-details"
          onClick={() => setExpanded(!expanded)}
          className="flex w-full items-center justify-between gap-4 p-6 text-left md:p-8"
        >
          <div className="flex items-center gap-4">
            <div
              className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl"
              style={{
                color: "var(--accent)",
                background:
                  "color-mix(in srgb, var(--accent) 12%, transparent)",
              }}
            >
              <FolderOpen size={28} />
            </div>

            <div>
              <h3 className="text-lg font-bold">
                {text.explore}
              </h3>

              <p
                className="mt-2 text-sm"
                style={{ color: "var(--text-secondary)" }}
              >
                {text.exploreDescription}
              </p>
            </div>
          </div>

          <ChevronDown
            size={24}
            className={`shrink-0 transition-transform duration-300 ${
              expanded ? "rotate-180" : ""
            }`}
            style={{ color: "var(--accent)" }}
          />
        </button>

        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              id="credential-details"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="px-6 pb-8 md:px-8">
                <div className="grid gap-4 md:grid-cols-3">
                  {credentials.map((credential) => {
                    const Icon = credential.icon

                    return (
                      <article
                        key={credential.title}
                        className="rounded-2xl border p-6"
                        style={{
                          borderColor: "var(--border)",
                        }}
                      >
                        <Icon
                          size={27}
                          style={{ color: "var(--accent)" }}
                        />

                        <h4 className="mt-4 font-bold">
                          {credential.title}
                        </h4>

                        <p
                          className="mt-3 text-sm leading-relaxed"
                          style={{
                            color: "var(--text-secondary)",
                          }}
                        >
                          {credential.description}
                        </p>

                        <p
                          className="mt-5 text-xs font-semibold"
                          style={{ color: "var(--accent)" }}
                        >
                          {text.available}
                        </p>
                      </article>
                    )
                  })}
                </div>

                <div
                  className="mt-6 flex items-start gap-3 text-sm"
                  style={{ color: "var(--text-secondary)" }}
                >
                  <LockKeyhole size={18} className="shrink-0" />
                  <p>{text.privacy}</p>
                </div>

                <a
                  href="mailto:man90040@gmail.com?subject=Professional%20Credentials%20Request"
                  className="mt-6 inline-flex items-center gap-2 rounded-xl border px-5 py-3 text-sm font-semibold transition-opacity hover:opacity-80"
                  style={{
                    borderColor: "var(--accent)",
                    color: "var(--accent)",
                  }}
                >
                  <Mail size={17} />
                  {text.request}
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
