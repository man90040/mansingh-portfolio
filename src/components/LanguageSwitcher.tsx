import { useEffect } from "react"
import { useTranslation } from "react-i18next"
import { useRegion } from "../context/RegionContext"

const languages = [
  { code: "en", label: "EN", name: "English" },
  { code: "de", label: "DE", name: "Deutsch" },
]

export default function LanguageSwitcher() {
  const { i18n } = useTranslation()
  const { config, loading } = useRegion()

  const availableLanguages = languages.filter(
    (language) =>
      config.availableLanguages.includes(language.code)
  )

  useEffect(() => {
    if (loading) return

    if (!config.availableLanguages.includes(i18n.language)) {
      void i18n.changeLanguage("en")
    }
  }, [config, i18n, loading, i18n.language])

  if (loading || !config.showLanguageSwitcher) {
    return null
  }

  return (
    <div
      className="flex items-center gap-1 rounded-xl border p-1"
      style={{ borderColor: "var(--border)" }}
    >
      {availableLanguages.map((language) => {
        const active = i18n.language === language.code

        return (
          <button
            key={language.code}
            onClick={() => i18n.changeLanguage(language.code)}
            title={language.name}
            aria-label={language.name}
            aria-pressed={active}
            className="rounded-lg px-3 py-2 text-xs font-semibold transition-all"
            style={{
              background: active
                ? "var(--accent)"
                : "transparent",
              color: active
                ? "var(--background)"
                : "var(--text-secondary)",
            }}
          >
            {language.label}
          </button>
        )
      })}
    </div>
  )
}