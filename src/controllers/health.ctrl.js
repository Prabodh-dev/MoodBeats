export function health(req, res) {
  res.json({
    ok: true,
    service: "moodbeats-api",
    timestamp: new Date().toISOString(),
  });
}
