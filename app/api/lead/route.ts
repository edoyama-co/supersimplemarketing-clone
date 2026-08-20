export async function POST(req: Request) {
  const hook = process.env.SLACK_LEAD_WEBHOOK;
  if (!hook) {
    // Fail loudly. A lead endpoint that swallows its own misconfiguration
    // silently eats leads, which is the exact failure mode the review-magnet
    // backends had between April and August 2026.
    return Response.json({ ok: false, error: "not configured" }, { status: 500 });
  }

  let data: Record<string, unknown>;
  try {
    data = await req.json();
  } catch {
    return Response.json({ ok: false, error: "bad request" }, { status: 400 });
  }

  const clean = (v: unknown) => String(v ?? "").trim().slice(0, 300);
  const name = clean(data.name);
  const business = clean(data.business);
  const email = clean(data.email);
  const phone = clean(data.phone);
  const website = clean(data.website);
  const source = clean(data.source);

  if (!name || !business || !email) {
    return Response.json({ ok: false, error: "missing fields" }, { status: 400 });
  }

  const text = [
    ":round_pushpin: New ranking map request (supersimplemarketing.net)",
    `Name: ${name}`,
    `Business: ${business}`,
    `Email: ${email}`,
    phone ? `Phone: ${phone}` : null,
    website ? `Website: ${website}` : null,
    source ? `Source: ${source}` : null,
    "Next: run rank-grid.py and reply with their map.",
  ]
    .filter(Boolean)
    .join("\n");

  const res = await fetch(hook, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text }),
  });

  if (!res.ok) {
    return Response.json({ ok: false, error: "delivery failed" }, { status: 502 });
  }
  return Response.json({ ok: true });
}
