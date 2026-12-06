import { spawn } from "node:child_process";
import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { createServer } from "node:http";
import { extname, isAbsolute, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";

const { values } = parseArgs({ options: {
  dir: { type: "string" },
  base: { type: "string", default: "/" },
  port: { type: "string", default: "0" },
  open: { type: "boolean", default: false },
}});
const root = resolve(values.dir || fileURLToPath(new URL("../dist/", import.meta.url)));
const base = values.base.replace(/\/+$/, "");
const port = Number(values.port);

const types = {
  ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8", ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json", ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8", ".webp": "image/webp", ".avif": "image/avif",
  ".png": "image/png", ".jpg": "image/jpeg", ".svg": "image/svg+xml",
  ".woff2": "font/woff2", ".wasm": "application/wasm",
};

await stat(resolve(root, "index.html"));

async function serve(request, response) {
  if (request.method !== "GET" && request.method !== "HEAD") {
    response.writeHead(405, { Allow: "GET, HEAD" }).end();
    return;
  }
  const parsed = new URL(request.url, "http://127.0.0.1");
  if (base && parsed.pathname === base) {
    response.writeHead(308, { Location: base + "/" + parsed.search }).end();
    return;
  }
  let file;
  let info;
  let status = 200;
  if (!base || parsed.pathname.startsWith(base + "/")) {
    const suffix = decodeURIComponent(parsed.pathname.slice(base.length));
    file = resolve(root, "." + suffix);
    const rel = relative(root, file);
    if (!isAbsolute(rel) && rel !== ".." && !rel.startsWith(".." + sep)) {
      info = await stat(file).catch(() => null);
      if (info?.isDirectory()) {
        if (!parsed.pathname.endsWith("/")) {
          response.writeHead(308, { Location: parsed.pathname + "/" + parsed.search }).end();
          return;
        }
        file = resolve(file, "index.html");
        info = await stat(file).catch(() => null);
      }
    }
  }
  if (!info?.isFile()) {
    status = 404;
    file = resolve(root, "404.html");
    info = await stat(file);
  }
  response.writeHead(status, {
    "Content-Type": types[extname(file)] || "application/octet-stream",
    "Content-Length": info.size,
    "Cache-Control": "no-store",
  });
  if (request.method === "HEAD") response.end();
  else createReadStream(file).on("error", () => response.destroy()).pipe(response);
}

const server = createServer((request, response) => {
  serve(request, response).catch(() => { if (!response.headersSent) response.writeHead(400); response.end(); });
});
server.listen(port, "127.0.0.1", () => {
  const address = "http://127.0.0.1:" + server.address().port + base + "/";
  console.log("Local preview: " + address);
  if (values.open && process.platform === "win32") {
    const browser = spawn("cmd.exe", ["/d", "/s", "/c", 'start "" ' + address], {
      windowsHide: true, windowsVerbatimArguments: true, stdio: "ignore",
    });
    browser.on("error", () => console.log("Open " + address + " in your browser."));
  }
});
