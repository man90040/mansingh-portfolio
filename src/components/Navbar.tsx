import { useState } from "react"
import { useTranslation } from "react-i18next"
import { Menu, X } from "lucide-react"

import LanguageSwitcher from "./LanguageSwitcher"
import ThemeSwitcher from "./ThemeSwitcher"
import CVDownload from "./CVDownload"

const links = [
  "home",
  "about",
  "experience",
  "projects",
  "skills",
  "contact",
]

export default function Navbar() {
  const { t } = useTranslation()
  const [open, setOpen] = useState(false)

  return (
    <header
      className="sticky top-0 z-50 border-b backdrop-blur-xl"
      style={{
        background: "var(--background)",
        borderColor: "var(--border)",
      }}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-5 py-4">

        <a
          href="#home"
          className="text-2xl font-bold tracking-tight"
          style={{ color: "var(--accent)" }}
        >
          MS.
        </a>

        <nav className="hidden items-center gap-6 lg:flex">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link}`}
              className="text-sm font-medium hover:opacity-70"
              style={{ color: "var(--text-secondary)" }}
            >
              {t(`nav.${link}`)}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <ThemeSwitcher />
          <CVDownload compact />

          <button
            className="p-2 lg:hidden"
            onClick={() => setOpen(!open)}
            aria-label="Toggle navigation"
            aria-expanded={open}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          className="flex flex-col gap-5 border-t px-6 py-5 lg:hidden"
          style={{ borderColor: "var(--border)" }}
        >
          {links.map((link) => (
            <a
              key={link}
              href={`#${link}`}
              onClick={() => setOpen(false)}
            >
              {t(`nav.${link}`)}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}