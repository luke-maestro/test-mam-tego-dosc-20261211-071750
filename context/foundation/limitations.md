# Limitations

Rejestr ograniczeń aplikacji: sprawy odłożone i sprawy bezpieczeństwa z terminem.

## D-001 Ograniczenie: Podgląd wersji bez ochrony przed produkcją
- Co odłożone: podgląd wersji na adresie `workers.dev` jest publiczny, dopóki w koncie hostingu nie włączy się ochrony podglądu (Access); skutek: osoba z adresem zobaczy kod strony (bez żadnych danych biegaczki, bo biegi zostają w jej przeglądarce). Plan i kroki: `context/foundation/infrastructure.md`.
- Kategoria: A
- Termin: przed produkcją
