import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import { readFile, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { handleRequest, type Env } from "../worker/index.ts";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CLIENT_DIR = path.resolve(__dirname, "client");
const MAX_BODY_BYTES = 1024 * 1024; // 1 MB safety cap

const MIME_TYPES: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".txt": "text/plain; charset=utf-8",
  ".woff2": "font/woff2",
};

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
        req.destroy(new Error("Request body too large"));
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

function buildWebHeaders(req: IncomingMessage): Headers {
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

async function handleApi(req: IncomingMessage, res: ServerResponse): Promise<void> {
  const protoHeader = req.headers["x-forwarded-proto"];
  const proto = typeof protoHeader === "string" ? protoHeader.split(",")[0].trim() : "http";
  const host = req.headers.host ?? "localhost";
  const url = new URL(req.url ?? "/", `${proto}://${host}`);

  const bodyBytes = await readBody(req);
  const webRequest = new Request(url, {
    method: req.method,
    headers: buildWebHeaders(req),
    body: bodyBytes ? new Uint8Array(bodyBytes) : undefined,
  });

  const env: Env = {
    APP_ENV: process.env.APP_ENV ?? process.env.NODE_ENV ?? "production",
  };

  const webResponse = await handleRequest(webRequest, env);
  res.statusCode = webResponse.status;
  webResponse.headers.forEach((value, key) => {
    res.setHeader(key, value);
  });

  const arrayBuffer = await webResponse.arrayBuffer();
  res.end(Buffer.from(arrayBuffer));
}

async function tryServeFile(
  filePath: string,
  res: ServerResponse,
  cacheHeader: string
): Promise<boolean> {
  try {
    const info = await stat(filePath);
    if (!info.isFile()) return false;

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] ?? "application/octet-stream";
    const data = await readFile(filePath);

    res.statusCode = 200;
    res.setHeader("Content-Type", contentType);
    res.setHeader("Cache-Control", cacheHeader);
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.end(data);
    return true;
  } catch {
    return false;
  }
}

async function handleStatic(req: IncomingMessage, res: ServerResponse): Promise<void> {
  const urlPath = (req.url ?? "/").split("?")[0];
  let decodedPath = "/";
  try {
    decodedPath = decodeURIComponent(urlPath);
  } catch {
    res.statusCode = 400;
    res.end("Bad Request");
    return;
  }

  const relativePath = decodedPath.replace(/^\/+/, "");
  const candidate = path.resolve(CLIENT_DIR, relativePath || "index.html");

  if (candidate !== CLIENT_DIR && !candidate.startsWith(CLIENT_DIR + path.sep)) {
    res.statusCode = 403;
    res.end("Forbidden");
    return;
  }

  const isHashedAsset = decodedPath.startsWith("/assets/");
  const cacheControl = isHashedAsset ? "public, max-age=31536000, immutable" : "no-cache";

  if (relativePath && (await tryServeFile(candidate, res, cacheControl))) {
    return;
  }

  const indexPath = path.join(CLIENT_DIR, "index.html");
  if (await tryServeFile(indexPath, res, "no-cache")) {
    return;
  }

  res.statusCode = 404;
  res.end("Not Found");
}

const port = Number(process.env.PORT) || 10000;

const server = createServer((req, res) => {
  const urlPath = (req.url ?? "/").split("?")[0];
  const task = urlPath.startsWith("/api/") ? handleApi(req, res) : handleStatic(req, res);

  task.catch((err) => {
    console.error("Unhandled server error:", err instanceof Error ? err.message : "unknown");
    if (!res.headersSent) {
      res.statusCode = 500;
      res.setHeader("Content-Type", "application/json; charset=utf-8");
      res.end(JSON.stringify({ error: "internal_error", message: "Unexpected server error." }));
    } else {
      res.end();
    }
  });
});

server.listen(port, "0.0.0.0", () => {
  console.log(`VayuSetu server listening on http://0.0.0.0:${port}`);
});
