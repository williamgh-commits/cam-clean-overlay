// Indstillinger til connieheinz clean overlay.
// Ret værdierne, gem filen, og klik "Opdater cache" på browser-kilden i OBS.
window.OVERLAY_CONFIG = {
  name: "connieheinz",   // Navnet på skiltet (vises med store bogstaver)
  logo: true,            // Vis tomat-logoet ved skiltet
  position: "bl",        // Skiltets placering: "bl" nederst venstre, "br" nederst højre, "tl" øverst venstre, "tr" øverst højre
  speed: 7,              // Sekunder pr. omgang for de røde lys i rammen (lavere = hurtigere)
  borderWidth: 1.4,      // Rammens tykkelse i % af bredden (ens hele vejen rundt)
  nameSize: 2.6,         // Navnets størrelse. Højere = større (prøv 2-4)
  accent: "#e3112b",     // Rød farve til skilt og lys
  design: 4              // Må ikke ændres (bruges til at tjekke, at filerne passer sammen)
};
