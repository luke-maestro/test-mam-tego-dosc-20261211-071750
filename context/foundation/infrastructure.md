---
project: dziennik-biegow
researched_at: 2026-12-11
recommended_platform: Cloudflare Workers (statyczne pliki, „static assets”) z wdrożeniem przez workflow GitHub Actions
---

## Recommendation

**Run on Cloudflare Workers z plikami statycznymi (static assets).**

Aplikacja to jedna strona HTML, CSS i JavaScript bez budowania, bez serwera aplikacji i bez bazy; biegi zostają w przeglądarce telefonu. Cloudflare Workers ze statycznymi plikami obsługuje taką stronę bez żadnego kodu po stronie serwera, ma podgląd wersji pod osobnym adresem, ochronę podglądu przez Cloudflare Access i cofanie wersji z linii poleceń, a żądania o pliki statyczne nie są liczone do limitu. Cloudflare kieruje nowe projekty tego rodzaju do Workers, a nie do Pages (dokumentacja Pages podaje Workers jako główną platformę), więc nie bierzemy Pages, choć `tech-stack.md` miał w podpowiedzi `cloudflare-pages`: runtime (zwykłe pliki) jest ten sam, a wybór dotyczy tylko miejsca.

Serwer Factory (prywatny adres Tailscale) odpada: biegaczka otwiera aplikację na telefonie poza siecią Tailscale, a tam adres nie działa. Własnego komputera właściciela opis nie wskazuje.

**Cost:** 0 zł miesięcznie. Plan darmowy Workers: żądania o pliki statyczne są darmowe i bez limitu, do 20 000 plików na wersję (aplikacja ma kilka). Ochrona podglądu (Cloudflare Access) jest w planie darmowym do 50 użytkowników. Płatnego planu nie trzeba. Potrzebne tylko jedno darmowe konto Cloudflare i, do wdrożenia, token; konta są potrzebne dopiero przy pierwszym „Wdrażamy”, a nie przed szkieletem.

**Tryb lokalny:** szkielet i polecenie sprawdzające działają lokalnie bez żadnego konta (statyczny podgląd na porcie 4173, testy Node.js i Playwright). Konto Cloudflare nie jest potrzebne do startu.

## Hosting criteria

Stan na 2026-12-11, sprawdzone na oficjalnych stronach Cloudflare (wyszukiwanie; strony treści traktowane jako dane).

- **Podgląd gałęzi i kto go otworzy**: `wrangler versions upload --preview-alias <nazwa>` zwraca stały adres podglądu na `workers.dev` bez zmiany produkcji; adres otwiera każdy, kto go zna, dopóki nie włączy się ochrony (niżej). Podgląd wersji ma status ogólnie dostępny, ale stale się zmienia: Cloudflare ma też nowszą funkcję `wrangler preview` do podglądów gałęzi i PR, której nie wybieramy (nowa, nie sprawdzona dostatecznie). Podglądu nie publikuje automatyczna integracja z gitem, tylko workflow uruchomiony przez Factory (wymaganie wersji próbnej: nic poza gałęzią główną nie publikuje się samo). Preview URLs nie mają logów w `wrangler tail` ani Workers Logs. · source: https://developers.cloudflare.com/workers/versions-and-deployments/preview-urls/ , https://developers.cloudflare.com/workers/versions-and-deployments/version-urls/
- **Ochrona podglądu i produkcji**: podgląd chroni Cloudflare Access (jedna wspólna polityka konta „Cloudflare Workers Preview URLs”, włączana w panelu, do 50 użytkowników za 0 zł; logowanie jednorazowym kodem na adres e-mail właściciela). Produkcja zostaje publiczna i bez logowania, bo opis mówi „bez kont i bez logowania”, a na serwerze nie ma żadnych danych biegaczki (są tylko pliki strony). Dane biegów nie opuszczają telefonu. · source: https://developers.cloudflare.com/workers/versions-and-deployments/version-urls/ , https://www.cloudflare.com/plans/sase-zero-trust.md
- **Wersja produkcyjna zbudowana bez włączenia**: `wrangler versions upload` tworzy wersję, która nie dostaje ruchu, dopóki nie zrobi się `wrangler versions deploy`; `wrangler deploy` wdraża od razu. Plan: gałąź główna uruchamia workflow z `wrangler deploy`, podgląd to osobny `versions upload`. Uwaga: dla stron statycznych stopniowe wdrażanie (podział ruchu) może dać HTML z jednej wersji i pliki z innej, więc używamy tylko 100% na jedną wersję. · source: https://developers.cloudflare.com/workers/versions-and-deployments/gradual-deployments/
- **Osobna baza podglądu**: nie dotyczy, bo aplikacja nie ma bazy ani usługi danych (biegi w pamięci przeglądarki). Podgląd i produkcja nie mają wspólnych danych poza adresem strony, a przeglądarka trzyma dane osobno dla każdego adresu. · source: https://developers.cloudflare.com/workers/static-assets/ (strona statyczna bez bindingów)
- **Darmowy zapas, gdy właściciel odmówi płatnego planu**: cała aplikacja mieści się w planie darmowym (statyczne żądania bez limitu, 20 000 plików na wersję, 25 MiB na plik, 100 projektów Workers); Access do 50 użytkowników za 0 zł. Gdyby Cloudflare zażądał płatnego planu, dla jednej strony zostaje GitHub Pages (poza oceną: bez podglądów gałęzi). · source: https://developers.cloudflare.com/workers/platform/limits/ , https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/ , https://www.cloudflare.com/plans/sase-zero-trust.md

## Operational Story

- **Preview deploys**: `npx wrangler versions upload --preview-alias <nazwa-gałęzi>` uruchamia na życzenie workflow Factory (nie automat z integracji z gitem); wynik to adres `https://<alias>-dziennik-biegow.<subdomena-konta>.workers.dev`. Otwiera go tylko właściciel i zaproszone osoby po zalogowaniu kodem e-mail, gdy włączona jest polityka Access; bez niej adres jest publiczny (kod strony, bez danych).
- **Secrets**: `CLOUDFLARE_API_TOKEN` (token z uprawnieniem edycji Workers) i `CLOUDFLARE_ACCOUNT_ID` leżą w sekretach repo GitHub i w plikach poza repo na komputerze człowieka, które autopilot przekazuje do sekretów GitHub (`gh secret set`). Czyta je tylko krok wdrożenia workflow. Rotacja: nowy token w panelu Cloudflare i ponowne ustawienie sekretu; to decyzja człowieka. Aplikacja sama nie ma sekretów.
- **Rollback**: `npx wrangler rollback --yes` bez numeru wraca do poprzedniego wdrożenia (kilkanaście sekund); działa tylko, gdy były co najmniej dwa wdrożenia, do 100 ostatnich wersji, i gdy od tamtej wersji nie zmieniły się sekrety Workera (aplikacja ich nie ma). Flaga `--yes` i działanie bez interakcji w CI nie zostały sprawdzone w oficjalnej dokumentacji w tej sesji: do sprawdzenia przy pierwszym wdrożeniu (jeśli nie działa, `cofnięcie` zostaje `brak`, co dozwala wymaganie wersji próbnej). Migracji danych nie ma, więc cofnięcie nie zostawia śladów w danych; biegi w przeglądarce nie zależą od wersji kodu poza formatem zapisu (zmiana formatu wymaga w kodzie czytania starego).
- **Approval**: człowiek decyduje o: założeniu konta Cloudflare i tokenu, włączeniu polityki Access dla podglądu, publicznym adresie produkcji, rotacji tokenu. Agent bez pytania może uruchamiać testy i, po zgodzie z pierwszego „Wdrażamy”, wdrażać gałąź główną przez workflow oraz wysyłać podgląd.
- **Logs**: `npx wrangler deployments list` i `npx wrangler versions list` pokazują wdrożenia i wersje (tylko odczyt); log budowania i wdrożenia jest w przebiegu workflow (`gh run view --log`). Strona statyczna nie ma logów działania, a podglądy wersji nie mają ich wcale.

## Wdrożenie

Pola wybranego hostingu w kształcie `## Wdrożenie` z `CLAUDE.md` aplikacji (wartości po zgodzie człowieka przy pierwszym „Wdrażamy”; pliku workflow jeszcze nie ma, powstaje w kawałku wdrożenia):

- workflow: `.github/workflows/wdrozenie.yml` (uruchamiany wysłaniem na gałąź główną)
- krok wdrożenia: `Wdroz na Cloudflare`
- narzędzia z sekretami: `npx wrangler deploy`
- sekret: `gh secret set CLOUDFLARE_API_TOKEN` < `cloudflare-token`
- sekret: `gh secret set CLOUDFLARE_ACCOUNT_ID` < `cloudflare-konto`
- cofnięcie: `npx wrangler rollback --yes` (do sprawdzenia przy pierwszym wdrożeniu; inaczej `brak`)
- adres: `https://dziennik-biegow.<subdomena-konta>.workers.dev` (dokładny adres znany po rejestracji subdomeny konta Cloudflare)
- punkt zdrowia: ten sam adres (`/`): strona statyczna nie ma ustawień, których brak daje 503, więc sprawdzenie kodu 200 strony głównej zastępuje punkt zdrowia
- kopia: brak
- przywrócenie: brak
- przeniesienie: brak
- porównanie: brak
- publikacja: osobna produkcja (Cloudflare), bez pola `miejsce kopii`, bo serwer nie trzyma żadnych danych

Jednorazowe ustawienia konta: rejestracja subdomeny `workers.dev` w koncie Cloudflare (panel, Workers & Pages), token API z uprawnieniem edycji Workers, włączenie polityki Access „Cloudflare Workers Preview URLs” dla podglądu.

## Polecenia na serwerze

- brak

## Sprawy odłożone

- Podgląd wersji jest publiczny, dopóki w koncie Cloudflare nie włączy się ochrony podglądu (Access); skutek: obcy z adresem zobaczy kod strony bez żadnych danych biegaczki. Wpis w rejestrze ograniczeń `context/foundation/limitations.md` (kategoria A, termin: przed produkcją).
- Cofanie wersji bez interakcji (`--yes`) i wersja `wrangler` do przypięcia w `package.json` do sprawdzenia przy szkielecie i pierwszym wdrożeniu.

## Risk Register

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| Podgląd wersji publiczny przed włączeniem Access | M | L (kod bez danych) | Włączyć politykę „Cloudflare Workers Preview URLs” przy zakładaniu konta; nie wysyłać podglądu przed włączeniem. |
| Wyciek tokenu Cloudflare (repo, logi) | L | H | Token tylko w sekretach GitHub, uprawnienie tylko edycji Workers tego konta; hook gitleaks z `verify`; rotacja po podejrzeniu. |
| Stopniowe wdrażanie stron statycznych daje 404 (HTML z jednej wersji, pliki z innej) | L | M | Tylko `wrangler deploy` (100% na jedną wersję); nie używać `versions deploy` z podziałem ruchu. |
| Przejście Pages → Workers: podpowiedź `cloudflare-pages` w `tech-stack.md` nie zgadza się z wyborem | M | L | Wybrano Workers; przy szkielecie dodać `wrangler.jsonc` z `assets.directory` i nazwą Workera, bez `main`. |
| Zmiana funkcji Cloudflare (podglądy w becie, `wrangler preview`, wersje wranglera) | M | L | Przypiąć wersję `wrangler` w `package.json`; użyć tylko `versions upload` z aliasem (funkcja ogólnie dostępna), nie `wrangler preview`. |
| Rollback nie działa bez interakcji albo przy zmienionych sekretach | M | M | Sprawdzić `wrangler rollback --yes` przy pierwszym wdrożeniu; w razie porażki ponowne wdrożenie poprzedniego commita (`git revert` i wysłanie). |
| Biegi giną przy wyczyszczeniu danych przeglądarki albo zmianie telefonu | M | M | Zapisane w PRD jako świadome ograniczenie; kopia na serwerze poza zakresem (bez kont). |
| Podgląd i produkcja pod różnymi adresami: przeglądarka trzyma dane osobno | H | L | Oczekiwane; podgląd to osobny, pusty dziennik, nie dotyka biegów z produkcji. |
| Integracja Cloudflare z gitem publikuje inne gałęzie (wymaganie wersji próbnej) | L | M | Nie łączyć repo z Workers Builds ani Pages; publikuje tylko workflow GitHub Actions. |

## Getting Started

1. Lokalnie (bez konta): `npm ci`, potem statyczny podgląd na porcie 4173 i `npm test`; szkielet dodaje `wrangler.jsonc` z `name: "dziennik-biegow"` i `assets.directory` wskazującym folder ze stroną, bez `main`.
2. Przy szkielecie przypiąć wersję `wrangler` w `devDependencies` (dokładna wersja z `npm view wrangler version` w dniu szkieletu) i sprawdzić `npx wrangler deploy --dry-run`: czy konfiguracja bez `main` jest przyjmowana w tej wersji.
3. Przy pierwszym „Wdrażamy”, po zgodzie człowieka: założyć darmowe konto Cloudflare, zarejestrować subdomenę `workers.dev`, utworzyć token (edycja Workers), zalogować `npx wrangler login` i sprawdzić `npx wrangler whoami`; człowiek robi to w zwykłym terminalu.
4. Włączyć w panelu Cloudflare Access dla podglądów wersji (polityka „Cloudflare Workers Preview URLs”), zanim powstanie pierwszy podgląd.
5. Dodać `.github/workflows/wdrozenie.yml` (wysłanie na gałąź główną: testy, potem `npx wrangler deploy`), odpytać adres `curl -fsS --retry 5 <adres>`, sprawdzić `npx wrangler rollback --yes` na drugim wdrożeniu.
