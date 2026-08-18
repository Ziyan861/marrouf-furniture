/* Minimal zero-dependency static server for local preview.
   Run:  node serve.js   →   http://localhost:5173  */
const http = require("http");
const fs = require("fs");
const path = require("path");

const ROOT = __dirname;
const PORT = process.env.PORT || 5173;

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".json": "application/json",
};

const server = http
  .createServer((req, res) => {
    let rel = decodeURIComponent(req.url.split("?")[0]);
    if (rel === "/") rel = "/index.html";

    const file = path.join(ROOT, path.normalize(rel).replace(/^([/\\])+/, ""));
    if (!file.startsWith(ROOT)) {
      res.writeHead(403).end("Forbidden");
      return;
    }

    fs.readFile(file, (err, buf) => {
      if (err) {
        res.writeHead(404, { "Content-Type": "text/plain" }).end("404 Not Found");
        return;
      }
      res.writeHead(200, { "Content-Type": TYPES[path.extname(file).toLowerCase()] || "application/octet-stream" });
      res.end(buf);
    });
  });

server.on("error", (err) => {
  if (err.code === "EADDRINUSE") {
    const next = Number(PORT) + 1;
    console.error(
      `Port ${PORT} is already in use — something else is serving on it.\n` +
        `Either stop that process, or run this server on another port:\n\n` +
        `  PowerShell:   $env:PORT=${next}; node serve.js\n` +
        `  cmd.exe:      set PORT=${next} && node serve.js\n` +
        `  bash/zsh:     PORT=${next} node serve.js\n`
    );
    process.exit(1);
  }
  throw err;
});

server.listen(PORT, () => console.log(`Marrouf Furniture running at http://localhost:${PORT}`));
