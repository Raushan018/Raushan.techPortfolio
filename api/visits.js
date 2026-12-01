// The same handler runs as a Vercel Function and in the local dev server.
module.exports = async function visits(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({error: "Method not allowed"});
  }
  try {
    const response = await fetch(
      "https://hits.sh/raushan-tech-portfolio-fjum.vercel.app/welcome.svg" +
        `?label=Visits&visit=${Date.now()}-${Math.random()
          .toString(36)
          .slice(2)}`,
      {cache: "no-store", signal: AbortSignal.timeout(5000)}
    );
    if (!response.ok) throw new Error("Counter service unavailable");
    const svg = await response.text();
    const match = svg.match(/aria-label="Visits: ([\d,]+)"/);
    const count = match ? Number(match[1].replace(/,/g, "")) : NaN;
    if (!Number.isSafeInteger(count) || count < 0) {
      throw new Error("Invalid counter response");
    }
    return res.status(200).json({count});
  } catch (error) {
    console.error("Visit counter:", error.message);
    return res.status(502).json({error: "Visit counter unavailable"});
  }
};
