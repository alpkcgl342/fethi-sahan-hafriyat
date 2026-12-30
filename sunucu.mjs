// Yalnızca geliştirme içindir. Çalıştırmak için: npm start  (veya: node sunucu.mjs 3000)
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize, sep } from "node:path";
import { fileURLToPath } from "node:url";

const kok = fileURLToPath(new URL(".", import.meta.url));
const port = Number(process.argv[2]) || 5500;
const turler = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".jpg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
};

const sunucu = createServer(async (istek, yanit) => {
  try {
    let yol = decodeURIComponent(new URL(istek.url, "http://localhost").pathname);
    if (yol === "/ui-ux") return yanit.writeHead(301, { Location: "/ui-ux/" }).end();
    if (yol.endsWith("/")) yol += "index.html";
    const dosya = normalize(join(kok, yol));
    if (!dosya.startsWith(kok.endsWith(sep) ? kok : kok + sep)) return yanit.writeHead(403).end();
    const icerik = await readFile(dosya);
    yanit.writeHead(200, {
      "Content-Type": turler[extname(dosya).toLowerCase()] ?? "application/octet-stream",
      "Cache-Control": "no-store",
    });
    yanit.end(icerik);
  } catch {
    yanit.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" }).end("Sayfa bulunamadı");
  }
});

sunucu.on("error", (hata) => {
  console.error(
    hata.code === "EADDRINUSE"
      ? `${port} portu dolu. Başka bir port deneyin: node sunucu.mjs 3000`
      : hata.message,
  );
  process.exit(1);
});
sunucu.listen(port, "127.0.0.1", () => {
  console.log(`Site:   http://localhost:${port}`);
  console.log(`UI/UX:  http://localhost:${port}/ui-ux/`);
  console.log("Durdurmak için Ctrl+C");
});
