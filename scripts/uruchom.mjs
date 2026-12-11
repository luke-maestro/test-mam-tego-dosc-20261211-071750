// Polecenie uruchomienia lokalnego (`npm start`): sprawdza wymagania, wybiera port i adres, uruchamia podgląd strony.
// Aplikacja nie ma bazy ani innych usług lokalnych, więc nic poza samą stroną nie jest uruchamiane.
//   PORT  port strony (domyślnie 4173)
//   HOST  adres nasłuchu (domyślnie tylko 127.0.0.1, nigdy wszystkie adresy)
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { utworz, nasluchuj, KATALOG } from "./serwer.mjs";

const KORZEN = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DOMYSLNY_PORT = 4173;

function koniec(komunikat) {
  console.error(komunikat);
  process.exit(1);
}

// Wymaganie: Node.js w wersji z mise.toml (co najmniej ta sama wersja główna).
function sprawdzNode() {
  let wymagana = null;
  try {
    wymagana = /^\s*node\s*=\s*"([^"]+)"/m.exec(fs.readFileSync(path.join(KORZEN, "mise.toml"), "utf8"))?.[1] ?? null;
  } catch {
    // bez mise.toml sprawdzamy tylko, że Node.js jest dość nowy
  }
  const mam = process.versions.node;
  if (wymagana && Number(mam.split(".")[0]) < Number(wymagana.split(".")[0])) {
    koniec(`Potrzebny jest Node.js ${wymagana} (jest ${mam}). Zainstaluj go poleceniem: mise install`);
  }
  if (wymagana && wymagana !== mam) {
    console.warn(`Uwaga: projekt zapisuje Node.js ${wymagana}, działa ${mam}.`);
  }
}

sprawdzNode();

if (!fs.existsSync(path.join(KATALOG, "index.html"))) {
  koniec(`Brak pliku ${path.join(KATALOG, "index.html")}: strona aplikacji nie jest w repo.`);
}

const host = process.env.HOST || "127.0.0.1";
const port = process.env.PORT === undefined || process.env.PORT === "" ? DOMYSLNY_PORT : Number(process.env.PORT);
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  koniec(`Zmienna PORT ma wartość „${process.env.PORT}”, a powinna być liczbą od 1 do 65535.`);
}

const serwer = utworz();
try {
  const adres = await nasluchuj(serwer, port, host);
  console.log(`Dziennik biegów działa na http://${adres.address}:${adres.port}/ (zatrzymasz: Ctrl+C)`);
} catch (blad) {
  if (blad.code === "EADDRINUSE") {
    koniec(
      `Port ${port} na adresie ${host} jest zajęty, prawdopodobnie przez inny projekt.\n` +
        `Uruchom aplikację na innym porcie:  PORT=${port + 1} npm start\n` +
        `albo sprawdź, co zajmuje port ${port}, i to zatrzymaj:  ss -ltnp 'sport = :${port}'`,
    );
  }
  if (blad.code === "EADDRNOTAVAIL" || blad.code === "ENOTFOUND") {
    koniec(`Adres HOST=${host} nie jest dostępny na tym komputerze. Uruchom bez HOST (domyślnie 127.0.0.1):  npm start`);
  }
  if (blad.code === "EACCES") {
    koniec(`Brak prawa do portu ${port}. Uruchom na porcie powyżej 1024:  PORT=${DOMYSLNY_PORT} npm start`);
  }
  koniec(`Nie udało się uruchomić podglądu: ${blad.message}`);
}

for (const sygnal of ["SIGINT", "SIGTERM"]) {
  process.on(sygnal, () => serwer.close(() => process.exit(0)));
}
