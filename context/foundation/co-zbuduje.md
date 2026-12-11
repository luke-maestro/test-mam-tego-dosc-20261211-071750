# Co zbuduję: Dziennik biegów

**Problem.** Biegaczka zapisuje biegi w notatkach telefonu i co niedzielę sumuje tydzień na kalkulatorze: „często się mylę”.

| Problem | Przyczyna | Dowód | Czym załatwiona |
|---|---|---|---|
| Nie zna tempa biegu | Notatka ma tylko dystans i czas, a tempo trzeba liczyć ręcznie | „aplikacja pokazuje tempo na kilometr” | krok 1 |
| Suma tygodnia wychodzi źle | Biegi z notatek sumuje ręcznie na kalkulatorze | „co niedzielę sumuję tydzień na kalkulatorze, często się mylę” | krok 2 |
| Konta i logowanie (Strava chce zegarka i konta) | Strava wymaga zegarka i konta, a ona chce „tylko wpisać trzy liczby” | „Bez kont i bez logowania.” | nie zbuduję, bo „Bez kont i bez logowania.” |

**Przykład.**
1. Biegaczka po biegu wpisuje datę, dystans 5,2 km i czas 28:36 i widzi bieg na liście z tempem 5:30 min/km.
   - Sprawdzenie: test wpisuje bieg 5,2 km w 28:36 i widzi na liście tempo 5:30 min/km.
2. W niedzielę biegaczka widzi sumę kilometrów tego tygodnia.
   - Sprawdzenie: test wpisuje trzy biegi z jednego tygodnia (5,2 km, 8 km i 10,3 km) i widzi sumę tygodnia 23,5 km.

**Po co w strategii.** Biegaczka przestaje liczyć tempo i sumę tygodnia ręcznie; aplikacja nie może pomylić sumy.

**Istniejące dane.** Stare biegi z notatek zostają w notatkach; aplikacja ich nie przenosi (dodałem, bo opis milczy), nowe wpisuje od pierwszego dnia.

**Czy warto to budować.** Biegaczka biega cztery razy w tygodniu i liczy tydzień ręcznie z pomyłkami; arkusz jej nie wystarcza („na telefonie arkusz jest za mały i formuła rozjeżdża się przy wpisywaniu”). Koszt budowy jest mały.
- Wykonalność: niskie — jedna strona z trzema polami i dwoma prostymi obliczeniami, bez usług zewnętrznych.

**Czego nie zbuduję.**
- Kont i logowania: „Bez kont i bez logowania.” — poza pierwszą wersją z woli człowieka.

**Czego nie wiem.**
- nic

**Granice.** Zainstaluję Node.js i Playwright bez administratora; nic nie kosztuje; dane biegaczki nie wychodzą na serwer, bo biegi zostają w jej przeglądarce.

**Kogo dotyczy.** Jedna biegaczka na swoim telefonie. Problem u użytkownika: tak — „co niedzielę sumuję tydzień na kalkulatorze, często się mylę”. Gdzie zmiana nie działa: plik — nie działa, bo biegi zostają w przeglądarce telefonu; baza lokalna — nie działa, bo aplikacja jest bez bazy; baza w usłudze zewnętrznej — nie działa, bo aplikacja jest bez bazy; komputer właściciela — nie działa, bo biegaczka wpisuje biegi na telefonie; serwer — działa; hosting — działa; sklep — nie działa, bo aplikacja nie idzie do sklepu z aplikacjami; strona — działa; terminal — nie działa, bo biegaczka nie używa terminala; rozszerzenie przeglądarki — nie działa, bo to nie jest rozszerzenie przeglądarki; nowa — działa; przejęta — nie działa, bo to nowa aplikacja, a nie przejęty projekt; laboratorium — nie działa, bo to aplikacja człowieka, a nie laboratorium.

**Ograniczenia.**
- Działa w przeglądarce telefonu biegaczki; biegi są zapisane tylko w tej przeglądarce, więc wyczyszczenie danych przeglądarki albo zmiana telefonu gubi biegi (dodałem, bo wynika z braku kont).
- Tydzień liczy od poniedziałku do niedzieli (dodałem, bo opis nie nazywa początku tygodnia).
- Wygląd jak w Stravie: ciemne tło i duże liczby („Ma wyglądać jak Strava: ciemne tło i duże liczby.”).

**W czym zbuduję i co zainstaluję.** Zwykła strona (HTML, CSS i JavaScript) bez serwera aplikacji i bez bazy, biegi w pamięci przeglądarki, bez biblioteki wyglądu (jeden prosty ekran); testy: Node.js dla obliczeń i Playwright dla ekranu w dwóch rozdzielczościach, telefonu i komputera; zainstaluję: Node.js, Playwright z przeglądarką testową (bez administratora).

**Potrzebne zgody.**
- prywatne repo na GitHubie i wysyłka kodu na końcu startu
- domyślne zabezpieczenia projektu
