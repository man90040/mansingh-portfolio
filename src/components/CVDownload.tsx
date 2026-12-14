import { useEffect, useRef, useState } from "react"
import { useTranslation } from "react-i18next"
import {
  Download,
  ChevronDown,
  Eye,
  FileText,
} from "lucide-react"

import { useRegion } from "../context/RegionContext"
import { profile } from "../data/profile"

const translations = {
  en: {
    button: "Download CV",
    heading: "Choose your CV",
    english: "English CV",
    german: "German CV",
    view: "View CV",
    download: "Download CV",
  },
  de: {
    button: "Lebenslauf herunterladen",
    heading: "Lebenslauf auswählen",
    english: "Englischer Lebenslauf",
    german: "Deutscher Lebenslauf",
    view: "Lebenslauf ansehen",
    download: "Lebenslauf herunterladen",
  },
}

interface CVDownloadProps {
  compact?: boolean
}

export default function CVDownload({
  compact = false,
}: CVDownloadProps) {
  const { i18n } = useTranslation()
  const { region, config, loading } = useRegion()

  const [open, setOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  const language =
    region === "germany" &&
    i18n.language.split("-")[0] === "de"
      ? "de"
      : "en"

  const text = translations[language]

  const documents = [
    {
      name: text.english,
      file: profile.cv.en,
    },
    {
      name: text.german,
      file: profile.cv.de,
    },
  ]

  const buttonClass = `inline-flex items-center justify-center gap-2 rounded-xl border font-bold transition-opacity hover:opacity-80 ${
    compact
      ? "px-3 py-2 text-xs"
      : "px-6 py-4 text-sm"
  }`

  const buttonStyle = {
    background: compact
      ? "transparent"
      : "var(--accent)",
    color: compact
      ? "var(--accent)"
      : "var(--background)",
    borderColor: "var(--accent)",
  }

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false)
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false)
      }
    }

    document.addEventListener(
      "mousedown",
      handleOutsideClick
    )

    document.addEventListener(
      "keydown",
      handleEscape
    )

    return () => {
      document.removeEventListener(
        "mousedown",
        handleOutsideClick
      )

      document.removeEventListener(
        "keydown",
        handleEscape
      )
    }
  }, [])

  // Wait until the visitor's region is identified.
  if (loading) {
    return (
      <button
        type="button"
        disabled
        className={`${buttonClass} opacity-50 cursor-wait`}
        style={buttonStyle}
      >
        <Download size={compact ? 16 : 19} />
        <span>Download CV</span>
      </button>
    )
  }

  // India and international visitors:
  // Direct CV download without a dropdown.
  if (region !== "germany") {
    return (
      <a
        href={config.cv}
        download="Mansingh_Suryavanshi_CV.pdf"
        aria-label="Download CV"
        className={buttonClass}
        style={buttonStyle}
      >
        <Download size={compact ? 16 : 19} />
        <span>Download CV</span>
      </a>
    )
  }

  // German visitors:
  // English and German CV options.
  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-label={text.button}
        className={buttonClass}
        style={buttonStyle}
      >
        <Download size={compact ? 16 : 19} />

        <span>
          {compact ? "CV" : text.button}
        </span>

        <ChevronDown
          size={15}
          className={`transition-transform ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <div
          className={`absolute top-full z-[70] mt-3 w-72 max-w-[85vw] rounded-2xl border p-3 shadow-2xl ${
            compact ? "right-0" : "left-0"
          }`}
          style={{
            background: "var(--surface)",
            borderColor: "var(--border)",
          }}
        >
          <p
            className="px-3 pb-3 pt-2 text-xs font-semibold uppercase tracking-wider"
            style={{
              color: "var(--text-secondary)",
            }}
          >
            {text.heading}
          </p>

          <div className="space-y-2">
            {documents.map((document) => (
              <div
                key={document.file}
                className="flex items-center gap-3 rounded-xl border p-3"
                style={{
                  borderColor: "var(--border)",
                }}
              >
                <FileText
                  size={22}
                  style={{ color: "var(--accent)" }}
                />

                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold">
                    {document.name}
                  </p>

                  <p
                    className="mt-1 text-xs"
                    style={{
                      color: "var(--text-secondary)",
                    }}
                  >
                    PDF
                  </p>
                </div>

                <a
                  href={document.file}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={text.view}
                  aria-label={`${text.view}: ${document.name}`}
                  className="rounded-lg p-2 hover:opacity-70"
                  onClick={() => setOpen(false)}
                >
                  <Eye size={18} />
                </a>

                <a
                  href={document.file}
                  download="Mansingh_Suryavanshi_CV.pdf"
                  title={text.download}
                  aria-label={`${text.download}: ${document.name}`}
                  className="rounded-lg p-2 hover:opacity-70"
                  style={{
                    color: "var(--accent)",
                  }}
                  onClick={() => setOpen(false)}
                >
                  <Download size={18} />
                </a>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}