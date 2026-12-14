import { motion } from "motion/react"
import { useTranslation } from "react-i18next"
import {
  ArrowRight,
  MapPin,
  GitBranch,
  Code2,
  Smartphone,
  CarFront,
} from "lucide-react"

import { profile } from "../data/profile"
import { useRegion } from "../context/RegionContext"
import CVDownload from "../components/CVDownload"

export default function Hero() {
  const { t, i18n } = useTranslation()
  const { region, config, loading } = useRegion()

  const isGerman =
    region === "germany" &&
    i18n.language.split("-")[0] === "de"

  const status =
    region === "india"
      ? config.headline
      : region === "germany"
        ? isGerman
          ? "Offen für neue Herausforderungen"
          : "Open to Work"
        : "Open to Global Opportunities"

  const location =
    region === "germany" && isGerman
      ? "Berlin, Deutschland"
      : config.location

  const relocation =
    region === "germany" && isGerman
      ? "Deutschlandweit umzugsbereit"
      : config.relocation

  return (
    <section
      id="home"
      className="mx-auto max-w-7xl px-6 py-20 md:py-28"
    >
      <div className="grid items-center gap-14 lg:grid-cols-2">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {!loading && (
            <div
              className="mb-7 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium"
              style={{
                color: "var(--accent)",
                borderColor: "var(--border)",
              }}
            >
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
              {status}
            </div>
          )}

          <p
            className="mb-3 text-xl"
            style={{ color: "var(--text-secondary)" }}
          >
            {t("hero.greeting")}
          </p>

          <h1 className="text-5xl font-extrabold leading-tight tracking-tight md:text-7xl">
            Mansingh
            <br />
            <span style={{ color: "var(--accent)" }}>
              Suryavanshi.
            </span>
          </h1>

          <h2 className="mt-6 text-xl font-semibold md:text-2xl">
            {t("hero.role")}
          </h2>

          <p
            className="mt-5 max-w-xl text-base leading-relaxed md:text-lg"
            style={{
              color: "var(--text-secondary)",
            }}
          >
            {t("hero.description")}
          </p>

          {!loading && (
            <div
              className="mt-6 flex items-start gap-2 text-sm"
              style={{
                color: "var(--text-secondary)",
              }}
            >
              <MapPin
                size={17}
                className="mt-0.5 shrink-0"
              />

              <span>
                {location} · {relocation}
              </span>
            </div>
          )}

          <div className="mt-9 flex flex-wrap gap-3">
            <CVDownload />

            <a
              href="#projects"
              className="flex items-center gap-2 rounded-xl px-6 py-4 text-sm font-bold"
              style={{
                border: "1px solid var(--border)",
                color: "var(--text-primary)",
              }}
            >
              {t("hero.projects")}
              <ArrowRight size={17} />
            </a>

            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-xl border px-6 py-4 text-sm font-semibold"
              style={{
                borderColor: "var(--border)",
              }}
            >
              <GitBranch size={19} />
              GitHub
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="rounded-3xl border p-7 md:p-10"
          style={{
            background: "var(--surface)",
            borderColor: "var(--border)",
          }}
        >
          <div
            className="mb-8 h-40 w-40 overflow-hidden rounded-3xl border-2 shadow-lg"
            style={{
              borderColor: "var(--accent)",
            }}
          >
            <img
              src={`${import.meta.env.BASE_URL}images/profile.jpg`}
              alt="Mansingh Suryavanshi"
              className="h-full w-full object-cover object-top"
            />
          </div>

          <div className="space-y-5">
            {[
              {
                icon: Code2,
                value: profile.experience,
                label: t("hero.years"),
              },
              {
                icon: Smartphone,
                value: "3,400",
                label: t("hero.users"),
              },
              {
                icon: CarFront,
                value: "AAOS",
                label: t("hero.automotive"),
              },
            ].map(({ icon: Icon, value, label }) => (
              <div
                key={value}
                className="flex items-center gap-5 rounded-2xl border p-5"
                style={{
                  borderColor: "var(--border)",
                }}
              >
                <Icon
                  size={28}
                  style={{
                    color: "var(--accent)",
                  }}
                />

                <div>
                  <p
                    className="text-3xl font-bold"
                    style={{
                      color: "var(--accent)",
                    }}
                  >
                    {value}
                  </p>

                  <p
                    className="mt-1 text-sm"
                    style={{
                      color: "var(--text-secondary)",
                    }}
                  >
                    {label}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  )
}