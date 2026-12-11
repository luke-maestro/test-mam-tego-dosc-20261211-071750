---
project: Dziennik biegów
version: 1
status: draft
created: 2026-12-11
context_type: greenfield
product_type: web-app
target_scale:
  users: small
  qps: "< 1 (jedna osoba, ok. 4 wpisy tygodniowo)"
  data_volume: "setki wpisów (ok. 200 biegów rocznie)"
---

# PRD: Dziennik biegów

Źródło: zaakceptowany opis „Co zbuduję” (`context/foundation/co-zbuduje.md`) i zaakceptowany prototyp (`context/foundation/prototyp/prototyp.html`, sha256 `10b6240687becad14c288d807fa3d46a1dd1602b929c5fd6a3c7d7b42b581487`, akceptacja w `context/foundation/prototyp/akceptacja.md`). PRD niczego nie dodaje ponad nie.

## Vision & Problem Statement

Biegaczka zapisuje biegi w notatkach telefonu i co niedzielę sumuje tydzień na kalkulatorze: „często się mylę”. Notatka ma tylko dystans i czas, więc tempo trzeba liczyć ręcznie, a suma tygodnia wychodzi źle, bo biegi z notatek sumuje ręcznie. Biega cztery razy w tygodniu.

Istniejące rozwiązania nie wystarczają: arkusz w telefonie jest za mały, a „formuła rozjeżdża się przy wpisywaniu”; aplikacja do biegania, którą próbowała (nazwa z opisu właściciela), „chce zegarka i konta, a ja chcę tylko wpisać trzy liczby”. Cel: biegaczka przestaje liczyć tempo i sumę tygodnia ręcznie, a aplikacja nie może pomylić sumy.

## User & Persona

Jedna biegaczka na swoim telefonie. Biega sama i wpisuje bieg zaraz po biegu: podaje datę, dystans i czas, a potem chce zobaczyć tempo na kilometr i, w niedzielę, ile przebiegła w tym tygodniu.

## Success Criteria

### Primary

- Biegaczka po wpisaniu daty, dystansu i czasu widzi tempo na kilometr bez liczenia; dla biegu 5,2 km w 28:36 jest to 5:30 min/km.
- Biegaczka widzi sumę kilometrów bieżącego tygodnia bez liczenia; dla biegów 5,2 km, 8 km i 10,3 km z jednego tygodnia jest to 23,5 km.

### Secondary

- Bieg wpisuje się tylko trzema polami (data, dystans, czas), bez konta i bez zegarka.

### Guardrails

- Aplikacja nie może pomylić sumy tygodnia ani tempa.
- Biegi nie opuszczają telefonu biegaczki; nikt inny ich nie ogląda.
- Bez kont i bez logowania.
- Nic nie kosztuje: aplikacja nie używa płatnych usług.
- Wygląd jak w zaakceptowanym prototypie: ciemne tło i duże liczby.

### Scenariusz pierwszej wersji

Factory sprawdza każdy krok sama przed scaleniem każdego kawałka; każdy krok ma odpowiedź tak albo nie. Aplikacja ma ekrany oglądane w przeglądarce, więc każdy krok sprawdza test w przeglądarce w Chromium w dwóch rozdzielczościach: komputera 1280×800 i telefonu 390×844. Żaden krok nie zależy od usługi z zewnątrz ani nie wymaga danych niewidocznych w aplikacji.

1. Biegaczka po biegu wpisuje datę, dystans 5,2 km i czas 28:36 i widzi bieg na liście z tempem 5:30 min/km.
   - Sprawdzenie: test w przeglądarce w Chromium w rozdzielczości 1280×800 i 390×844 wpisuje bieg 5,2 km w 28:36 i widzi na liście tempo 5:30 min/km; w obu rozdzielczościach nie ma przewijania w poziomie, a pola formularza, przycisk „Zapisz bieg” i wiersz listy z tempem są widoczne i klikalne.
2. W niedzielę biegaczka widzi sumę kilometrów tego tygodnia.
   - Sprawdzenie: test w przeglądarce w Chromium w rozdzielczości 1280×800 i 390×844 wpisuje trzy biegi z jednego tygodnia (5,2 km, 8 km i 10,3 km; daty z bieżącego tygodnia od poniedziałku do niedzieli) i widzi sumę tygodnia 23,5 km; w obu rozdzielczościach nie ma przewijania w poziomie, a karta z sumą, pola formularza i przycisk „Zapisz bieg” są widoczne i klikalne.

## User Stories

### US-01: Biegaczka zapisuje bieg i widzi tempo

- **Given** biegaczka po biegu, na telefonie, bez konta i bez logowania
- **When** wpisuje datę, dystans 5,2 km i czas 28:36 i zapisuje bieg
- **Then** widzi bieg na liście z tempem 5:30 min/km

### US-02: Biegaczka widzi sumę kilometrów tygodnia

- **Given** trzy biegi zapisane w jednym tygodniu (5,2 km, 8 km i 10,3 km)
- **When** w niedzielę patrzy na aplikację
- **Then** widzi sumę kilometrów tego tygodnia: 23,5 km

## Functional Requirements

Ekran pierwszej wersji (z zaakceptowanego prototypu): jedna strona, od góry: nagłówek „Dziennik biegów”; karta „Ten tydzień (pon–niedz)” z sumą kilometrów dużą liczbą; karta z formularzem (data, dystans w km, czas w formacie mm:ss albo g:mm:ss, przycisk „Zapisz bieg”); karta z listą biegów. Stany: data w formularzu jest domyślnie dzisiejsza; po zapisaniu bieg trafia na listę, pola dystansu i czasu się czyszczą, a suma i lista odświeżają; lista jest od najnowszej daty; przy pustej dacie, niepoprawnym dystansie albo czasie pod formularzem pojawia się komunikat („Podaj datę.”, „Podaj dystans w km, np. 5,2.”, „Podaj czas, np. 28:36.”), a bieg się nie zapisuje; dystans przyjmuje przecinek. Wygląd: ciemne tło, duże liczby (tempo i suma największe), pomarańczowy przycisk. Zmyślone biegi i dopisek „Prototyp: dane są zmyślone…” są tylko w prototypie, nie w pierwszej wersji.

- FR-001: Biegaczka może wpisać bieg: datę, dystans w km i czas. Priority: must-have
- FR-002: Biegaczka widzi zapisane biegi na liście, każdy z dystansem, datą, czasem i tempem na kilometr. Priority: must-have
- FR-003: Biegaczka widzi sumę kilometrów bieżącego tygodnia (od poniedziałku do niedzieli). Priority: must-have
- FR-004: Zapisane biegi zostają po zamknięciu i ponownym otwarciu aplikacji na tym samym telefonie. Priority: must-have

## Non-Functional Requirements

- Biegi nie opuszczają telefonu biegaczki: żadne dane biegów nie są wysyłane poza jej telefon.
- Aplikacja działa bez konta i bez logowania.
- Układ strony na ekranie telefonu 390×844 i komputera 1280×800 nie wymaga przewijania w poziomie, a elementy formularza, sumy i listy są widoczne i klikalne.
- Aplikacja nie ma kosztów: żadnej płatnej usługi.

## Business Logic

Tempo biegu to czas podzielony przez dystans, pokazany w minutach i sekundach na kilometr, a suma tygodnia to suma dystansów biegów od poniedziałku do niedzieli.

Wejście: data, dystans w km i czas biegu, wpisane przez biegaczkę. Wynik: tempo każdego biegu w min/km (zaokrąglone do pełnej sekundy, np. 28:36 na 5,2 km daje 5:30) i suma kilometrów biegów z bieżącego tygodnia (np. 5,2 + 8 + 10,3 = 23,5 km). Biegaczka widzi tempo na liście przy każdym biegu, a sumę na górze strony.

## Access Control

Single user; no auth; data lives on-device only. Biegi są zapisane tylko na telefonie biegaczki, więc wyczyszczenie danych przeglądarki albo zmiana telefonu gubi biegi.

## Non-Goals

- Konta i logowanie: „Bez kont i bez logowania.” — poza pierwszą wersją z woli właściciela.
- Przenoszenie starych biegów z notatek: stare biegi zostają w notatkach, nowe biegaczka wpisuje od pierwszego dnia.
- Zachowanie biegów po wyczyszczeniu danych przeglądarki albo zmianie telefonu: biegi są tylko na tym telefonie, bo nie ma kont.

## Open Questions

None.
