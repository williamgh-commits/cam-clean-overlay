# connieheinz clean overlay

Kamera-overlay til OBS. Står som standard i jule-udgaven; skift tilbage med `theme: "standard"` i `config.js`. Rammen er firkantet, rød og lige tyk hele vejen rundt, med små varme julelys, der blinker blidt i en langsom bølge rundt om billedet. Tomaten har fået en nissehue, navneskiltet har sne på toppen, og der falder blid sne ned over billedet.

## Filer

- `connieheinz-clean-overlay.html` – selve overlayet (logoet er indlejret).
- `config.js` – navn, tema, mængde af sne, placering, hastighed og farver.

Hold begge filer i samme mappe.

## Brug i OBS

1. Tilføj en **Browser**-kilde. Vælg enten **Lokal fil** og HTML-filen, eller fjern krydset i Lokal fil og indsæt et link i URL-feltet.
2. Sæt bredde og højde til **præcis samme størrelse som kamera-kilden**.
3. Læg browser-kilden oven på kameraet med samme position.
4. Efter ændringer: klik **Opdater cache for den aktuelle side**. Bruger du et link, kan du sætte `?v=2` bagpå, og skifte tallet, når du ændrer noget.

Skriften hentes fra Google Fonts, så computeren skal have internet.

## Indstillinger (`config.js`)

| Indstilling | Standard | Beskrivelse |
|---|---|---|
| `name` | `connieheinz` | Navnet på skiltet |
| `logo` | `true` | Vis tomat-logoet |
| `position` | `bc` | `bc` (nederst midt), `tc` (øverst midt), `bl`, `br`, `tl` eller `tr` |
| `theme` | `jul` | `jul` eller `standard` |
| `snow` | `45` | Antal snefnug (0 = ingen) |
| `speed` | `16` | Sekunder pr. omgang for lyset |
| `borderWidth` | `1.4` | Rammens tykkelse i % af bredden |
| `nameSize` | `2.6` | Navnets størrelse |
| `accent` | `#e3112b` | Rød farve |
| `light` | `#ffffff` | Lysets farve i standard-temaet |
| `snowCap` | `true` | Sne på toppen af navneskiltet |
| `lights` | `true` | Julelys rundt i rammen |
| `lightColors` | varm hvid/guld | Pærernes farver |
| `lightSpeed` | `8` | Sekunder pr. blink-cyklus |

Parametre efter filnavnet overstyrer config, fx `?sne=0` eller `?tema=standard`.

## Ophavsret

Tomat-logoet tilhører connieheinz.
