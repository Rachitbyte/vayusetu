import type { IncomingMessage, ServerResponse } from "node:http";
import type { ServerEnv } from "./env.js";

const MAX_BODY_BYTES = 1024 * 1024; // 1 MB safety limit

export function readServerEnv(): ServerEnv {
  return {
    APP_ENV: process.env.APP_ENV,
    VERCEL_ENV: process.env.VERCEL_ENV,
    GEMINI_API_KEY: process.env.GEMINI_API_KEY,
    GEMINI_MODEL: process.env.GEMINI_MODEL,
    DATA_GOV_IN_API_KEY: process.env.DATA_GOV_IN_API_KEY,
    OPENAQ_API_KEY: process.env.OPENAQ_API_KEY,
  };
}

function readBody(req: IncomingMessage): Promise<Uint8Array | undefined> {
  if (req.method === "GET" || req.method === "HEAD") {
    return Promise.resolve(undefined);
  }

  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    let totalBytes = 0;

    req.on("data", (chunk: Buffer) => {
      totalBytes += chunk.length;
      if (totalBytes > MAX_BODY_BYTES) {
        req.destroy(new Error("Request body exceeds 1 MB limit"));
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => {
      resolve(chunks.length > 0 ? Buffer.concat(chunks) : undefined);
    });
    req.on("error", reject);
  });
}

function toWebHeaders(req: IncomingMessage): Headers {
  const headers = new Headers();
  for (const [key, value] of Object.entries(req.headers)) {
    if (value === undefined) continue;
    if (Array.isArray(value)) {
      for (const item of value) headers.append(key, item);
    } else {
      headers.set(key, value);
    }
  }
  return headers;
}

export async function nodeRequestToWebRequest(req: IncomingMessage): Promise<Request> {
  const protoHeader = req.headers["x-forwarded-proto"];
  const proto = typeof protoHeader === "string" ? protoHeader.split(",")[0].trim() : "https";
  const host = req.headers.host ?? "localhost";
  const url = new URL(req.url ?? "/", `${proto}://${host}`);
  const bodyBytes = await readBody(req);

  return new Request(url, {
    method: req.method ?? "GET",
    headers: toWebHeaders(req),
    body: bodyBytes ? new Uint8Array(bodyBytes) : undefined,
  });
}

export async function sendWebResponse(webResponse: Response, res: ServerResponse): Promise<void> {
  res.statusCode = webResponse.status;
  webResponse.headers.forEach((value, key) => {
    res.setHeader(key, value);
  });

  const arrayBuffer = await webResponse.arrayBuffer();
  res.end(Buffer.from(arrayBuffer));
}

export function createVercelHandler(
  handler: (request: Request, env: ServerEnv) => Promise<Response>
) {
  return async function vercelHandler(req: IncomingMessage, res: ServerResponse): Promise<void> {
    try {
      const webRequest = await nodeRequestToWebRequest(req);
      const webResponse = await handler(webRequest, readServerEnv());
      await sendWebResponse(webResponse, res);
    } catch (err) {
      console.error("API handler error:", err instanceof Error ? err.message : "unknown");
      if (!res.headersSent) {
        res.statusCode = 500;
        res.setHeader("Content-Type", "application/json; charset=utf-8");
        res.end(JSON.stringify({ error: "internal_error", message: "Unexpected server error." }));
      } else {
        res.end();
      }
    }
  };
}
