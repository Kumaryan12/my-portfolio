const visitIdPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
const visitWindowSeconds = 24 * 60 * 60;
const responseHeaders = { "Cache-Control": "no-store" };

// Redis runs the check and increment atomically, so retries only count once.
const recordVisit = `
  if redis.call("EXISTS", KEYS[2]) == 1 then
    return tonumber(redis.call("GET", KEYS[1]))
  end
  local total = redis.call("INCR", KEYS[1])
  redis.call("SET", KEYS[2], "1", "EX", ARGV[1])
  return total
`;

export async function POST(request) {
  const contentType = request.headers.get("content-type")?.split(";")[0].trim().toLowerCase();
  if (contentType !== "application/json") {
    return new Response(null, { status: 415, headers: responseHeaders });
  }

  const body = await request.json().catch(() => null);
  if (typeof body?.visitId !== "string" || !visitIdPattern.test(body.visitId)) {
    return new Response(null, { status: 400, headers: responseHeaders });
  }

  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
  if (!url || !token) {
    return new Response(null, { status: 503, headers: responseHeaders });
  }

  const keyPrefix = `{portfolio-visits:${process.env.VERCEL_ENV || "development"}}`;
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify([
        "EVAL", recordVisit, 2, `${keyPrefix}:total`, `${keyPrefix}:visit:${body.visitId}`, visitWindowSeconds,
      ]),
      signal: AbortSignal.timeout(3000),
    });
    if (!response.ok) throw new Error("Redis request failed");

    const { result } = await response.json();
    if (!Number.isSafeInteger(result) || result < 1) throw new Error("Invalid visit count");

    return Response.json({ visits: result }, { headers: responseHeaders });
  } catch {
    return new Response(null, { status: 503, headers: responseHeaders });
  }
}
