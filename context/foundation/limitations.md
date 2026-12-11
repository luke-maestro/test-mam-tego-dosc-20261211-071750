# Limitations

Rejestr ograniczeń aplikacji: sprawy odłożone i sprawy bezpieczeństwa z terminem.

## D-001 Ograniczenie: Podgląd wersji bez ochrony przed produkcją
- Co odłożone: podgląd wersji na adresie `workers.dev` jest publiczny, dopóki w koncie hostingu nie włączy się ochrony podglądu (Access); skutek: osoba z adresem zobaczy kod strony (bez żadnych danych biegaczki, bo biegi zostają w jej przeglądarce). Plan i kroki: `context/foundation/infrastructure.md`.
- Kategoria: A
- Termin: przed produkcją

## D-002 Ograniczenie: Wersja wranglera nieprzypięta do wdrożenia
- Co odłożone: pakiet `wrangler` (narzędzie hostingu) nie jest w `package.json`, żeby instalacja i polecenie sprawdzające nie ciągnęły go bez potrzeby; konfiguracja `wrangler.jsonc` jest sprawdzona próbnym uruchomieniem na wersji 4.173.1 (bez `main`, przyjęta). Skutek: do pierwszego wdrożenia wersja narzędzia nie jest przypięta.
- Kiedy wrócić: kawałek wdrożenia dodaje `.github/workflows/wdrozenie.yml`, więc ma przypiąć `wrangler` w `devDependencies` w `package.json` (dokładna wersja z `npm view wrangler version` w dniu wdrożenia) i sprawdzić `npx wrangler deploy --dry-run`.
