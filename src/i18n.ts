import i18n from "i18next"
import { initReactI18next } from "react-i18next"

import en from "./locales/en.json"
import fr from "./locales/fr.json"
import de from "./locales/de.json"

const savedLanguage = localStorage.getItem("portfolio-language")

const initialLanguage =
  savedLanguage && ["en", "fr", "de"].includes(savedLanguage)
    ? savedLanguage
    : "en"

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    fr: { translation: fr },
    de: { translation: de },
  },

  lng: initialLanguage,
  fallbackLng: "en",

  interpolation: {
    escapeValue: false,
  },
})

document.documentElement.lang = initialLanguage

i18n.on("languageChanged", (language) => {
  localStorage.setItem("portfolio-language", language)
  document.documentElement.lang = language
})

export default i18n