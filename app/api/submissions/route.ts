import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

const TABLE = "toca_certo_submissions";
const BUCKET = "toca-certo-diagnosticos";
const MAX_FILES = 8;
const MAX_TOTAL_BYTES = 10 * 1024 * 1024;
const ALLOWED_FILE_TYPES = new Set(["image/jpeg", "image/png", "image/webp", "image/heic", "image/heif"]);

type FileRequest = {
  name: string;
  type: string;
  size: number;
  index: number;
};

type SubmissionRequest = {
  submissionId?: string;
  kind: "diagnostico" | "lead";
  source: string;
  name: string;
  email: string;
  phone?: string;
  answers: Record<string, unknown>;
  summary?: string;
  marketingConsent?: boolean;
  files?: FileRequest[];
};

function getSupabase() {
  const url = process.env.SUPABASE_URL;
  const secretKey = process.env.SUPABASE_SECRET_KEY;

  if (!url || !secretKey) throw new Error("Supabase não configurado");

  return createClient(url, secretKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}

function isSameOrigin(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (!origin) return true;

  const forwardedHost = request.headers.get("x-forwarded-host");
  const host = forwardedHost || request.headers.get("host");
  try {
    return Boolean(host && new URL(origin).host === host);
  } catch {
    return false;
  }
}

function safeFileName(name: string) {
  const normalized = name.normalize("NFKD").replace(/[\u0300-\u036f]/g, "");
  const safe = normalized.replace(/[^a-zA-Z0-9._-]+/g, "-").replace(/^-+|-+$/g, "");
  return (safe || "foto").slice(-120);
}

function parseFiles(files: unknown): FileRequest[] {
  if (!Array.isArray(files)) return [];
  if (files.length > MAX_FILES) throw new Error(`Envie no máximo ${MAX_FILES} fotos.`);

  const parsed = files.map((file, index) => {
    if (!file || typeof file !== "object") throw new Error("Arquivo inválido.");
    const candidate = file as Partial<FileRequest>;
    const name = String(candidate.name || "");
    const type = String(candidate.type || "");
    const size = Number(candidate.size || 0);
    if (!name || !ALLOWED_FILE_TYPES.has(type) || !Number.isFinite(size) || size <= 0) {
      throw new Error("Uma das fotos possui formato inválido.");
    }
    return { name, type, size, index };
  });

  if (parsed.reduce((total, file) => total + file.size, 0) > MAX_TOTAL_BYTES) {
    throw new Error("As fotos ultrapassam 10 MB no total.");
  }
  return parsed;
}

function validEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function GET() {
  try {
    const supabase = getSupabase();
    const { error } = await supabase.from(TABLE).select("id", { count: "exact", head: true });
    if (error) {
      console.error("Falha na verificação do banco:", error);
      return NextResponse.json({ ok: false, stage: "database", code: error.code || "database_error" }, { status: 503 });
    }
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Falha na configuração do Supabase:", error);
    return NextResponse.json({ ok: false, stage: "configuration" }, { status: 503 });
  }
}

export async function POST(request: NextRequest) {
  if (!isSameOrigin(request)) return NextResponse.json({ error: "Origem não permitida." }, { status: 403 });

  try {
    const body = (await request.json()) as Partial<SubmissionRequest>;
    const kind = body.kind;
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim().toLowerCase();
    const source = String(body.source || "").trim().slice(0, 120);

    if ((kind !== "diagnostico" && kind !== "lead") || !name || !validEmail(email) || !source) {
      return NextResponse.json({ error: "Dados obrigatórios inválidos." }, { status: 400 });
    }

    const files = kind === "diagnostico" ? parseFiles(body.files) : [];
    const requestedId = String(body.submissionId || "");
    const submissionId = /^[0-9a-f-]{36}$/i.test(requestedId) ? requestedId : crypto.randomUUID();
    const attachments = files.map(file => ({
      index: file.index,
      originalName: file.name,
      contentType: file.type,
      size: file.size,
      path: `${submissionId}/${file.index + 1}-${safeFileName(file.name)}`,
      status: "pending",
    }));
    const supabase = getSupabase();

    const { error: insertError } = await supabase.from(TABLE).upsert({
      id: submissionId,
      kind,
      status: attachments.length ? "preparing_attachments" : "ready",
      name,
      email,
      phone: String(body.phone || "").trim() || null,
      source,
      answers: body.answers && typeof body.answers === "object" ? body.answers : {},
      summary: String(body.summary || "").trim() || null,
      attachments,
      marketing_consent: Boolean(body.marketingConsent),
    }, { onConflict: "id" });

    if (insertError) {
      console.error("Falha ao salvar envio no Supabase:", insertError);
      return NextResponse.json({ error: "Não foi possível registrar o envio." }, { status: 503 });
    }

    const uploads: Array<{ index: number; path: string; signedUrl: string }> = [];
    let attachmentWarning = false;

    for (const attachment of attachments) {
      const { data, error } = await supabase.storage.from(BUCKET).createSignedUploadUrl(attachment.path, { upsert: true });
      if (error || !data?.signedUrl) {
        attachment.status = "url_error";
        attachmentWarning = true;
        console.error("Falha ao preparar upload:", error);
        continue;
      }
      attachment.status = "awaiting_upload";
      uploads.push({ index: attachment.index, path: attachment.path, signedUrl: data.signedUrl });
    }

    if (attachments.length) {
      const { error: updateError } = await supabase.from(TABLE).update({
        attachments,
        status: attachmentWarning ? "received_with_attachment_errors" : "awaiting_attachments",
        updated_at: new Date().toISOString(),
      }).eq("id", submissionId);
      if (updateError) console.error("Falha ao atualizar anexos preparados:", updateError);
    }

    return NextResponse.json({ ok: true, id: submissionId, uploads, attachmentWarning }, { status: 201 });
  } catch (error) {
    console.error("Erro inesperado ao registrar envio:", error);
    const message = error instanceof Error && error.message.includes("fotos") ? error.message : "Não foi possível registrar o envio.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function PATCH(request: NextRequest) {
  if (!isSameOrigin(request)) return NextResponse.json({ error: "Origem não permitida." }, { status: 403 });

  try {
    const body = await request.json() as {
      id?: string;
      uploads?: Array<{ path?: string; success?: boolean; error?: string }>;
    };
    const id = String(body.id || "");
    const uploads = Array.isArray(body.uploads) ? body.uploads : [];
    if (!/^[0-9a-f-]{36}$/i.test(id) || uploads.some(upload => !String(upload.path || "").startsWith(`${id}/`))) {
      return NextResponse.json({ error: "Atualização inválida." }, { status: 400 });
    }

    const supabase = getSupabase();
    const { data: current, error: readError } = await supabase.from(TABLE).select("attachments").eq("id", id).single();
    if (readError || !current) return NextResponse.json({ error: "Envio não encontrado." }, { status: 404 });

    const results = new Map(uploads.map(upload => [String(upload.path), upload]));
    const attachments = Array.isArray(current.attachments) ? current.attachments.map((attachment: Record<string, unknown>) => {
      const result = results.get(String(attachment.path));
      if (!result) return attachment;
      return {
        ...attachment,
        status: result.success ? "uploaded" : "upload_error",
        error: result.success ? null : String(result.error || "Falha no upload").slice(0, 240),
      };
    }) : [];
    const hasErrors = attachments.some((attachment: Record<string, unknown>) => attachment.status !== "uploaded");

    const { error: updateError } = await supabase.from(TABLE).update({
      attachments,
      status: hasErrors ? "received_with_attachment_errors" : "ready",
      updated_at: new Date().toISOString(),
    }).eq("id", id);

    if (updateError) throw updateError;
    return NextResponse.json({ ok: true, attachmentWarning: hasErrors });
  } catch (error) {
    console.error("Falha ao finalizar anexos:", error);
    return NextResponse.json({ error: "Não foi possível confirmar todos os anexos." }, { status: 500 });
  }
}
