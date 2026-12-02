// Indstillinger til connieheinz clean overlay.
// Ret værdierne, gem filen, og klik "Opdater cache" på browser-kilden i OBS.
window.OVERLAY_CONFIG = {
  name: "connieheinz",   // Navnet på skiltet (vises med store bogstaver)
  logo: true,            // Vis tomat-logoet (med nissehue i jule-temaet)
  position: "bc",        // Skiltets placering: "bc" nederst midt, "tc" øverst midt, "bl" nederst venstre, "br" nederst højre, "tl" øverst venstre, "tr" øverst højre
  theme: "jul",          // "jul" (julelys, nissehue og sne) eller "standard" (rød ramme med hvidt lys)
  snow: 45,              // Antal snefnug, der falder gennem hele firkanten (0 = ingen sne). Prøv 25 for lidt eller 90 for meget
  snowCap: true,         // Sne på toppen af navneskiltet (true/false)
  lights: true,          // Julelys rundt i rammen (true/false)
  lightColors: ["#fff4c8", "#ffd978"],  // Pærernes farver, der skifter efter tur. Fx ["#ff4d5e", "#ffffff", "#3ddc5a"] for klassiske julefarver
  lightSpeed: 8,         // Sekunder pr. blink-cyklus (højere = langsommere)
  speed: 16,             // Sekunder pr. omgang for lyset i standard-temaet (højere = langsommere)
  borderWidth: 1.4,      // Rammens tykkelse i % af bredden (ens hele vejen rundt)
  nameSize: 2.6,         // Navnets størrelse. Højere = større (prøv 2-4)
  accent: "#e3112b",     // Rød farve til ramme og skilt
  light: "#ffffff",      // Farve på lyset i rammen (standard-temaet)
  design: 9              // Må ikke ændres (bruges til at tjekke, at filerne passer sammen)
};
