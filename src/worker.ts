const MAX_BODY_BYTES = 16_384;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type ContactPayload = {
  name: string;
  email: string;
  message: string;
  company: string;
};

function json(data: unknown, status = 200): Response {
  return Response.json(data, {
    status,
    headers: {
      "Cache-Control": "no-store",
    },
  });
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function asTrimmedString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function parsePayload(value: unknown): ContactPayload | null {
  if (!value || typeof value !== "object") {
    return null;
  }

  const record = value as Record<string, unknown>;
  return {
    name: asTrimmedString(record.name),
    email: asTrimmedString(record.email).toLowerCase(),
    message: asTrimmedString(record.message),
    company: asTrimmedString(record.company),
  };
}

function validatePayload(payload: ContactPayload): string | null {
  if (payload.name.length < 1 || payload.name.length > 100) {
    return "Please enter a name between 1 and 100 characters.";
  }
  if (!EMAIL_PATTERN.test(payload.email) || payload.email.length > 254) {
    return "Please enter a valid email address.";
  }
  if (payload.message.length < 10 || payload.message.length > 5000) {
    return "Please enter a message between 10 and 5000 characters.";
  }
  return null;
}

async function readJsonBody(request: Request): Promise<unknown> {
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().includes("application/json")) {
    throw new Error("unsupported_media_type");
  }

  const buffer = await request.arrayBuffer();
  if (buffer.byteLength === 0) {
    throw new Error("empty_body");
  }
  if (buffer.byteLength > MAX_BODY_BYTES) {
    throw new Error("payload_too_large");
  }

  return JSON.parse(new TextDecoder().decode(buffer)) as unknown;
}

async function handleContact(request: Request, env: WorkerEnv): Promise<Response> {
  if (request.method !== "POST") {
    return json({ ok: false, error: "Method not allowed." }, 405);
  }

  let raw: unknown;
  try {
    raw = await readJsonBody(request);
  } catch (error) {
    const code = error instanceof Error ? error.message : "invalid_body";
    if (code === "unsupported_media_type") {
      return json({ ok: false, error: "Send the contact form as JSON." }, 415);
    }
    if (code === "payload_too_large") {
      return json({ ok: false, error: "That message is too large to send." }, 413);
    }
    return json({ ok: false, error: "The contact form could not be read." }, 400);
  }

  const payload = parsePayload(raw);
  if (!payload) {
    return json({ ok: false, error: "The contact form could not be read." }, 400);
  }

  // Hidden honeypot field. Bots that fill it get a quiet success response.
  if (payload.company) {
    return json({ ok: true });
  }

  const validationError = validatePayload(payload);
  if (validationError) {
    return json({ ok: false, error: validationError }, 400);
  }

  if (!env.EMAIL) {
    return json(
      {
        ok: false,
        code: "email_not_configured",
        error:
          "The contact form is not connected to email yet. Please use the direct contact details on this page.",
      },
      503,
    );
  }

  const to = env.CONTACT_TO || "mcvnick@gmail.com";
  const from = env.CONTACT_FROM || "portfolio@nicholasmcqueen.com";
  const subject = `Portfolio contact from ${payload.name}`;
  const text = [
    "You have someone trying to contact you.",
    "",
    `Name: ${payload.name}`,
    `Email: ${payload.email}`,
    "",
    payload.message,
  ].join("\n");
  const html = `
    <h2>You have someone trying to contact you</h2>
    <h3>Contact Details</h3>
    <p>Name: ${escapeHtml(payload.name)}</p>
    <p>Email: ${escapeHtml(payload.email)}</p>
    <h3>Message</h3>
    <p>${escapeHtml(payload.message).replaceAll("\n", "<br />")}</p>
  `;

  try {
    await env.EMAIL.send({
      to,
      from: { email: from, name: "Nick McQueen Portfolio" },
      replyTo: { email: payload.email, name: payload.name },
      subject,
      text,
      html,
    });
    return json({ ok: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Email sending failed.";
    console.error(
      JSON.stringify({
        event: "contact_email_failed",
        message,
      }),
    );
    return json(
      {
        ok: false,
        code: "email_send_failed",
        error:
          "The message could not be sent right now. Please use the direct contact details on this page.",
      },
      502,
    );
  }
}

export default {
  async fetch(request, env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === "/api/contact") {
      return handleContact(request, env);
    }

    if (url.pathname.startsWith("/api/")) {
      return json({ ok: false, error: "Not found." }, 404);
    }

    return env.ASSETS.fetch(request);
  },
} satisfies ExportedHandler<WorkerEnv>;
