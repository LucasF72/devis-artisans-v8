// Vercel Serverless Function - /api/search-lm
export default async function handler(req, res) {
  const { q } = req.query;
  if (!q) return res.status(400).json({ error: "Missing q" });
  try {
    const apikey = process.env.PILOTERR_API_KEY;
    if (!apikey) return res.status(501).json({ error: "Server not configured: missing PILOTERR_API_KEY" });
    const upstream = await fetch(`https://piloterr.com/api/v2/leroy/merlin-search?q=${encodeURIComponent(q)}`, {
      headers: { "x-api-key": apikey }
    });
    if (!upstream.ok) {
      const txt = await upstream.text();
      return res.status(502).json({ error: "Upstream error", detail: txt });
    }
    const data = await upstream.json();
    const items = (Array.isArray(data.items)? data.items : data).map(x => ({
      title: x.title || x.name || null,
      url: x.url || x.link || null,
      ean: x.ean || x.gtin || null,
      price_ttc: (typeof x.price === "number" ? x.price : (x.price_eur || null))
    }));
    res.status(200).json(items.slice(0, 24));
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
}
