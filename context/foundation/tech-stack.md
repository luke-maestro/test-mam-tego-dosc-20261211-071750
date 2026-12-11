---
starter_id: prototyp
project_name: dziennik-biegow
hints:
  language_family: js
  team_size: solo
  deployment_target: cloudflare-pages
  ci_provider: github-actions
  ci_default_flow: auto-deploy-on-merge
  bootstrapper_confidence: best-effort
  path_taken: standard
  quality_override: false
  self_check_answers: null
  has_auth: false
  has_payments: false
  has_realtime: false
  has_ai: false
  has_background_jobs: false
---

## Why this stack

Dziennik biegów to jedna strona z trzema polami, listą i dwoma prostymi obliczeniami (tempo i suma tygodnia), dla jednej biegaczki na jej telefonie, bez kont, bez serwera aplikacji i bez bazy: biegi zostają w pamięci przeglądarki telefonu, więc nic nie wychodzi poza jej telefon i nic nie kosztuje. Dlatego zostajemy przy technologii zaakceptowanego prototypu: zwykłej stronie HTML, CSS i JavaScript bez budowania, bo pasuje do całego projektu, a platforma z serwerem i budowaniem wniosłaby części, których PRD nie potrzebuje. Wygląd (ciemne tło, duże liczby, pomarańczowy przycisk) buduje własny, krótki arkusz stylów prototypu, więc biblioteki wyglądu nie dodajemy: na jeden ekran ona niczego nie poprawia. Język projektu to JavaScript, a klient testów przeglądarkowych jest w tym samym języku.

## Narzędzie testów

Ekrany w przeglądarce: Playwright w wersji 1.65.0 (pakiet projektu ma dokładnie tę wersję), klient w JavaScripcie, Chromium. Każdy krok scenariusza pierwszej wersji (są dwa, więc mała aplikacja) sprawdza test w dwóch rozdzielczościach: komputera 1280×800 i telefonu 390×844, bez względu na to, jakie urządzenia nazywa opis. W obu sprawdza układ: brak przewijania w poziomie oraz widoczne i klikalne elementy kroku. Uruchamiany wprost, bez `docker run`, w kontenerze projektu z obrazu `factory-projekt:v1.65.0-1`, zbudowanego z `mcr.microsoft.com/playwright:v1.65.0-noble@sha256:6e3fb709361521eb27161606e6da6d2674e5e89fa16516cb37d6fdd91372273d` (Chromium tej wersji, Node.js z menedżerem pakietów, python3 i pip), bez roota.

Obliczenia (tempo, suma tygodnia, odczyt czasu) sprawdzają testy w Node.js bez przeglądarki, wbudowanym uruchamianiem testów Node.js.

## Usługi zewnętrzne

Brak. Aplikacja nie używa żadnej usługi z zewnątrz, konta ani klucza; nie ma też płatnego planu.
