import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { createServer } from "node:http";
import { extname, resolve, sep } from "node:path";

const root = resolve("out");
const port = Number(process.env.PORT ?? 4173);
const types = {
  ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript",
  ".json": "application/json", ".txt": "text/plain", ".webp": "image/webp",
  ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml", ".woff2": "font/woff2", ".ico": "image/x-icon",
  ".pdf": "application/pdf", ".xml": "application/xml", ".webm": "video/webm"
};

await stat(resolve(root, "index.html")).catch(() => {
  throw new Error("Build the static site with npm run build before starting the preview.");
});

createServer(async (req, res) => {
  if (!["GET", "HEAD"].includes(req.method ?? "")) {
    res.writeHead(405, { Allow: "GET, HEAD" }).end();
    return;
  }
  try {
    const { pathname } = new URL(req.url, "http://localhost");
    let path = resolve(root, "." + decodeURIComponent(pathname));
    if (path !== root && !path.startsWith(root + sep)) throw new Error("Invalid URL");
    if ((await stat(path)).isDirectory()) path = resolve(path, "index.html");
    const file = await stat(path);
    if (!file.isFile()) throw new Error("Missing file");
    res.writeHead(200, {
      "Content-Type": types[extname(path)] ?? "application/octet-stream",
      "Content-Length": file.size, "X-Content-Type-Options": "nosniff"
    });
    if (req.method === "HEAD") res.end();
    else createReadStream(path).on("error", () => res.destroy()).pipe(res);
  } catch {
    res.writeHead(404, { "Content-Type": "text/plain" }).end("Page not found");
  }
}).listen(port, "127.0.0.1", () => {
  console.log(`Portfolio preview running at http://127.0.0.1:${port}`);
});
