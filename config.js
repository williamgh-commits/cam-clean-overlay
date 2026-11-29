// Indstillinger til connieheinz clean overlay.
// Ret værdierne, gem filen, og klik "Opdater cache" på browser-kilden i OBS.
window.OVERLAY_CONFIG = {
  name: "connieheinz",   // Navnet på skiltet (vises med store bogstaver)
  logo: true,            // Vis tomat-logoet ved skiltet
  position: "bl",        // Skiltets placering: "bl" nederst venstre, "br" nederst højre, "tl" øverst venstre, "tr" øverst højre
  speed: 16,             // Sekunder pr. omgang for lyset i rammen (højere = langsommere)
  borderWidth: 1.4,      // Rammens tykkelse i % af bredden (ens hele vejen rundt)
  nameSize: 2.6,         // Navnets størrelse. Højere = større (prøv 2-4)
  accent: "#e3112b",     // Rød farve til ramme og skilt
  light: "#ffffff",      // Farve på lyset, der glider rundt i rammen
  brackets: true,        // Tynde hjørnestreger inde i billedet, der svæver stille (true/false)
  design: 7              // Må ikke ændres (bruges til at tjekke, at filerne passer sammen)
};
