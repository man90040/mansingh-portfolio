import { FaGithub, FaLinkedin } from "react-icons/fa"

import { Mail, ArrowUp } from "lucide-react"
import { useTranslation } from "react-i18next"

const translations = {
  en: {
    role: "Software Engineer & Android Developer",
    rights: "All rights reserved.",
    built: "Built with React, TypeScript & Tailwind CSS",
    top: "Back to top",
  },
  de: {
    role: "Softwareentwickler & Android-Entwickler",
    rights: "Alle Rechte vorbehalten.",
    built: "Entwickelt mit React, TypeScript & Tailwind CSS",
    top: "Nach oben",
  },
  fr: {
    role: "Ingénieur logiciel & Développeur Android",
    rights: "Tous droits réservés.",
    built: "Développé avec React, TypeScript & Tailwind CSS",
    top: "Retour en haut",
  },
}

export default function Footer() {
  const { i18n } = useTranslation()

  const language = i18n.language.split("-")[0] as keyof typeof translations
  const t = translations[language] || translations.en

  return (
    <footer
      className="border-t"
      style={{ borderColor: "var(--border)" }}
    >
      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h3
              className="text-xl font-bold"
              style={{ color: "var(--text-primary)" }}
            >
              Mansingh Suryavanshi
            </h3>

            <p
              className="mt-1 text-sm"
              style={{ color: "var(--text-secondary)" }}
            >
              {t.role}
            </p>
          </div>

          <div
            className="flex items-center gap-5"
            style={{ color: "var(--text-secondary)" }}
          >
            <a
              href="https://github.com/man90040"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <FaGithub size={22} />
            </a>

            <a
              href="https://www.linkedin.com/in/ermansingh/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedin size={22} />
            </a>

            <a
              href="mailto:man90040@gmail.com"
              aria-label="Email"
            >
              <Mail size={22} />
            </a>

            <button
              onClick={() =>
                window.scrollTo({ top: 0, behavior: "smooth" })
              }
              className="rounded-xl border p-2"
              style={{ borderColor: "var(--border)" }}
              aria-label={t.top}
              title={t.top}
            >
              <ArrowUp size={20} />
            </button>
          </div>
        </div>

        <div
          className="mt-8 flex flex-col justify-between gap-3 border-t pt-6 text-sm md:flex-row"
          style={{
            borderColor: "var(--border)",
            color: "var(--text-secondary)",
          }}
        >
          <p>
            © {new Date().getFullYear()} Mansingh Suryavanshi.
            {" "}{t.rights}
          </p>

          <p>{t.built}</p>
        </div>
      </div>
    </footer>
  )
}
