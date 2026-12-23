// Falter – Farbwelten der App. Die eigentlichen Werte stehen in styles.css unter [data-theme=…].
export const THEMES = [
  { id: "mohn", name: "Klatschmohn", text: "Rosa, Flaschengrün, Mohnrot", bar: "#F9C9D4" },
  { id: "nachtfalter", name: "Nachtfalter", text: "Aubergine und Lunagrün", bar: "#1D1026", dark: true },
  { id: "kaserne", name: "Kaserne", text: "Oliv, Schwarz, Signalorange", bar: "#3C4130", dark: true },
  { id: "arcade", name: "Handheld", text: "Vier Grüntöne und ein roter Knopf", bar: "#B9C870" },
  { id: "riff", name: "Riff", text: "Lagune und Koralle", bar: "#0A5F68", dark: true },
  { id: "limette", name: "Limette", text: "Zwei Farben, keine Ausreden", bar: "#D6F23C" },
  { id: "blaupause", name: "Blaupause", text: "Weiße Linien auf Kobalt", bar: "#1236C4", dark: true },
  { id: "herbst", name: "Kürbis", text: "Senf, Kastanie, Wein", bar: "#F0A63A" },
  { id: "one", name: "The One", text: "Nur für The One and Only One", bar: "#150A2B", dark: true, secret: true },
];
export function applyTheme(id) {
  const t = THEMES.find((x) => x.id === id) || THEMES[0]; document.documentElement.dataset.theme = t.id;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", t.bar); try { localStorage.setItem("falter.theme", t.id); } catch {}
}
