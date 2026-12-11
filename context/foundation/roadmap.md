---
project: Dziennik biegów
version: 1
status: draft
created: 2026-12-11
updated: 2026-12-11
prd_version: 1
---

# Roadmap: Dziennik biegów

> Derived from `context/foundation/prd.md` (v1). Items in dependency order; the table is the index. Opis „Co zbuduję” nie ma części „Pierwsza wersja i następne kawałki”, więc roadmapa ma jedną pozycję: pierwszą wersję z opisu. Wdrożenia nie ma wśród pozycji: hosting jest opisany w `context/foundation/infrastructure.md`, a wdrożenie robi pierwsze „Wdrażamy” nad działającą aplikacją. Sprawy bezpieczeństwa i odłożone zostają w rejestrze `context/foundation/limitations.md` (D-001 przed produkcją, D-002 przy kawałku wdrożenia).

## At a glance

| ID   | Change ID                 | Outcome (user can …)                                                                                     | Prerequisites | PRD refs                                   | Status |
| ---- | ------------------------- | -------------------------------------------------------------------------------------------------------- | ------------- | ------------------------------------------ | ------ |
| S-01 | pierwsza-wersja-dziennika | user can wpisać bieg (data, dystans, czas), zobaczyć go na liście z tempem i sumę kilometrów tygodnia | —             | US-01, US-02, FR-001, FR-002, FR-003, FR-004 | ready  |

## Foundations

Brak. Szkielet (strona z prototypu w `public/index.html`, serwer podglądu, polecenie `npm run verify`, testy ekranu w dwóch rozdzielczościach) jest już gotowy, a PRD nie wymaga niczego więcej przed pierwszym kawałkiem.

## Slices

### S-01: Wpis biegu, tempo i suma tygodnia

- **Outcome:** user can wpisać bieg (datę, dystans w km i czas), zobaczyć go na liście z tempem na kilometr, zobaczyć sumę kilometrów bieżącego tygodnia (poniedziałek–niedziela) i znaleźć zapisane biegi po ponownym otwarciu aplikacji na tym samym telefonie.
- **Change ID:** pierwsza-wersja-dziennika
- **PRD refs:** US-01, US-02, FR-001, FR-002, FR-003, FR-004 (oraz NFR: układ bez przewijania w poziomie w 1280×800 i 390×844, bez kont, bez kosztów, dane tylko w telefonie)
- **Potrzebuje:** nic
- **Prerequisites:** —
- **Parallel with:** —
- **Blockers:** —
- **Unknowns:** —
- **Risk:** Pierwszy i jedyny kawałek, bo opis nie ma następnych; fazy w kolejności US-01 (wpis, tempo 5:30 dla 5,2 km w 28:36, zapis w przeglądarce, komunikaty o błędach, ekran z `context/foundation/prototyp/prototyp.html?state=glowny` — prototyp ma jeden ekran i parametru nie czyta) i US-02 (suma tygodnia 23,5 km dla 5,2 + 8 + 10,3 km, daty z bieżącego tygodnia); kawałek kończy się wraz z PRD, a pomyłka w tempie albo sumie jest głównym ryzykiem, więc obliczenia mają osobne testy w Node.js.
- **Status:** ready

## Done

(Empty on first generation; `/archive` appends entries.)
