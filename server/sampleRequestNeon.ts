import { neon } from "@neondatabase/serverless";
import { sampleRequestSchema, type SampleRequestResponse } from "../shared/sampleRequest.js";

const MAX_BODY_BYTES = 16_000;

type HandlerResult = { status: number; body: SampleRequestResponse };

export async function handleSampleRequest(rawBody: unknown): Promise<HandlerResult> {
  const parsed = sampleRequestSchema.safeParse(rawBody);
  if (!parsed.success) {
    return { status: 400, body: { success: false, error: "Please check the highlighted fields and try again." } };
  }

  const { website, ...fields } = parsed.data;
  // Silently accept bot submissions that fill the honeypot.
  if (website) return { status: 200, body: { success: true, reference: null } };

  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    console.error("[sample-request] DATABASE_URL is not configured");
    return { status: 503, body: { success: false, error: "Submissions are temporarily unavailable." } };
  }

  try {
    const sql = neon(connectionString);
    const rows = (await sql`
      INSERT INTO bm7_sample_requests
        (full_name, organization, email, phone, country, crop, farm_area, variant, message)
      VALUES
        (${fields.fullName}, ${fields.organization || null}, ${fields.email}, ${fields.phone || null},
         ${fields.country}, ${fields.crop}, ${fields.farmArea || null}, ${fields.variant}, ${fields.message || null})
      RETURNING id
    `) as { id: number }[];
    const id = rows[0]?.id;
    return {
      status: 200,
      body: { success: true, reference: id ? `SV-${String(id).padStart(5, "0")}` : null },
    };
  } catch (error) {
    console.error("[sample-request] Insert failed:", error);
    return { status: 500, body: { success: false, error: "We couldn't save your request. Please try again." } };
  }
}

export async function handleSampleRequestHttp(request: Request): Promise<Response> {
  if (request.method !== "POST") {
    return Response.json({ success: false, error: "Method not allowed" }, { status: 405, headers: { Allow: "POST" } });
  }
  const text = await request.text();
  if (text.length > MAX_BODY_BYTES) {
    return Response.json({ success: false, error: "Request too large" }, { status: 413 });
  }
  let body: unknown;
  try {
    body = JSON.parse(text);
  } catch {
    return Response.json({ success: false, error: "Invalid JSON" }, { status: 400 });
  }
  const result = await handleSampleRequest(body);
  return Response.json(result.body, { status: result.status });
}
