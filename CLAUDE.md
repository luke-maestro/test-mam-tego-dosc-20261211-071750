Dopóki context/foundation/start.md nie ma sekcji „## Lista końcowa”, przy prośbie o budowę albo zmianę sesja czyta /tmp/przebieg-rozmowy-fo7k6vf9/grupa-1/kopia/docs/start-projektu.md i działa według niego.
Gdy człowiek w rozmowie mówi „zrób zmianę”, „zrób <ID kawałka>”, „zrób kolejny kawałek”, „kontynuuj <change-id>” albo „co się dzieje?”, albo gdy kończy się wywołanie autopilota uruchomione w tle, sesja czyta /tmp/przebieg-rozmowy-fo7k6vf9/grupa-1/kopia/docs/sesja-glowna.md i działa według niego. Krok claude -p autopilota (ma w środowisku zmienną AUTOPILOT_KROK) tego nie robi i nie uruchamia autopilota.

## Wygląd

brak

## Uruchomienie lokalne

`npm start`

Sprawdza wersję Node.js z `mise.toml` i port, po czym uruchamia podgląd strony z `public/` (bez budowania, bez bazy i bez innych usług). Port bierze ze zmiennej środowiska `PORT` (domyślnie 4173), a adres ze zmiennej `HOST` (domyślnie tylko `127.0.0.1`). Gdy port zajmuje inny projekt, wypisuje gotowe polecenie z wolnym portem. Dziennik nie ma lokalnych zasobów do nazwania (żadnej bazy, kontenera ani wolumenu), a biegi są w przeglądarce, więc kopia kodu w innym folderze ma własne dane.

## Testy w CI

`npm run test:uslugi`

Testy, które wymagają usług lokalnych, leżą w `test/uslugi/*.test.mjs`; dziś ich nie ma (aplikacja nie ma usług lokalnych), więc polecenie kończy się kodem 0 z komunikatem. Testy ekranu i obliczeń biegną w `npm run verify`.

## Verify

Run `npm run verify` before every commit that changes a file outside `context/`; a commit of only files in `context/` runs no check. When the command installs the dependencies and the commit does not change the lock file of the dependencies, run only its part without the install. It runs lint, typecheck, tests and a secret scan of the git history and exits non-zero if anything fails.

Last passing run (2026-12-11):

```
ℹ fail 0
ℹ cancelled 0
INF no leaks found
```
