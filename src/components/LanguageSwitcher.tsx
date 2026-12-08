import { useTranslation } from "react-i18next"

const languages = [
  { code: "en", label: "EN", name: "English" },
  { code: "fr", label: "FR", name: "Français" },
  { code: "de", label: "DE", name: "Deutsch" },
]

export default function LanguageSwitcher() {
  const { i18n } = useTranslation()

  return (
    <div
      className="flex items-center gap-1 rounded-xl border p-1"
      style={{ borderColor: "var(--border)" }}
    >
      {languages.map((language) => {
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