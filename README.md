# connieheinz clean overlay

Et rent og stilrent kamera-overlay til OBS: en tynd hvid ramme med et rødt lys, der glider stille rundt, og et rødt navneskilt med tomat-logoet.

## Filer

- `connieheinz-clean-overlay.html` – selve overlayet (logoet er indlejret).
- `config.js` – navn, placering, hastighed, farve og størrelse.

Hold begge filer i samme mappe.

## Brug i OBS

1. Tilføj en **Browser**-kilde med **Lokal fil**, og vælg HTML-filen.
2. Sæt bredde og højde til **præcis samme størrelse som kamera-kilden** (højreklik på kameraet → Transformér → Rediger transformering). Overlayet fylder hele kilden og skalerer med.
3. Læg browser-kilden oven på kameraet med samme position.
4. Efter ændringer i `config.js`: klik **Opdater cache for den aktuelle side**.

Skriften hentes fra Google Fonts, så computeren skal have internet.

## Indstillinger (`config.js`)

| Indstilling | Standard | Beskrivelse |
|---|---|---|
| `name` | `connieheinz` | Navnet på skiltet |
| `logo` | `true` | Vis tomat-logoet |
| `position` | `bl` | `bl`, `br`, `tl` eller `tr` |
| `speed` | `7` | Sekunder pr. omgang for de røde lys |
| `borderWidth` | `1.4` | Rammens tykkelse i % af bredden |
| `nameSize` | `2.6` | Navnets størrelse |
| `accent` | `#e3112b` | Rød farve |

Parametre efter filnavnet overstyrer config, fx `?str=3&logo=off`.
