# connieheinz clean overlay

Et roligt og stilrent kamera-overlay til OBS: en firkantet rød ramme med ens tykkelse hele vejen rundt, hvor ét hvidt lys glider langsomt rundt med jævn fart, og et rødt navneskilt med tomat-logoet. Der er også en prikket linje, der langsomt kører rundt i rammen, et lysere lys, der går den modsatte vej, en svag pulsering i den røde farve og tynde hjørnestreger, der svæver stille. Tomaten svæver blidt, og bogstaverne løfter sig kort med lange pauser imellem.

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
| `speed` | `16` | Sekunder pr. omgang for lyset (højere = langsommere) |
| `borderWidth` | `1.4` | Rammens tykkelse i % af bredden |
| `nameSize` | `2.6` | Navnets størrelse |
| `accent` | `#e3112b` | Rød farve til ramme og skilt |
| `light` | `#ffffff` | Farve på lyset i rammen |
| `brackets` | `true` | Tynde hjørnestreger inde i billedet |

Parametre efter filnavnet overstyrer config, fx `?str=3&logo=off`.
