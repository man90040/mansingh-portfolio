import { motion } from "motion/react"
import { useTranslation } from "react-i18next"
import { BriefcaseBusiness, CalendarDays, MapPin } from "lucide-react"
import { experience } from "../data/experience"

const translations = {
  en: {
    label: "CAREER JOURNEY",
    title: "Professional Experience",
    subtitle:
      "My professional journey across mobile engineering, automotive technology and enterprise software.",
    client: "Client",
  },
  fr: {
    label: "PARCOURS PROFESSIONNEL",
    title: "Expérience professionnelle",
    subtitle:
      "Mon parcours dans l'ingénierie mobile, les technologies automobiles et les logiciels d'entreprise.",
    client: "Client",
  },
  de: {
    label: "BERUFLICHER WERDEGANG",
    title: "Berufserfahrung",
    subtitle:
      "Mein beruflicher Werdegang in der mobilen Softwareentwicklung, Automotive-Technologie und Unternehmenssoftware.",
    client: "Kunde",
  },
}

export default function Experience() {
  const { i18n } = useTranslation()

  const currentLanguage = i18n.language.split("-")[0]

  const language =
    currentLanguage === "fr" || currentLanguage === "de"
      ? currentLanguage
      : "en"

  const text = translations[language]

  return (
    <section
      id="experience"
      className="mx-auto max-w-7xl scroll-mt-24 px-6 py-24"
    >
      <div className="mb-14">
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

      <div
        className="relative ml-3 border-l pl-8 md:ml-6 md:pl-12"
        style={{ borderColor: "var(--border)" }}
      >
        {experience.map((job, index) => (
          <motion.article
            key={job.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.4,
              delay: Math.min(index * 0.08, 0.24),
            }}
            className="relative mb-8 rounded-3xl border p-6 md:p-8"
            style={{
              borderColor: "var(--border)",
              background: "var(--card, transparent)",
            }}
          >
            <div
              className="absolute -left-[45px] top-8 flex h-6 w-6 items-center justify-center rounded-full md:-left-[61px]"
              style={{
                background: "var(--accent)",
                color: "var(--background)",
              }}
            >
              <BriefcaseBusiness size={13} />
            </div>

            <div className="mb-4 flex flex-wrap items-center gap-4 text-sm">
              <span
                className="flex items-center gap-2 font-semibold"
                style={{ color: "var(--accent)" }}
              >
                <CalendarDays size={16} />
                {job.period}
              </span>

              <span
                className="flex items-center gap-2"
                style={{ color: "var(--text-secondary)" }}
              >
                <MapPin size={16} />
                {job.location}
              </span>
            </div>

            <h3 className="text-xl font-bold md:text-2xl">
              {job.role[language]}
            </h3>

            <p
              className="mt-2 font-semibold"
              style={{ color: "var(--accent)" }}
            >
              {job.company}
            </p>

            {job.client && (
              <p
                className="mt-2 text-sm"
                style={{ color: "var(--text-secondary)" }}
              >
                {text.client}: {job.client}
              </p>
            )}

            <p
              className="mt-5 leading-relaxed"
              style={{ color: "var(--text-secondary)" }}
            >
              {job.description[language]}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {job.technologies.map((technology) => (
                <span
                  key={technology}
                  className="rounded-lg border px-3 py-1.5 text-xs"
                  style={{
                    borderColor: "var(--border)",
                    color: "var(--text-secondary)",
                  }}
                >
                  {technology}
                </span>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
