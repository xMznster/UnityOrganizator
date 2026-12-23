// Falter – gemeinsamer Laufzeitzustand. Die Ansichten lesen hier und ändern den Zustand nur über app.commit().
export const app = {
  s: null,          // gespeicherter Zustand (model.js)
  ev: null,         // Auswertung (score.js)
  today: "",        // heutiger Tag, Tagesbeginn berücksichtigt
  sel: "",          // im Tagebuch gewählter Tag
  view: "heute",
  world: null,
  preview: null,    // Himmel, Gras usw. zum Anschauen vor dem Kauf
  commit: null, render: null, go: null, syncWorld: null,
};
