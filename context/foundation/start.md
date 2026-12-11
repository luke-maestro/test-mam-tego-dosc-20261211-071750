# Start projektu: dziennik-biegow

## Zgody

- czas: 2026-12-11 07:19 · kto: człowiek · zgoda: github · czego dotyczy: repo https://github.com/luke-maestro/test-mam-tego-dosc-20261211-071750.git (origin folderu) na GitHubie i wysłanie kodu na końcu startu · odpowiedź: „Akceptuję i buduj”
- czas: 2026-12-11 07:19 · kto: człowiek · zgoda: zabezpieczenia · czego dotyczy: domyślne zabezpieczenia projektu (hooki w .claude/settings.json) · odpowiedź: „Akceptuję i buduj”

## Opis właściciela

> „Chcę prostą aplikację do zapisywania moich biegów.”
> „Niech się nazywa Dziennik biegów.”
> „Po biegu wpisuję datę, dystans i czas, a aplikacja pokazuje tempo na kilometr i ile przebiegłam w tym tygodniu.”
> „Biegam sama i wpisuję to na telefonie zaraz po biegu.”
> „Dziś zapisuję biegi w notatkach w telefonie i co niedzielę sumuję tydzień na kalkulatorze, często się mylę.”
> „Próbowałam Stravy, ale chce zegarka i konta, a ja chcę tylko wpisać trzy liczby.”
> „Bez kont i bez logowania.”
> „Ma wyglądać jak Strava: ciemne tło i duże liczby.”

Opis Maestro:

Nazwa: „Dziennik biegów”
Przykład: biegaczka po biegu wpisuje datę, dystans i czas i widzi tempo na kilometr, a w niedzielę widzi sumę kilometrów tygodnia.
Kto i na czym: jedna biegaczka na swoim telefonie, zaraz po biegu.
Co dziś boli: biegi w notatkach telefonu i suma tygodnia liczona na kalkulatorze, „często się mylę”.
Czego próbowałeś: Strava, która chce zegarka i konta.
Czego nie wolno: bez kont i bez logowania.

Pytania podważające i odpowiedzi człowieka:
- „Czy nie wystarczy arkusz w telefonie z formułą sumy?” — „Próbowałam, na telefonie arkusz jest za mały i formuła rozjeżdża się przy wpisywaniu.”
- „Jak często biegasz?” — „Cztery razy w tygodniu.”

**Problem.** Biegaczka zapisuje biegi w notatkach telefonu i co niedzielę sumuje tydzień na kalkulatorze: „często się mylę”.

| Problem | Przyczyna | Dowód | Czym załatwiona |
|---|---|---|---|
| Nie zna tempa biegu | Notatka ma tylko dystans i czas, a tempo trzeba liczyć ręcznie | „aplikacja pokazuje tempo na kilometr” | krok 1 |
| Suma tygodnia wychodzi źle | Biegi z notatek sumuje ręcznie na kalkulatorze | „co niedzielę sumuję tydzień na kalkulatorze, często się mylę” | krok 2 |

**Przykład.**
1. Biegaczka po biegu wpisuje datę, dystans 5,2 km i czas 28:36 i widzi bieg na liście z tempem 5:30 min/km.
   - Sprawdzenie: test wpisuje bieg 5,2 km w 28:36 i widzi na liście tempo 5:30 min/km.
2. W niedzielę biegaczka widzi sumę kilometrów tego tygodnia.
   - Sprawdzenie: test wpisuje trzy biegi z jednego tygodnia (5,2 km, 8 km i 10,3 km) i widzi sumę tygodnia 23,5 km.

**Po co w strategii.** Biegaczka przestaje liczyć tempo i sumę tygodnia ręcznie; aplikacja nie może pomylić sumy.

**Czego nie zbuduję.**
- Kont i logowania: „Bez kont i bez logowania.” — poza pierwszą wersją z woli człowieka.

**Czego nie wiem.**
- nic

**Granice.** Biegi są tylko biegaczki; nikt inny ich nie ogląda.

**Kogo dotyczy.** Jedna biegaczka na swoim telefonie. Problem u użytkownika: tak — „co niedzielę sumuję tydzień na kalkulatorze, często się mylę”. Gdzie zmiana nie działa: plik — nie działa, bo biegi zostają w przeglądarce telefonu; baza lokalna — nie działa, bo aplikacja jest bez bazy; baza w usłudze zewnętrznej — nie działa, bo aplikacja jest bez bazy; komputer właściciela — nie działa, bo biegaczka wpisuje biegi na telefonie; serwer — działa; hosting — działa; sklep — nie działa, bo aplikacja nie idzie do sklepu z aplikacjami; strona — działa; terminal — nie działa, bo biegaczka nie używa terminala; rozszerzenie przeglądarki — nie działa, bo to nie jest rozszerzenie przeglądarki; nowa — działa; przejęta — nie działa, bo to nowa aplikacja, a nie przejęty projekt; laboratorium — nie działa, bo to aplikacja człowieka, a nie laboratorium.

## Pytania do człowieka

- rodzaj: zakres · krok: akceptacja · pytanie: akceptacja opisu „Co zbuduję”: Opis „Dziennik biegów” jest gotowy do akceptacji: zbuduję jedną prostą stronę na telefon, z ciemnym tłem i dużymi liczbami, która po wpisaniu daty, dystansu i czasu pokazuje tempo na kilometr i sumę kilometrów tygodnia. Nic jeszcze nie jest zapisane w repo. Co zmieniła Factory: - Przed pierwszą częścią: zamiast Twoich linii tematów i pytań podważających jest nagłówek „Co zbuduję: Dziennik biegów”. Same słowa i odpowiedzi zostają zapisane osobno. - Problem: dodałem trzeci wiersz tabeli, że kont i logowania nie budujemy, bo napisałaś „Bez kont i bez logowania.”. - Granice: zamiast „nikt inny ich nie ogląda” jest, co zainstaluję (Node.js i Playwright, bez administratora), że nic nie kosztuje i że biegi nie wychodzą z Twojej przeglądarki. To samo znaczy, że nikt inny ich nie widzi. - Istniejące dane: dodała Factory. Stare biegi z notatek zostają w notatkach, nowe wpisujesz od pierwszego dnia. - Czy warto to budować: dodała Factory. Wykonalność niskie: jedna strona z trzema polami i dwoma prostymi obliczeniami. - Ograniczenia: dodała Factory. Biegi są tylko w przeglądarce telefonu, więc wyczyszczenie jej danych albo zmiana telefonu je gubi. Tydzień liczy od poniedziałku do niedzieli. Wygląd jak w Stravie. - W czym zbuduję i co zainstaluję: dodała Factory. Zwykła strona bez serwera aplikacji i bez bazy; testy w Node.js i w Playwright, w dwóch rozdzielczościach (telefon i komputer). - Potrzebne zgody: dodała Factory (niżej). Rozstrzygnęła sama: że tydzień biegnie od poniedziałku do niedzieli, że stare biegi z notatek nie są przenoszone i że biblioteki wyglądu nie ma, bo to jeden prosty ekran. Nie zbuduję: kont i logowania, bo „Bez kont i bez logowania.”. Zgody: - prywatne repo na GitHubie i wysyłka kodu na końcu startu - domyślne zabezpieczenia projektu sha256: 507e35f4b5f8f25ef2f1829d09dd435bdb539e0212166193c44e57b2fbd841b0 Gotowe odpowiedzi: Akceptuję i buduj (klucz: buduj) Akceptuję, zbuduj później (klucz: pozniej) (odpowiedź człowieka: „Akceptuję i buduj”) · rekomendacja: akceptacja · wybór: rekomendacja · rozstrzygnął: człowiek · granica: 20 pytaj mnie (jak wiersz 3)
- rodzaj: zakres · krok: prototyp · pytanie: akceptacja prototypu context/foundation/prototyp: pytanie z linkiem https://claude.ai/artifact/7d2c4e91-3b6a-4f08-9c1e-5a8b2f6d0e47: prototyp „Dziennika biegów” z listą różnic od gotowej aplikacji (dane zmyślone i znikają po odświeżeniu; biegi w gotowej aplikacji zostają w przeglądarce telefonu; testów jeszcze nie ma) i odpowiedziami opublikuj / popraw / zostaw; „opublikuj” to też zgoda na instalację Node.js i Playwright (odpowiedź człowieka: „opublikuj”) · rekomendacja: opublikuj · wybór: rekomendacja · rozstrzygnął: człowiek · granica: 20 pytaj mnie (jak wiersz 3)
- rodzaj: zakres · krok: prd · pytanie: czy ekran i stany pierwszej wersji (domyślna dzisiejsza data, komunikaty o błędach pod formularzem, lista od najnowszego biegu, tempo zaokrąglone do pełnej sekundy) biorę z zaakceptowanego prototypu, skoro opis ich nie opisuje (widoczne) · rekomendacja: tak, z prototypu, bez zmyślonych biegów i dopisku „Prototyp” · wybór: rekomendacja · rozstrzygnął: agent
- rodzaj: inne · krok: prd · pytanie: jaki priorytet mają cztery wymagania PRD (wpis biegu, lista z tempem, suma tygodnia, zachowanie biegów po ponownym otwarciu), skoro opis ich nie ustala (widoczne) · rekomendacja: wszystkie must-have, bo każde wynika z kroku przykładu albo ograniczenia z opisu · wybór: rekomendacja · rozstrzygnął: agent
- rodzaj: inne · krok: prd · pytanie: jakie daty ma mieć test sumy tygodnia (krok 2), skoro suma dotyczy bieżącego tygodnia (technika) · rekomendacja: trzy daty z bieżącego tygodnia od poniedziałku do niedzieli, niezależnie od dnia, w którym biegnie test · wybór: rekomendacja · rozstrzygnął: agent
- rodzaj: inne · krok: technologia · pytanie: czy zostajemy przy technologii zaakceptowanego prototypu (strona HTML, CSS i JavaScript bez budowania), skoro pasuje do całego projektu: jedna strona, bez serwera aplikacji, bez bazy, bez kont · rekomendacja: tak, zostajemy; platforma z serwerem i budowaniem wniosłaby części, których PRD nie potrzebuje · wybór: rekomendacja · rozstrzygnął: agent
- rodzaj: inne · krok: technologia · pytanie: czy dodajemy bibliotekę wyglądu, skoro opis wprost mówi „bez biblioteki wyglądu (jeden prosty ekran)” · rekomendacja: nie, wygląd z prototypu (ciemne tło, duże liczby, pomarańczowy przycisk) buduje własny arkusz stylów · wybór: rekomendacja · rozstrzygnął: agent
- rodzaj: inne · krok: technologia · pytanie: w jakim języku piszemy klienta testów przeglądarkowych Playwright 1.65.0 i testy obliczeń · rekomendacja: w JavaScripcie, razem z językiem projektu, testy obliczeń w Node.js · wybór: rekomendacja · rozstrzygnął: agent
- rodzaj: inne · krok: infrastruktura · pytanie: kto otwiera aplikację i jej podglądy, skoro opis mówi, że biega sama na swoim telefonie (widoczne) · rekomendacja: biegaczka na telefonie poza siecią prywatną, więc potrzebny jest zwykły adres w internecie, a podgląd zmian tylko dla właściciela i zaproszonych osób · wybór: rekomendacja · rozstrzygnął: agent
- rodzaj: inne · krok: infrastruktura · pytanie: gdzie ma działać aplikacja, skoro serwer Factory nie jest domyślnym wyborem, a strona jest statyczna i ma mieć podgląd zmian (widoczne) · rekomendacja: Cloudflare Workers z plikami statycznymi, plan darmowy, bez bazy i bez serwera aplikacji; Pages odpada, bo Cloudflare kieruje nowe projekty do Workers · wybór: rekomendacja · rozstrzygnął: agent
- rodzaj: inne · krok: infrastruktura · pytanie: czy produkcja ma być chroniona logowaniem, skoro opis mówi „bez kont i bez logowania”, a biegi zostają w przeglądarce telefonu (widoczne) · rekomendacja: nie; produkcja jest publiczna bez logowania (na serwerze są tylko pliki strony, żadnych biegów), a chroniony jest tylko podgląd zmian · wybór: rekomendacja · rozstrzygnął: agent
- rodzaj: inne · krok: infrastruktura · pytanie: czy do startu szkieletu potrzebne jest jakiekolwiek konto, skoro tryb lokalny jest mocno preferowany (technika) · rekomendacja: nie; szkielet i polecenie sprawdzające działają lokalnie bez kont, konto hostingu jest potrzebne dopiero do wdrożenia · wybór: rekomendacja · rozstrzygnął: agent
- rodzaj: inne · krok: szkielet · pytanie: czym serwować stronę lokalnie i w podglądzie Factory, skoro opis nie wymaga serwera aplikacji (technika) · rekomendacja: własny, krótki serwer plików statycznych w Node.js bez zależności (`scripts/serwer.mjs`), który bierze port z `PORT` (domyślnie 4173) i adres z `HOST` (domyślnie tylko `127.0.0.1`); gotowy pakiet serwera dodałby zależność bez potrzeby · wybór: rekomendacja · rozstrzygnął: agent
- rodzaj: inne · krok: szkielet · pytanie: czy zostawić stronę prototypu bez zmian jako szkielet, skoro ma zmyślone biegi i dopisek „Prototyp” (widoczne) · rekomendacja: tak, kopia bajt w bajt do `public/index.html` (suma z `akceptacja.md`); zmyślone biegi, zapis w przeglądarce i obliczenia wydzielone do testów wprowadzają kawałki roadmapy · wybór: rekomendacja · rozstrzygnął: agent
- rodzaj: inne · krok: szkielet · pytanie: czy dodać do projektu `wrangler` i workflow wdrożenia w szkielecie, skoro hosting jest wybrany, a konta jeszcze nie ma (technika) · rekomendacja: nie; dodaje się tylko `wrangler.jsonc` (sprawdzony próbnym uruchomieniem), a pakiet i workflow dodaje kawałek wdrożenia po pierwszym „Wdrażamy”; sprawa zapisana w rejestrze ograniczeń jako D-002 · wybór: rekomendacja · rozstrzygnął: agent
- rodzaj: inne · krok: szkielet · pytanie: jakie polecenie wpisać do `## Testy w CI`, skoro aplikacja nie ma usług lokalnych (technika) · rekomendacja: `npm run test:uslugi`, które uruchamia pliki `test/uslugi/*.test.mjs` i dziś kończy się kodem 0 z komunikatem, że ich nie ma; sekcji `## Usługi testów` nie ma, bo nie ma usług · wybór: rekomendacja · rozstrzygnął: agent
- rodzaj: inne · krok: roadmapa · pytanie: na ile kawałków dzielimy pierwszą wersję, skoro opis nie ma części „Pierwsza wersja i następne kawałki” (technika) · rekomendacja: jeden kawałek (pierwsza wersja z opisu) z dwiema fazami, US-01 i US-02, bo między krokami nie ma punktu, w którym budowa musiałaby stanąć · wybór: rekomendacja · rozstrzygnął: agent
- rodzaj: inne · krok: roadmapa · pytanie: czy roadmapa ma pozycję wdrożenia i czy sprawy D-001 (ochrona podglądu) i D-002 (wersja narzędzia wdrożenia) wchodzą do Prerequisites kawałka, skoro wdrożenie robi pierwsze „Wdrażamy” (technika) · rekomendacja: nie; roadmapa nie ma pozycji wdrożenia, a D-001 i D-002 zostają w rejestrze ograniczeń bez zmian, bo czyta je krok przygotowania wdrożenia; wpisanie ich do Prerequisites zablokowałoby budowę, która jest lokalna · wybór: rekomendacja · rozstrzygnął: agent
- rodzaj: inne · krok: plan-testow · pytanie: ile ryzyk i na jakich warstwach ma mieć plan testów, skoro aplikacja ma jeden kawałek i dwa obliczenia (technika) · rekomendacja: siedem ryzyk (tempo, suma tygodnia, zapis po ponownym otwarciu, błędny wpis, ekran i zgodność z prototypem, uszkodzony zapis i wpis jako kod, wyciek danych); obliczenia w testach Node.js, przeglądarka tylko dla zapisu, układu, prototypu i ruchu sieciowego · wybór: rekomendacja · rozstrzygnął: agent
- rodzaj: inne · krok: plan-testow · pytanie: czy testy układu w przeglądarce biegną w dwóch rozdzielczościach, skoro aplikacja jest mała (technika) · rekomendacja: tak, Chromium w 1280×800 i 390×844 w obu krokach scenariusza, jak w PRD i `tech-stack.md` · wybór: rekomendacja · rozstrzygnął: agent

## Decyzje bez podstawy

## Wymagania komputera

- git: `git --version` → 2.43.0 · wynik: spełnione
- python3: `python3 --version` → 3.12.3 · wynik: spełnione
- gitleaks: `gitleaks version` → 8.30.1 · wynik: spełnione
- mise: `mise --version` → 2026.11.4 · wynik: spełnione
- Node.js 24.24.0 (program języka projektu, razem z menedżerem pakietów npm; zapisany w `mise.toml`): `mise registry node` → core:node (bez roota), `mise latest node@24` → 24.24.0, `mise ls --installed node` → 24.24.0 jest już zainstalowany · wynik: spełnione
- Playwright 1.65.0 z Chromium (testy ekranu w 1280×800 i 390×844, w kontenerze projektu bez roota): `PLAYWRIGHT_BROWSERS_PATH=/ms-playwright`, `ls /ms-playwright` → chromium-1254 i chromium_headless_shell-1254 są; pakiet Playwrighta 1.65.0 dodaje krok szkielet do projektu, zgodność wersji przeglądarki z pakietem sprawdzi pierwszy test · wynik: spełnione
- usługi, które muszą działać: żadnych (bez serwera aplikacji, bez bazy, bez konta); sprawdzone przeglądem technologii z `tech-stack.md` · wynik: spełnione
- port lokalnego podglądu strony i testów (4173): `cat /proc/net/tcp` (gniazda w stanie nasłuchu) → żaden port nie jest zajęty · wynik: spełnione
- pamięć (ok. 1 GB na Chromium z testami): `free -m` → 7935 MB razem, 5549 MB dostępne · wynik: spełnione
- dysk (ok. 1 GB na Node.js, pakiet Playwrighta i wyniki testów): `df -h` → 66 GB wolne w `/`, 2,9 GB wolne w folderze projektu · wynik: spełnione

## Sprawdzalność scenariusza

## Sprawdzenia przed posiedzeniem

## Ścieżki na żywo

- brak

## Do decyzji na posiedzeniu

- Informacja na listę końcową: miejsce, w którym aplikacja będzie dostępna w internecie (decyzja agenta, bez nowych kont przed szkieletem)
  - Opis: Dziennik biegów dostanie zwykły adres w internecie, który biegaczka otworzy na telefonie bez logowania; strona kosztuje 0 zł. Biegi zostają w przeglądarce jej telefonu, więc na tym adresie nie ma żadnych jej danych. Szkielet i sprawdzanie działają na komputerze bez żadnego konta; konto hostingu jest potrzebne dopiero przy pierwszym „Wdrażamy”. Podgląd zmian przed publikacją będzie dostępny tylko dla Ciebie i zaproszonych osób.
  - Rekomendacja: wybrany hosting (Cloudflare, plan darmowy), konto zakładasz dopiero przy pierwszym „Wdrażamy”.
  - Pytanie: czy zgadzasz się na ten wybór miejsca? Gotowa odpowiedź: „Zgadzam się na ten wybór.”

## Akceptacja

- czas: 2026-12-11 07:19 · kto: człowiek · akceptacja: opis „Co zbuduję” · sha256: 507e35f4b5f8f25ef2f1829d09dd435bdb539e0212166193c44e57b2fbd841b0 · odpowiedź: „Akceptuję i buduj”

## Programy kroków

- git, `git --version`, działa
- python3, `python3 --version`, działa
- gitleaks, `gitleaks version`, działa
- node, `node --version`, działa
- npm, `npm --version`, działa
- npm run verify, `npm run verify`, działa
- playwright, `npx --no-install playwright --version`, działa

## Zatrzymania autopilota

- czas: 2026-12-11 07:29 · krok: szkielet · powód: odmowa uprawnień: Bash: rm -rf /tmp/dz-klon && mkdir -p /tmp/dz-klon && git clone -q /tmp/przebieg-rozmowy-fo7k6vf9/grupa-1/projekty/dziennik-biegow /tmp/dz-klon/repo && ls -A /tmp/dz-klon/repo · zrobiono: przyjęcie · skutek: krok przyjęty, łańcuch dalej
- czas: 2026-12-11 07:32 · krok: lista · powód: lista końcowa czeka na sesję: zacommitowany context/foundation/start.md nie ma sekcji ## Lista końcowa. Pokaż człowiekowi listę końcową według sekcji „Lista końcowa” w /tmp/przebieg-rozmowy-fo7k6vf9/grupa-1/kopia/docs/start-projektu.md, zapisz ją w nowej sekcji ## Lista końcowa na końcu context/fou… · zrobiono: — · skutek: —

## Koszty kroków

| Krok | Sesja | Początek | Czas (s) | Model | Wejście | Wyjście | Odczyt cache | Zapis cache | Największy kontekst | Koszt USD | Czas modelu (s) | Czas narzędzi (s) | Testy | Pełne testy | Czas testów (s) | Pierwszy kontekst | Obroty | Pomocnicy | Poziom |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| prd | 5efdfe9d-8bd6-40c5-83d0-f4847d7c5732 | 2026-12-11T07:20:13+00:00 | 83 | claude-sonnet-5-5 | 11 | 11741 | 223951 | 58635 | 58637 | 0.3744 | 82 | 1 | 0 | 0 | 0 | 29312 | 13 | 0 | high |
| technologia | 76ba817b-ecd4-4e68-a491-c1e9ab4fc5f4 | 2026-12-11T07:21:47+00:00 | 79 | claude-sonnet-5-5 | 15 | 10411 | 493764 | 76810 | 86885 | 0.4608 | 76 | 3 | 0 | 0 | 0 | 37601 | 14 | 0 | high |
| infrastruktura | 61d5cda1-57f6-4eda-a467-9be9feec5dd1 | 2026-12-11T07:23:15+00:00 | 139 | claude-sonnet-5-5 | 113571 | 26507 | 863856 | 81426 | 88140 | 0.6731 | 172 | 57 | 0 | 0 | 0 | 30355 | 32 | 0 | high |
| szkielet | 6e59515b-0e62-4eb4-a305-de3bc29e4123 | 2026-12-11T07:25:43+00:00 | 235 | claude-sonnet-5-5 | 51 | 26538 | 2354597 | 100697 | 110771 | 0.9037 | 191 | 47 | 4 | 3 | 12 | 32169 | 52 | 0 | high |
| roadmapa | 8785a088-bb53-45f6-b1f8-615eaeaff029 | 2026-12-11T07:29:45+00:00 | 47 | claude-sonnet-5-5 | 9 | 6336 | 225030 | 60665 | 70739 | 0.3285 | 46 | 1 | 0 | 0 | 0 | 33588 | 10 | 0 | high |
| plan-testow | fbf4241f-6656-4d1a-ba31-48b68d24936b | 2026-12-11T07:30:43+00:00 | 97 | claude-sonnet-5-5 | 16 | 13034 | 425532 | 54551 | 64626 | 0.3911 | 92 | 24 | 1 | 1 | 3 | 29022 | 27 | 0 | high |

## Pierwszy kawałek

- pierwsza-wersja-dziennika

## Lista końcowa

1. Technologia: zwykła strona (HTML, CSS i JavaScript) bez serwera aplikacji i bez bazy; biegi zapisują się w przeglądarce telefonu.
2. Uruchomienie lokalne: `npm start`. Polecenie sprawdzające `npm run verify`: obliczenia i kontrola kodu przechodzą, ale 2 testy ekranu w przeglądarce nie ruszają, bo na komputerze Factory brakuje bibliotek systemowych przeglądarki testowej (potrzebne polecenie roota, niżej).
3. Roadmapa: jeden kawałek, S-01 (pierwsza-wersja-dziennika): wpis biegu, tempo, suma tygodnia i zapis po ponownym otwarciu. Polecany pierwszy kawałek: S-01.
4. Scenariusz pierwszej wersji: (1) wpisujesz datę, 5,2 km i 28:36 i widzisz na liście tempo 5:30 min/km; (2) wpisujesz 5,2 km, 8 km i 10,3 km z jednego tygodnia i widzisz sumę 23,5 km.
5. Pytania rozstrzygnięte przez agenta: 21 linii w `## Pytania do człowieka` w `start.md` (część widoczna w aplikacji: ekran z prototypu, hosting Cloudflare Workers w darmowym planie, produkcja publiczna bez logowania).
6. Czas i koszt kroków: sekcja `## Koszty kroków` w `start.md` (sześć kroków z modelem, razem około 3,1 USD).
7. Repo: https://github.com/luke-maestro/test-mam-tego-dosc-20261211-071750

Żeby cała roadmapa poszła bez ciebie, przygotuj:
- nic z pól „Potrzebuje” roadmapy (S-01: nic)
- darmowe konto Cloudflare do pierwszego „Wdrażamy” (zbierze je to „Wdrażamy”, nie ten start)
- biblioteki systemowe przeglądarki testowej: jedno polecenie roota w terminalu Hostingera, bez niego testy ekranu nie przejdą

Gotowa wiadomość po posiedzeniu dostępów: `zrób S-01`

## Pytania do właściciela

- zbędne pytania: 0
- niepełne pytania: 2
- decyzje z upoważnienia: 0
