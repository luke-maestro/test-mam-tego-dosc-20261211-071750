// Statyczny serwer folderu public/ (bez budowania, bez zależności). Używa go polecenie `npm start`
// i test ekranu. Nie przechowuje żadnych danych: biegi zostają w przeglądarce telefonu.
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const KATALOG = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "public");

const TYPY = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".ico": "image/x-icon",
  ".webmanifest": "application/manifest+json",
};

export function utworz(katalog = KATALOG) {
  return http.createServer((zadanie, odpowiedz) => {
    if (zadanie.method !== "GET" && zadanie.method !== "HEAD") {
      odpowiedz.writeHead(405, { Allow: "GET, HEAD" }).end();
      return;
    }
    let sciezka;
    try {
      sciezka = decodeURIComponent(new URL(zadanie.url, "http://localhost").pathname);
    } catch {
      odpowiedz.writeHead(400).end();
      return;
    }
    if (sciezka.endsWith("/")) sciezka += "index.html";
    const plik = path.join(katalog, path.normalize(sciezka));
    if (plik !== katalog && !plik.startsWith(katalog + path.sep)) {
      odpowiedz.writeHead(403).end();
      return;
    }
    fs.readFile(plik, (blad, tresc) => {
      if (blad) {
        odpowiedz.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" }).end("Nie ma takiej strony.");
        return;
      }
      odpowiedz.writeHead(200, {
        "Content-Type": TYPY[path.extname(plik)] ?? "application/octet-stream",
        "Cache-Control": "no-store",
      });
      odpowiedz.end(zadanie.method === "HEAD" ? undefined : tresc);
    });
  });
}

export function nasluchuj(serwer, port, host) {
  return new Promise((resolve, reject) => {
    serwer.once("error", reject);
    serwer.listen(port, host, () => {
      serwer.off("error", reject);
      resolve(serwer.address());
    });
  });
}
