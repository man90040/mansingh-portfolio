import i18n from "i18next"
import { initReactI18next } from "react-i18next"

import en from "./locales/en.json"
import fr from "./locales/fr.json"
import de from "./locales/de.json"

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    fr: { translation: fr },
    de: { translation: de },
  },

  lng: "en",
  fallbackLng: "en",

  supportedLngs: ["en", "de"],

  interpolation: {
    escapeValue: false,
  },
})

document.documentElement.lang = "en"

i18n.on("languageChanged", (language) => {
  document.documentElement.lang = language
})

export default i18n