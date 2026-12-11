# Dziennik biegów

Strona na telefon do zapisywania biegów: po wpisaniu daty, dystansu i czasu pokazuje tempo na kilometr i sumę kilometrów tygodnia. Bez kont i bez logowania; biegi zostają w przeglądarce telefonu.

Stan: szkielet z zaakceptowanego prototypu (`public/index.html`). Dane w nim są jeszcze zmyślone i znikają po odświeżeniu; zapis w przeglądarce i testy obliczeń dodają kolejne kawałki roadmapy.

## Uruchomienie lokalne

```
npm start
```

Polecenie sprawdza wersję Node.js (z `mise.toml`) i port, a potem uruchamia podgląd strony pod adresem `http://127.0.0.1:4173/`. Port można zmienić zmienną `PORT`, adres zmienną `HOST` (domyślnie tylko `127.0.0.1`). Gdy port jest zajęty przez inny projekt, polecenie wypisuje gotowe polecenie z innym portem.

Wymagania: Node.js z `mise.toml` (`mise install`). Aplikacja nie ma bazy, kont ani innych usług.

## Sprawdzenie projektu

```
npm run verify
```

Instaluje zależności (`npm ci`), sprawdza składnię skryptów, uruchamia testy (ekran w Chromium w rozdzielczościach 1280×800 i 390×844) i skanuje historię gita w poszukiwaniu sekretów (`gitleaks`). Testy przeglądarkowe biorą Chromium z `PLAYWRIGHT_BROWSERS_PATH` (obraz kontenera projektu).
