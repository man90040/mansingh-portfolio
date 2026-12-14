import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react"

import type { ReactNode } from "react"

import {
  regions,
  isRegion,
} from "../data/regions"

import type { Region } from "../data/regions"

type RegionContextType = {
  region: Region
  config: (typeof regions)[Region]
  loading: boolean
}

const RegionContext = createContext<RegionContextType>({
  region: "global",
  config: regions.global,
  loading: true,
})

export function RegionProvider({
  children,
}: {
  children: ReactNode
}) {
  const [region, setRegion] = useState<Region>("global")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const controller = new AbortController()

    async function detectRegion() {
      try {
        const params = new URLSearchParams(
          window.location.search
        )

        const testRegion = params.get("region")

        if (isRegion(testRegion)) {
          setRegion(testRegion)
          return
        }

        if (import.meta.env.DEV) {
          setRegion("global")
          return
        }

        const response = await fetch("/api/region", {
          signal: controller.signal,
          cache: "no-store",
        })

        if (!response.ok) {
          throw new Error("Region detection failed")
        }

        const data = await response.json()

        if (isRegion(data.region)) {
          setRegion(data.region)
        }
      } catch {
        if (!controller.signal.aborted) {
          setRegion("global")
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    detectRegion()

    return () => controller.abort()
  }, [])

  return (
    <RegionContext.Provider
      value={{
        region,
        config: regions[region],
        loading,
      }}
    >
      {children}
    </RegionContext.Provider>
  )
}

export function useRegion() {
  return useContext(RegionContext)
}