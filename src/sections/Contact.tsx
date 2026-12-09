import { FaGithub, FaLinkedin } from "react-icons/fa"

import { useTranslation } from "react-i18next"
import { motion } from "motion/react"
import { Mail, Phone, MapPin, ArrowUpRight, BriefcaseBusiness } from "lucide-react"
import CVDownload from "../components/CVDownload"

const translations = {
  en: {
    heading: "Let's Connect",
    subtitle: "Open to new opportunities, collaborations and meaningful engineering challenges.",
    email: "Email",
    phone: "Phone",
    location: "Location",
    city: "Berlin, Germany",
    availability: "Available for work",
    relocation: "Open to relocation across Germany",
    cta: "Have an opportunity in mind?",
    description: "I would love to discuss how my experience can contribute to your team.",
    button: "Send me an email",
  },
  de: {
    heading: "Kontakt",
    subtitle: "Offen für neue berufliche Möglichkeiten, Zusammenarbeit und spannende technische Herausforderungen.",
    email: "E-Mail",
    phone: "Telefon",
    location: "Standort",
    city: "Berlin, Deutschland",
    availability: "Ab sofort verfügbar",
    relocation: "Umzugsbereit innerhalb Deutschlands",
    cta: "Haben Sie eine passende Stelle?",
    description: "Gerne bespreche ich, wie ich meine Erfahrung in Ihr Team einbringen kann.",
    button: "E-Mail senden",
  },
  fr: {
    heading: "Contact",
    subtitle: "Ouvert à de nouvelles opportunités, collaborations et défis techniques.",
    email: "E-mail",
    phone: "Téléphone",
    location: "Localisation",
    city: "Berlin, Allemagne",
    availability: "Disponible immédiatement",
    relocation: "Mobile dans toute l'Allemagne",
    cta: "Vous avez une opportunité ?",
    description: "Je serais ravi de discuter de la manière dont mon expérience pourrait contribuer à votre équipe.",
    button: "Envoyer un e-mail",
  },
}

export default function Contact() {
  const { i18n } = useTranslation()

  const language = i18n.language.split("-")[0] as keyof typeof translations
  const t = translations[language] || translations.en

  const contacts = [
    {
      icon: Mail,
      label: t.email,
      value: "man90040@gmail.com",
      href: "mailto:man90040@gmail.com",
    },
    {
      icon: Phone,
      label: t.phone,
      value: "+49 178 3584869",
      href: "tel:+491783584869",
    },
    {
      icon: FaLinkedin,
      label: "LinkedIn",
      value: "Mansingh Suryavanshi",
      href: "https://www.linkedin.com/in/ermansingh/",
    },
    {
      icon: FaGithub,
      label: "GitHub",
      value: "man90040",
      href: "https://github.com/man90040",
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
        <h2
          className="mb-4 text-4xl font-bold md:text-5xl"
          style={{ color: "var(--text-primary)" }}
        >
          {t.heading}
        </h2>

        <p
          className="max-w-2xl text-lg"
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
              target={contact.href.startsWith("https") ? "_blank" : undefined}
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
                  style={{ color: "var(--text-secondary)" }}
                />
              </div>

              <p
                className="mb-1 text-sm"
                style={{ color: "var(--text-secondary)" }}
              >
                {contact.label}
              </p>

              <p
                className="break-words font-semibold"
                style={{ color: "var(--text-primary)" }}
              >
                {contact.value}
              </p>
            </motion.a>
          ))}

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
                style={{ color: "var(--accent)" }}
              />

              <div>
                <p
                  className="font-semibold"
                  style={{ color: "var(--text-primary)" }}
                >
                  {t.city}
                </p>

                <p
                  className="text-sm"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {t.relocation}
                </p>
              </div>
            </div>
          </div>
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
          <div
            className="mb-6 flex items-center gap-2 text-sm font-medium"
            style={{ color: "var(--accent)" }}
          >
            <span className="h-2.5 w-2.5 rounded-full bg-green-500" />
            <BriefcaseBusiness size={17} />
            {t.availability}
          </div>

          <h3
            className="mb-4 text-3xl font-bold"
            style={{ color: "var(--text-primary)" }}
          >
            {t.cta}
          </h3>

          <p
            className="mb-8 leading-relaxed"
            style={{ color: "var(--text-secondary)" }}
          >
            {t.description}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="mailto:man90040@gmail.com"
              className="inline-flex items-center gap-2 rounded-xl px-5 py-3 font-semibold"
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
