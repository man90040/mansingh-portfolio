export default function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({
      error: "Method not allowed",
    })
  }

  const country = String(
    req.headers["x-vercel-ip-country"] || "UNKNOWN"
  ).toUpperCase()

  let region = "global"

  if (country === "IN") {
    region = "india"
  } else if (country === "DE") {
    region = "germany"
  }

  res.setHeader("Cache-Control", "private, no-store")

  return res.status(200).json({
    country,
    region,
  })
}