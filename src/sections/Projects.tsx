import { useState } from "react"
import { useTranslation } from "react-i18next"
import { motion } from "motion/react"
import {
  Briefcase,
  ExternalLink,
  ChevronDown,
  CheckCircle,
  Code2,
} from "lucide-react"

import { projects } from "../data/projects"
import { personalProjects } from "../data/personalProjects"
import type { Language } from "../data/projects"

const labels = {
  en: {
    heading: "Featured Projects",
    subtitle: "Real-world engineering and independent development",
    all: "All Projects",
    professional: "Professional",
    personal: "Personal",
    details: "View contributions",
    hide: "Hide contributions",
    website: "Client website",
    stack: "Technology stack",
    empty: "More personal projects coming soon.",
  },
  fr: {
    heading: "Projets sélectionnés",
    subtitle: "Expérience professionnelle et projets personnels",
    all: "Tous les projets",
    professional: "Professionnels",
    personal: "Personnels",
    details: "Voir les contributions",
    hide: "Masquer les contributions",
    website: "Site du client",
    stack: "Technologies utilisées",
    empty: "D'autres projets personnels seront bientôt ajoutés.",
  },
  de: {
    heading: "Ausgewählte Projekte",
    subtitle: "Berufliche Erfahrung und eigene Entwicklungsprojekte",
    all: "Alle Projekte",
    professional: "Beruflich",
    personal: "Persönlich",
    details: "Beiträge anzeigen",
    hide: "Beiträge ausblenden",
    website: "Kundenwebsite",
    stack: "Technologien",
    empty: "Weitere persönliche Projekte folgen.",
  },
}

type Filter = "all" | "professional" | "personal"

export default function Projects() {
  const { i18n } = useTranslation()

  const language = (
    ["en", "fr", "de"].includes(i18n.language)
      ? i18n.language
      : "en"
  ) as Language

  const text = labels[language]

  const [filter, setFilter] = useState<Filter>("all")
  const [expanded, setExpanded] = useState<string[]>([])

 const filteredProjects = [
  ...projects,
  ...personalProjects,
].filter(
  (project) => filter === "all" || project.type === filter
)

  function toggleProject(id: string) {
    setExpanded((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    )
  }

  return (
    <section
      id="projects"
      className="mx-auto max-w-7xl px-6 py-24"
    >
      <div className="mb-12">
        <p
          className="mb-3 text-sm font-bold uppercase tracking-widest"
          style={{ color: "var(--accent)" }}
        >
          Portfolio
        </p>

        <h2 className="text-4xl font-bold md:text-5xl">
          {text.heading}
        </h2>

        <p
          className="mt-4 text-lg"
          style={{ color: "var(--text-secondary)" }}
        >
          {text.subtitle}
        </p>
      </div>

      <div className="mb-10 flex flex-wrap gap-3">
        {(["all", "professional", "personal"] as Filter[]).map(
          (item) => (
            <button
              key={item}
              onClick={() => setFilter(item)}
              aria-pressed={filter === item}
              className="rounded-xl border px-5 py-3 text-sm font-semibold transition-all"
              style={{
                background:
                  filter === item
                    ? "var(--accent)"
                    : "var(--surface)",
                color:
                  filter === item
                    ? "var(--background)"
                    : "var(--text-primary)",
                borderColor: "var(--border)",
              }}
            >
              {text[item]}
            </button>
          )
        )}
      </div>

      <div className="grid items-stretch gap-6 lg:grid-cols-2">
        {filteredProjects.map((project) => {
          const isExpanded = expanded.includes(project.id)

          return (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="flex h-full flex-col rounded-3xl border p-7 transition-shadow duration-300 hover:shadow-lg"
              style={{
                background: "var(--surface)",
                borderColor: "var(--border)",
              }}
            >
              <div className="mb-6 flex items-center justify-between gap-3">
                <div
                  className="rounded-xl border p-4"
                  style={{
                    color: "var(--accent)",
                    borderColor: "var(--border)",
                  }}
                >
                  {project.type === "professional" ? (
                    <Briefcase size={26} />
                  ) : (
                    <Code2 size={26} />
                  )}
                </div>

                <span
                  className="rounded-full border px-3 py-1 text-xs font-medium"
                  style={{
                    color: "var(--accent)",
                    borderColor: "var(--border)",
                  }}
                >
                  {text[project.type]}
                </span>
              </div>

              <h3 className="text-2xl font-bold">
                {project.name}
              </h3>

              <p
                className="mt-2 text-sm font-medium"
                style={{ color: "var(--accent)" }}
              >
                {project.category[language]}
              </p>

              <p
                className="mt-5 min-h-[80px] leading-relaxed"
                style={{ color: "var(--text-secondary)" }}
              >
                {project.description[language]}
              </p>

              <h4 className="mb-3 mt-7 text-sm font-semibold">
                {text.stack}
              </h4>

              <div className="flex flex-wrap gap-2">
  {project.technologies.map((technology) => (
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

<div className="mt-auto pt-7" />

<button
  onClick={() => toggleProject(project.id)}
  aria-expanded={isExpanded}
  className="flex w-full items-center justify-between rounded-xl border px-4 py-3 text-sm font-semibold"
  style={{
    borderColor: "var(--border)",
    color: "var(--accent)",
  }}
>
  {isExpanded ? text.hide : text.details}

  <ChevronDown
    size={18}
    className={`transition-transform ${
      isExpanded ? "rotate-180" : ""
    }`}
  />
</button>

              {isExpanded && (
                <div className="mt-5 space-y-3">
                  {project.highlights[language].map((highlight) => (
                    <div
                      key={highlight}
                      className="flex items-start gap-3"
                    >
                      <CheckCircle
                        size={17}
                        className="mt-1 shrink-0"
                        style={{ color: "var(--accent)" }}
                      />

                      <p
                        className="text-sm leading-relaxed"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        {highlight}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              <div className="mt-6 flex min-h-[24px] items-center">
  {project.website ? (
    <a
      href={project.website}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 text-sm font-semibold"
      style={{ color: "var(--accent)" }}
    >
      {project.type === "personal"
        ? "GitHub"
        : text.website}

      <ExternalLink size={15} />
    </a>
  ) : (
    <span
      className="text-sm"
      style={{ color: "var(--text-secondary)" }}
    >
      {project.type === "professional"
        ? {
            en: "Commercial project",
            fr: "Projet professionnel",
            de: "Berufliches Projekt",
          }[language]
        : null}
    </span>
  )}
</div>
            </motion.article>
          )
        })}
      </div>

      {filteredProjects.length === 0 && (
        <p
          className="py-12 text-center"
          style={{ color: "var(--text-secondary)" }}
        >
          {text.empty}
        </p>
      )}
    </section>
  )
}