// Testy, które wymagają usług lokalnych (np. bazy), leżą w test/uslugi/*.test.mjs i biegną tym poleceniem
// (`npm run test:uslugi`, sekcja „Testy w CI” w CLAUDE.md). Polecenie sprawdzające (`npm run verify`) ich nie uruchamia.
// Dziś aplikacja nie ma usług lokalnych, więc testów tam nie ma; dopisują je kawałki roadmapy.
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const KORZEN = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const KATALOG = path.join(KORZEN, "test", "uslugi");

const pliki = fs.existsSync(KATALOG)
  ? fs.readdirSync(KATALOG).filter((nazwa) => nazwa.endsWith(".test.mjs")).map((nazwa) => path.join("test", "uslugi", nazwa))
  : [];

if (pliki.length === 0) {
  console.log("Brak testów wymagających usług lokalnych (aplikacja nie ma usług lokalnych).");
  process.exit(0);
}

const wynik = spawnSync(process.execPath, ["--test", ...pliki], { cwd: KORZEN, stdio: "inherit" });
process.exit(wynik.status ?? 1);
