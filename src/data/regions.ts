import { profile } from "./profile"

export type Region = "india" | "germany" | "global"

export const regions = {
  india: {
    language: "en",
    showLanguageSwitcher: false,
    availableLanguages: ["en"],

  headline: "Immediate Joiner",
location: "Preferred location: Pune, India",
availability: "Available immediately",
relocation: "Open to relocation & remote work",

    phone: profile.contact.india.phone,
    displayPhone: profile.contact.india.displayPhone,

    cv: profile.cv.india,
  },

  germany: {
    language: "en",
    showLanguageSwitcher: true,
    availableLanguages: ["en", "de"],

    headline: "Open to opportunities in Germany",
    location: "Berlin, Germany",
    availability: "Available for interviews",
    relocation: "Open to relocation across Germany",

    phone: profile.contact.germany.phone,
    displayPhone: profile.contact.germany.displayPhone,

    cv: profile.cv.en,
  },

  global: {
    language: "en",
    showLanguageSwitcher: false,
    availableLanguages: ["en"],

    headline: "Open to international opportunities",
    location: "Open to worldwide opportunities",
    availability: "Available for online interviews",
    relocation: "Open to remote work and international relocation",

    phone: profile.contact.germany.phone,
    displayPhone: profile.contact.germany.displayPhone,

    cv: profile.cv.international,
  },
}

export function isRegion(value: unknown): value is Region {
  return (
    value === "india" ||
    value === "germany" ||
    value === "global"
  )
}