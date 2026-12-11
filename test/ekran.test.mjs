// Pierwszy test strony: ekran w Chromium w dwóch rozdzielczościach, komputera 1280×800 i telefonu 390×844.
// Sprawdza układ (brak przewijania w poziomie, elementy widoczne i klikalne) i jeden wpis biegu.
// Przeglądarkę bierze z PLAYWRIGHT_BROWSERS_PATH (obraz kontenera projektu); strony serwuje serwer z scripts/serwer.mjs.
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { chromium } from "playwright";
import { utworz, nasluchuj } from "../scripts/serwer.mjs";

const ROZDZIELCZOSCI = [
  { nazwa: "komputer 1280×800", viewport: { width: 1280, height: 800 } },
  { nazwa: "telefon 390×844", viewport: { width: 390, height: 844 } },
];

let serwer;
let adres;
let przegladarka;

before(async () => {
  serwer = utworz();
  const a = await nasluchuj(serwer, 0, "127.0.0.1");
  adres = `http://127.0.0.1:${a.port}/`;
  przegladarka = await chromium.launch();
});

after(async () => {
  await przegladarka?.close();
  await new Promise((resolve) => (serwer ? serwer.close(resolve) : resolve()));
});

for (const { nazwa, viewport } of ROZDZIELCZOSCI) {
  test(`strona główna: układ i wpis biegu, ${nazwa}`, async () => {
    const kontekst = await przegladarka.newContext({ viewport });
    const strona = await kontekst.newPage();
    try {
      await strona.goto(adres);

      const przewijanie = await strona.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      assert.ok(przewijanie <= 0, `strona przewija się w poziomie o ${przewijanie} px`);

      const elementy = [
        strona.locator("#suma"),
        strona.locator("#data"),
        strona.locator("#dystans"),
        strona.locator("#czas"),
        strona.getByRole("button", { name: "Zapisz bieg" }),
      ];
      for (const element of elementy) {
        await element.waitFor({ state: "visible", timeout: 5000 });
        await element.click({ trial: true, timeout: 5000 });
      }

      await strona.locator("#dystans").fill("5,2");
      await strona.locator("#czas").fill("28:36");
      await strona.getByRole("button", { name: "Zapisz bieg" }).click();
      const tempo = strona.locator("#lista li", { hasText: "5,2 km" }).locator(".tempo");
      await tempo.waitFor({ state: "visible", timeout: 5000 });
      assert.match(await tempo.innerText(), /^5:30\s+min\/km$/);

      const poWpisie = await strona.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      assert.ok(poWpisie <= 0, `po wpisie strona przewija się w poziomie o ${poWpisie} px`);
    } finally {
      await kontekst.close();
    }
  });
}
