export default function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  const now = new Date();

  res.status(200).json({
    timestamp: now.getTime(),
    iso: now.toISOString(),
    full: now.toString(),
    date: now.toLocaleDateString(),
    time: now.toLocaleTimeString()
  });
}