# Tvorba reklamních bannerů – UMYTEAUTO

Školní zadání WEB / 4. ročník / MKT 1. Dvě designově sladěné reklamy jedné kampaně, vložené do ukázkového webu.

## Kampaň

**Co propaguji:** dárkový poukaz na tepování interiéru auta od [UMYTEAUTO](https://umyteauto.cz/), mobilního detailingu z Příbrami. Kampaň běží před Vánoci.

**Hlavní sdělení:** *Darujte k Vánocům čisté auto / Čisté auto pod stromeček.* Hlavní výhoda je, že přijedeme k zákazníkovi.

**CTA:** Koupit poukaz

**Cílová skupina:**
- lidé zhruba 25–55 let z Příbrami a okolí (do cca 30 km), kteří hledají vánoční dárek pro partnera, rodiče nebo kamaráda s autem,
- hlavně ti, kdo chtějí dát praktický zážitek místo další věci, a nemají čas ani chuť auto čistit sami,
- banner je umístěný na (smyšleném) regionálním blogu o autech, takže ho vidí lidé, které auta zajímají.

**Vizuální styl (shodný u obou bannerů):** tmavé pozadí, zlaté logo UMYTEAUTO (line-art auta s nápisem), písmo Montserrat, zlaté tlačítko CTA a jemné zlaté „sněhové“ tečky jako vánoční motiv. Logo je převedené do průhledného PNG, aby splynulo s pozadím banneru.

## Bannery

| Varianta | Rozměr | Technologie | Velikost |
|---|---|---|---|
| A – statický | 728 × 90 px | PNG | 36,2 kB |
| B – animovaný | 300 × 250 px | HTML, CSS, JavaScript | 90,6 kB celkem (HTML 1,3 kB, CSS 31,4 kB – z toho 27 kB maska loga jako data URI, JS 2,1 kB, logo 19,8 kB, font 35,3 kB) |

### A – statický banner (728 × 90)
- `banners/static/umyteauto-728x90.png` je výsledný obrázek.
- `banners/static/zdroj-728x90.svg` je zdroj (logo bere z `banners/static/img/`), ze kterého se PNG exportuje (`rsvg-convert -w 728 -h 90 zdroj-728x90.svg -o umyteauto-728x90.png`).
- Kompozice je vodorovná: logo vlevo, sdělení uprostřed a CTA vpravo. Leaderboard má jen 90 px na výšku, proto jsou texty jen na dvou řádcích.

### B – animovaný HTML5 banner (300 × 250)
Samostatná webová stránka ve složce `banners/html5/`:
- **CSS animace:** logo se zleva „setře“ jako po umytí (`clip-path`), přes zlaté linky loga přejede lesklý odlesk (maska `mask-image` z loga, takže se leskne jen logo), objeví se jiskřičky, texty postupně vyjedou a nakonec „vyskočí“ tlačítko CTA, které pak jemně pulzuje.
- **JavaScript:** nastavuje cílovou URL přes proměnnou `clickTag` (běžný standard u HTML5 reklam), generuje padající sníh a po najetí myší přehraje úvodní animaci znovu.
- Respektuje `prefers-reduced-motion`, takže uživatelům, kteří mají animace vypnuté, se ukáže rovnou výsledný stav.
- Písmo je přibalené jako podmnožina Montserratu (jen latinka a čeština), proto má jen 35 kB. Licence OFL je v `assets/fonts/OFL.txt`.

## Ukázkový web
`index.html` je smyšlený blog **Kola & Kilometry** s článkem o péči o interiér v zimě.
- Statický banner je pod hlavičkou, vložený pomocí `<a><img></a>`. Na mobilu se zmenší (`max-width: 100%`) a nepřeteče.
- Animovaný banner je v pravém sloupci, vložený pomocí `<iframe>` o pevných rozměrech 300 × 250. Na mobilu se přesune pod článek.
- Obě reklamy jsou označené štítkem „Reklama“ a nepřekrývají obsah.

## UTM parametry
Oba bannery vedou na stejnou cílovou stránku a liší se jen parametrem `utm_content`:

```
https://umyteauto.cz/?utm_source=autoblog-demo&utm_medium=display&utm_campaign=vanocni-poukazy-2026&utm_content=static-728x90
https://umyteauto.cz/?utm_source=autoblog-demo&utm_medium=display&utm_campaign=vanocni-poukazy-2026&utm_content=html5-300x250
```

- `utm_source` – web, kde reklama běží
- `utm_medium` – typ reklamy (display = bannerová reklama)
- `utm_campaign` – název kampaně
- `utm_content` – která varianta byla prokliknuta, takže v Google Analytics jde porovnat, který banner funguje lépe

## Kontrola
- [x] oba bannery jsou klikatelné a otevírají cílovou stránku s UTM v novém panelu
- [x] animace HTML5 banneru proběhne a CTA pak pulzuje, přehrání znovu po najetí myší funguje
- [x] v konzoli nejsou žádné chyby
- [x] banner funguje přes webový server i po otevření souboru dvojklikem (maska loga je vložená v CSS jako data URI, takže ji prohlížeč neblokuje kvůli CORS)
- [x] stránka je otestovaná na desktopu (1280 px) i na mobilu (390 px) a reklamy nic nepřekrývají
- [x] všechny cesty jsou relativní a všechny soubory jsou v projektu

## Kdy statický a kdy animovaný banner?
**Statický** se hodí, když potřebuji malou velikost, rychlé načtení a maximální kompatibilitu (e-maily, systémy, které HTML5 nepodporují, PDF, tisk). Je také levnější na výrobu. Sdělení ale musí být pochopitelné na první pohled.

**Animovaný** se hodí, když chci upoutat pozornost na stránce s velkým množstvím obsahu nebo říct příběh v několika krocích (tady: auto → vyčištěno → nabídka → CTA). Je víc vidět, ale je větší, potřebuje JS/CSS a může obtěžovat, proto by animace měla být krátká a nekonečně by se mělo opakovat jen jemné pulzování CTA.

## Struktura projektu
```
umyteauto-bannery/
├── index.html                  ukázkový web (blog)
├── css/style.css
├── assets/fonts/               Montserrat (podmnožina) + licence
├── banners/
│   ├── static/
│   │   ├── umyteauto-728x90.png
│   │   ├── zdroj-728x90.svg
│   │   └── img/umyteauto-logo.png
│   └── html5/
│       ├── index.html
│       ├── style.css
│       ├── script.js
│       ├── img/umyteauto-logo.png
│       └── fonts/
└── README.md
```

## Použití AI
Při návrhu, kódu a textech jsem využil AI (Claude). Výstup jsem prošel, otestoval a dokážu ho vysvětlit. Reklamy nejsou nikde zveřejněné a nejsou placené.
