import { createHmac } from "node:crypto";
import { neon, type NeonQueryFunction } from "@neondatabase/serverless";
import { NextResponse, type NextRequest } from "next/server";
import { signupInputSchema } from "@/lib/waitlist-contract";

export const runtime = "nodejs";
const MAX_BODY_BYTES = 8_192;
const WINDOW_SECONDS = 3_600;
const MAX_REQUESTS_PER_WINDOW = 6;

function reply(body: object, status: number) {
  return NextResponse.json(body, { status, headers: { "cache-control": "no-store" } });
}

async function readBoundedBody(request: NextRequest): Promise<string | null> {
  const contentLength = Number(request.headers.get("content-length"));
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) return null;
  if (!request.body) return "";
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > MAX_BODY_BYTES) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }
  const bytes = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.byteLength; }
  return new TextDecoder().decode(bytes);
}

export async function POST(request: NextRequest) {
  const raw = await readBoundedBody(request).catch(() => null);
  if (raw === null) return reply({ status: "error", message: "That request is too large. Please shorten your idea and try again." }, 413);

  let body: unknown;
  try { body = JSON.parse(raw); }
  catch { return reply({ status: "error", message: "Please enter a valid email address and try again." }, 400); }

  const parsed = signupInputSchema.safeParse(body);
  if (!parsed.success) return reply({ status: "error", message: "Please enter a valid email address and keep your idea under 500 characters." }, 400);
  if (parsed.data.website) return reply({ status: "error", message: "We couldn't process that request." }, 400);

  const databaseUrl = process.env.DATABASE_URL;
  const rateLimitSecret = process.env.WAITLIST_RATE_LIMIT_SECRET;
  if (!databaseUrl || !rateLimitSecret) {
    return reply({ status: "unavailable", message: "Waitlist signup is temporarily unavailable while this preview is being configured." }, 503);
  }

  let sql: NeonQueryFunction<false, false>;
  try { sql = neon<false, false>(databaseUrl); }
  catch { return reply({ status: "unavailable", message: "Waitlist signup is temporarily unavailable while this preview is being configured." }, 503); }

  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const address = request.headers.get("x-real-ip") || forwarded || "unknown";
  const rateKey = createHmac("sha256", rateLimitSecret).update(address).digest("hex");
  let rateLimitRows: Record<string, unknown>[];
  try {
    rateLimitRows = await sql`select public.consume_waitlist_rate_limit(${rateKey}, ${WINDOW_SECONDS}, ${MAX_REQUESTS_PER_WINDOW}) as allowed`;
  } catch {
    return reply({ status: "error", message: "We couldn't confirm your request right now. Please try again shortly." }, 503);
  }
  const allowed = rateLimitRows[0]?.allowed;
  if (typeof allowed !== "boolean") return reply({ status: "error", message: "We couldn't confirm your request right now. Please try again shortly." }, 503);
  if (!allowed) return reply({ status: "error", message: "Too many attempts. Please try again later." }, 429);

  let insertedRows: Record<string, unknown>[];
  try {
    insertedRows = await sql`
      insert into public.waitlist_signups (email, robot_idea, source)
      values (${parsed.data.email}, ${parsed.data.robotIdea ?? null}, 'homepage')
      on conflict (email) do nothing
      returning id
    `;
  } catch {
    return reply({ status: "error", message: "We couldn't save your signup. Please try again shortly." }, 500);
  }

  if (insertedRows.length === 0) return reply({ status: "already_joined" }, 200);
  return reply({ status: "joined" }, 201);
}
