import { FaGithub, FaLinkedin } from "react-icons/fa"
import { useTranslation } from "react-i18next"
import { motion } from "motion/react"
import {
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
  BriefcaseBusiness,
} from "lucide-react"

import CVDownload from "../components/CVDownload"
import { useRegion } from "../context/RegionContext"
import { profile } from "../data/profile"

const translations = {
  en: {
    label: "PROFESSIONAL INQUIRIES",
    heading: "Professional Contact",
    subtitle:
      "Available for software engineering opportunities in Android, automotive and enterprise application development.",
    email: "Email",
    phone: "Phone",
    location: "Location",
    cta: "Recruitment & Professional Inquiries",
    description:
      "For relevant engineering positions, technical interviews or professional inquiries, please contact me directly or download my CV.",
    button: "Contact via Email",
  },

  de: {
    label: "BERUFLICHE ANFRAGEN",
    heading: "Kontakt",
    subtitle:
      "Offen für berufliche Möglichkeiten in der Android- und Automotive-Softwareentwicklung sowie in der Entwicklung von Unternehmensanwendungen.",
    email: "E-Mail",
    phone: "Telefon",
    location: "Standort",
    cta: "Bewerbung & berufliche Anfragen",
    description:
      "Für passende Entwicklerpositionen, technische Vorstellungsgespräche oder berufliche Anfragen können Sie mich direkt kontaktieren oder meinen Lebenslauf herunterladen.",
    button: "Per E-Mail kontaktieren",
  },

  fr: {
    label: "DEMANDES PROFESSIONNELLES",
    heading: "Contact professionnel",
    subtitle:
      "Disponible pour des opportunités en ingénierie logicielle Android, automobile et développement d'applications d'entreprise.",
    email: "E-mail",
    phone: "Téléphone",
    location: "Localisation",
    cta: "Recrutement et demandes professionnelles",
    description:
      "Pour des postes d'ingénieur logiciel, des entretiens techniques ou des demandes professionnelles, vous pouvez me contacter directement ou télécharger mon CV.",
    button: "Contacter par e-mail",
  },
}

export default function Contact() {
  const { i18n } = useTranslation()
  const { region, config, loading } = useRegion()

  const isGerman =
    region === "germany" &&
    i18n.language.split("-")[0] === "de"

  const language = isGerman ? "de" : "en"
  const t = translations[language]

  const location = isGerman
    ? "Berlin, Deutschland"
    : config.location

  const relocation = isGerman
    ? "Deutschlandweit umzugsbereit"
    : config.relocation

  const availability =
    region === "india"
      ? config.headline
      : isGerman
        ? "Für Vorstellungsgespräche verfügbar"
        : config.availability

  const contacts = [
    {
      icon: Mail,
      label: t.email,
      value: profile.email,
      href: `mailto:${profile.email}`,
    },

    ...(!loading
      ? [
          {
            icon: Phone,
            label: t.phone,
            value: config.displayPhone,
            href: `tel:${config.phone}`,
          },
        ]
      : []),

    {
      icon: FaLinkedin,
      label: "LinkedIn",
      value: profile.name,
      href: profile.linkedin,
    },

    {
      icon: FaGithub,
      label: "GitHub",
      value: "man90040",
      href: profile.github,
    },
  ]

  return (
    <section
      id="contact"
      className="mx-auto max-w-7xl scroll-mt-24 px-6 py-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-12"
      >
        <p
          className="mb-3 text-sm font-semibold tracking-widest"
          style={{ color: "var(--accent)" }}
        >
          {t.label}
        </p>

        <h2
          className="mb-4 text-4xl font-bold md:text-5xl"
          style={{ color: "var(--text-primary)" }}
        >
          {t.heading}
        </h2>

        <p
          className="max-w-3xl leading-relaxed"
          style={{ color: "var(--text-secondary)" }}
        >
          {t.subtitle}
        </p>
      </motion.div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="grid gap-4 sm:grid-cols-2">

          {contacts.map((contact) => (
            <motion.a
              key={contact.label}
              href={contact.href}
              target={
                contact.href.startsWith("https")
                  ? "_blank"
                  : undefined
              }
              rel="noopener noreferrer"
              whileHover={{ y: -4 }}
              className="group min-w-0 rounded-2xl border p-5 transition-shadow hover:shadow-lg"
              style={{
                background: "var(--surface)",
                borderColor: "var(--border)",
              }}
            >
              <div className="mb-5 flex items-center justify-between">
                <contact.icon
                  size={25}
                  style={{ color: "var(--accent)" }}
                />

                <ArrowUpRight
                  size={18}
                  className="opacity-50 transition-opacity group-hover:opacity-100"
                  style={{
                    color: "var(--text-secondary)",
                  }}
                />
              </div>

              <p
                className="mb-1 text-sm"
                style={{
                  color: "var(--text-secondary)",
                }}
              >
                {contact.label}
              </p>

              <p
                className="break-words font-semibold"
                style={{
                  color: "var(--text-primary)",
                }}
              >
                {contact.value}
              </p>
            </motion.a>
          ))}

          {!loading && (
            <div
              className="rounded-2xl border p-5 sm:col-span-2"
              style={{
                background: "var(--surface)",
                borderColor: "var(--border)",
              }}
            >
              <div className="flex items-center gap-3">
                <MapPin
                  size={22}
                  className="shrink-0"
                  style={{ color: "var(--accent)" }}
                />

                <div>
                  <p
                    className="font-semibold"
                    style={{
                      color: "var(--text-primary)",
                    }}
                  >
                    {location}
                  </p>

                  <p
                    className="text-sm"
                    style={{
                      color: "var(--text-secondary)",
                    }}
                  >
                    {relocation}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col justify-center rounded-3xl border p-8 md:p-10"
          style={{
            background: "var(--surface)",
            borderColor: "var(--border)",
          }}
        >
          {!loading && (
            <div
              className="mb-6 flex items-center gap-2 text-sm font-medium"
              style={{ color: "var(--accent)" }}
            >
              <span className="h-2.5 w-2.5 rounded-full bg-green-500" />

              <BriefcaseBusiness size={17} />

              {availability}
            </div>
          )}

          <h3
            className="mb-4 text-3xl font-bold"
            style={{
              color: "var(--text-primary)",
            }}
          >
            {t.cta}
          </h3>

          <p
            className="mb-8 leading-relaxed"
            style={{
              color: "var(--text-secondary)",
            }}
          >
            {t.description}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-xl px-5 py-3 font-semibold transition-opacity hover:opacity-80"
              style={{
                background: "var(--accent)",
                color: "var(--background)",
              }}
            >
              <Mail size={18} />
              {t.button}
            </a>

            <CVDownload />
          </div>
        </motion.div>
      </div>
    </section>
  )
}