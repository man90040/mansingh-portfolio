import { motion } from "motion/react"
import { useTranslation } from "react-i18next"
import {
  GraduationCap,
  ShieldCheck,
  CalendarDays,
  MapPin,
  Languages,
  CheckCircle,
  ExternalLink,
} from "lucide-react"

const translations = {
  en: {
    label: "ACADEMIC BACKGROUND",
    title: "Education & Languages",
    subtitle:
      "My academic qualifications, international recognition and language proficiency.",
    degree: "Bachelor of Technology (B.Tech.)",
    field: "Computer Science & Engineering",
    location: "Dehradun, India",
    division: "First Division",
    recognition: "Academic Recognition in Germany",
    status: "Anabin university status: H+",
    recognitionDescription:
      "Bachelor's degree comparability subject to the applicable Anabin conditions.",
    anabin: "Explore Anabin",
    languages: "Language Proficiency",
    english: "English",
    german: "German",
    hindi: "Hindi",
    proficient: "Proficient",
    elementary: "Elementary",
    native: "Native",
  },

  fr: {
    label: "PARCOURS ACADÉMIQUE",
    title: "Formation et langues",
    subtitle:
      "Mes qualifications académiques, leur reconnaissance internationale et mes compétences linguistiques.",
    degree: "Bachelor of Technology (B.Tech.)",
    field: "Informatique et ingénierie",
    location: "Dehradun, Inde",
    division: "Première division",
    recognition: "Reconnaissance académique en Allemagne",
    status: "Statut Anabin de l'université : H+",
    recognitionDescription:
      "Comparabilité du diplôme de bachelor selon les conditions applicables d'Anabin.",
    anabin: "Consulter Anabin",
    languages: "Compétences linguistiques",
    english: "Anglais",
    german: "Allemand",
    hindi: "Hindi",
    proficient: "Maîtrise",
    elementary: "Élémentaire",
    native: "Langue maternelle",
  },

  de: {
    label: "AKADEMISCHER WERDEGANG",
    title: "Ausbildung & Sprachen",
    subtitle:
      "Meine akademischen Qualifikationen, internationale Anerkennung und Sprachkenntnisse.",
    degree: "Bachelor of Technology (B.Tech.)",
    field: "Informatik und Ingenieurwesen",
    location: "Dehradun, Indien",
    division: "First Division (indisches Notensystem)",
    recognition: "Akademische Anerkennung in Deutschland",
    status: "Anabin-Hochschulstatus: H+",
    recognitionDescription:
      "Vergleichbarkeit des Bachelorabschlusses gemäß den geltenden Anabin-Bedingungen.",
    anabin: "Anabin ansehen",
    languages: "Sprachkenntnisse",
    english: "Englisch",
    german: "Deutsch",
    hindi: "Hindi",
    proficient: "Kompetente Sprachverwendung",
    elementary: "Elementare Sprachverwendung",
    native: "Muttersprache",
  },
}

export default function Education() {
  const { i18n } = useTranslation()

  const currentLanguage = i18n.language.split("-")[0]

  const language =
    currentLanguage === "fr" || currentLanguage === "de"
      ? currentLanguage
      : "en"

  const text = translations[language]

  const languages = [
    {
      flag: "🇬🇧",
      name: text.english,
      level: "C2",
      description: text.proficient,
    },
    {
      flag: "🇩🇪",
      name: text.german,
      level: "A2",
      description: text.elementary,
    },
    {
      flag: "🇮🇳",
      name: text.hindi,
      level: text.native,
      description: text.native,
    },
  ]

  return (
    <section
      id="education"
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

      <div className="grid items-stretch gap-8 lg:grid-cols-2">
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="rounded-3xl border p-7 md:p-8"
          style={{
            borderColor: "var(--border)",
            background: "var(--surface)",
          }}
        >
          <div
            className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl"
            style={{
              color: "var(--accent)",
              background:
                "color-mix(in srgb, var(--accent) 12%, transparent)",
            }}
          >
            <GraduationCap size={30} />
          </div>

          <p
            className="flex items-center gap-2 text-sm font-semibold"
            style={{ color: "var(--accent)" }}
          >
            <CalendarDays size={16} />
            2013 – 2017
          </p>

          <h3 className="mt-4 text-2xl font-bold">
            {text.degree}
          </h3>

          <p className="mt-2 font-semibold">
            {text.field}
          </p>

          <p
            className="mt-3"
            style={{ color: "var(--text-secondary)" }}
          >
            Uttarakhand Technical University
          </p>

          <p
            className="mt-3 flex items-center gap-2 text-sm"
            style={{ color: "var(--text-secondary)" }}
          >
            <MapPin size={16} />
            {text.location}
          </p>

          <p
            className="mt-5 flex items-center gap-2 text-sm font-semibold"
            style={{ color: "var(--accent)" }}
          >
            <CheckCircle size={17} />
            {text.division}
          </p>

          <div
            className="mt-8 border-t pt-6"
            style={{ borderColor: "var(--border)" }}
          >
            <div className="flex items-start gap-3">
              <ShieldCheck
                size={25}
                className="shrink-0"
                style={{ color: "var(--accent)" }}
              />

              <div>
                <h4 className="font-bold">
                  {text.recognition}
                </h4>

                <p
                  className="mt-2 text-sm font-semibold"
                  style={{ color: "var(--accent)" }}
                >
                  {text.status}
                </p>

                <p
                  className="mt-3 text-sm leading-relaxed"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {text.recognitionDescription}
                </p>

                <a
                  href="https://anabin.kmk.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold hover:underline"
                  style={{ color: "var(--accent)" }}
                >
                  {text.anabin}
                  <ExternalLink size={14} />
                </a>
              </div>
            </div>
          </div>
        </motion.article>

        <motion.article
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="rounded-3xl border p-7 md:p-8"
          style={{
            borderColor: "var(--border)",
            background: "var(--surface)",
          }}
        >
          <div
            className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl"
            style={{
              color: "var(--accent)",
              background:
                "color-mix(in srgb, var(--accent) 12%, transparent)",
            }}
          >
            <Languages size={28} />
          </div>

          <h3 className="mb-8 text-2xl font-bold">
            {text.languages}
          </h3>

          <div className="space-y-5">
            {languages.map((item) => (
              <div
                key={item.name}
                className="flex items-center justify-between gap-4 rounded-2xl border p-5"
                style={{ borderColor: "var(--border)" }}
              >
                <div className="flex items-center gap-4">
                  <span className="text-3xl" aria-hidden="true">
                    {item.flag}
                  </span>

                  <div>
                    <h4 className="font-bold">
                      {item.name}
                    </h4>

                    <p
                      className="mt-1 text-xs"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {item.description}
                    </p>
                  </div>
                </div>

                <span
                  className="text-sm font-bold"
                  style={{ color: "var(--accent)" }}
                >
                  {item.level}
                </span>
              </div>
            ))}
          </div>
        </motion.article>
      </div>
    </section>
  )
}
