// The four workout parts: their column in the results, their color and a short description.
const ZONES = {
  "Warm-up":   {column: "warm_up",   color: "#e8a020", label: "The best album to warm up to",    note: "Danceable songs at an easy, steady speed."},
  "Lifting":   {column: "lifting",   color: "#f4573a", label: "The best album for lifting",      note: "Loud songs with the most energy."},
  "Cardio":    {column: "cardio",    color: "#3a9be8", label: "The best album for cardio",       note: "High-energy songs at a speed you can move to."},
  "Cool-down": {column: "cool_down", color: "#2fae84", label: "The best album to cool down to",  note: "Soft songs with the least energy."}
};

// Each album's weight plate: short name, plate color, text color, number of cut-outs.
const PLATES = {
  "So Far Gone": ["SFG", "#3d4f7c", "#fff", 3], "Thank Me Later": ["TML", "#b3262e", "#fff", 4],
  "Take Care": ["TC", "#b08a3e", "#15181d", 3], "Nothing Was The Same": ["NWTS", "#5fa8d8", "#15181d", 5],
  "If You're Reading This It's Too Late": ["IYRTITL", "#e9e5da", "#15181d", 2], "What A Time To Be Alive": ["WATTBA", "#8fb7bd", "#15181d", 6],
  "Views": ["VIEWS", "#6b7785", "#fff", 3], "More Life": ["ML", "#d9702b", "#15181d", 4],
  "Scorpion": ["SCRPN", "#45484f", "#fff", 5], "Care Package": ["CP", "#7a4a8c", "#fff", 2],
  "Dark Lane Demo Tapes": ["DLDT", "#66702f", "#fff", 4], "Certified Lover Boy": ["CLB", "#e58fb1", "#15181d", 6],
  "Honestly, Nevermind": ["HN", "#4cc3a5", "#15181d", 3], "Her Loss": ["HL", "#8d3f63", "#fff", 5],
  "For All The Dogs": ["FATD", "#7d5a3c", "#fff", 2], "$ome $exy $ongs 4 U": ["$$$4U", "#1f7a55", "#fff", 4],
  "ICEMAN": ["ICE", "#bfe3f5", "#15181d", 6]
};

// The picture file for each album, in the covers folder.
const COVERS = {
  "So Far Gone": "so-far-gone",
  "Thank Me Later": "thank-me-later",
  "Take Care": "take-care",
  "Nothing Was The Same": "nothing-was-the-same",
  "If You're Reading This It's Too Late": "if-youre-reading-this",
  "What A Time To Be Alive": "what-a-time",
  "Views": "views",
  "More Life": "more-life",
  "Scorpion": "scorpion",
  "Care Package": "care-package",
  "Dark Lane Demo Tapes": "dark-lane",
  "Certified Lover Boy": "clb",
  "Honestly, Nevermind": "honestly",
  "Her Loss": "her-loss",
  "For All The Dogs": "fatd",
  "$ome $exy $ongs 4 U": "sss4u",
  "ICEMAN": "iceman"
};

const $ = (id) => document.getElementById(id);
function make(tag, className, ...children) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  element.append(...children);
  return element;
}

// Draws a weight plate as a picture made of shapes (SVG), which rolls out from behind the winning cover.
function plate(album) {
  const [name, color, text, cuts] = PLATES[album], NS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("viewBox", "0 0 200 200");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", album + ", drawn as a weight plate");
  const add = (tag, attributes) => { const e = document.createElementNS(NS, tag); for (const k in attributes) e.setAttribute(k, attributes[k]); svg.append(e); return e; };
  const ring = (r, fill, stroke, width, opacity = 1) => add("circle", {cx: 100, cy: 100, r, fill, stroke, "stroke-width": width, "stroke-opacity": opacity});
  ring(98, color, "#000", 3, 0.35);
  ring(90, "none", text, 1.5, 0.45);
  ring(56, "none", "#000", 5, 0.16);
  // Cut-outs, spaced evenly around the lower part of the plate so the name stays clear.
  for (let i = 0; i < cuts; i++) {
    const angle = 20 + (140 * (i + 0.5)) / cuts, half = Math.min(24, 70 / cuts - 9);
    const point = (a) => { const t = (a * Math.PI) / 180; return (100 + 73 * Math.cos(t)).toFixed(1) + " " + (100 + 73 * Math.sin(t)).toFixed(1); };
    add("path", {d: `M${point(angle - half)}A73 73 0 0 1 ${point(angle + half)}`, fill: "none", stroke: "#15181d", "stroke-width": 15, "stroke-linecap": "round", "stroke-opacity": 0.82});
  }
  const size = name.length > 5 ? 32 : name.length > 4 ? 37 : 42;
  const label = add("text", {x: 100, y: 65, "text-anchor": "middle", fill: text, "font-family": "Anton, Impact, sans-serif", "font-size": size});
  label.textContent = name;
  ring(27, "#c9ced6", "#15181d", 2.5);
  ring(19, "none", "#8d949f", 1.5);
  ring(12.5, "#15181d", "#7d848f", 2);
  return svg;
}

// Makes the album cover picture.
function cover(album) {
  const image = make("img");
  image.src = `covers/${COVERS[album]}.jpg`;
  image.alt = album + " album cover";
  return image;
}

const songRow = (item, right) => make("li", "", cover(item.album), make("div", "", make("div", "song", item.song), make("div", "from", item.album)), ...(right === undefined ? [] : [make("div", "score num", String(right))]));

function show(zone) {
  const z = ZONES[zone], score = (a) => a[z.column].toFixed(1);
  const ranked = [...RESULTS.albums].sort((a, b) => b[z.column] - a[z.column]);
  document.documentElement.style.setProperty("--zone", z.color);
  document.querySelectorAll("[data-zone]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.zone === zone)));

  $("plate").replaceChildren(plate(ranked[0].album), cover(ranked[0].album));
  const next = (a, place) => make("div", "", cover(a.album), make("p", "", `${place} ${a.album}, ${score(a)}`));
  $("winner").replaceChildren(
    make("p", "label", z.label), make("p", "album-name", ranked[0].album),
    make("p", "", `It averages ${score(ranked[0])} out of 100 across ${ranked[0].songs} songs. Released in ${ranked[0].year}.`),
    make("div", "next", next(ranked[1], "2nd:"), next(ranked[2], "3rd:")));

  $("albums").replaceChildren(...ranked.map((a) => {
    const row = make("div", "album", cover(a.album), make("div", "", make("div", "name", a.album), make("div", "track", make("div", "bar"), make("div", "num", score(a)))));
    row.style.setProperty("--score", a[z.column]);
    return row;
  }));
  $("top-note").textContent = z.note + " Scores are out of 100.";
  $("top").replaceChildren(...RESULTS.top.filter((s) => s.zone === zone).map((s) => songRow(s, s.score)));
}

// These parts don't change with the buttons, so they are drawn once.
$("minutes").textContent = RESULTS.minutes;
$("song-count").textContent = RESULTS.songs;
$("hit-count").textContent = RESULTS.hits.filter((h) => h.score >= 75).length;
$("tape").append(...Object.entries(ZONES).map(([zone, z]) => {
  const part = make("div", "", make("h3", "", zone), make("ol", "songs", ...RESULTS.playlist.filter((s) => s.zone === zone).map((s) => songRow(s))));
  part.style.setProperty("--part", z.color);
  return part;
}));
$("hits").append(...RESULTS.hits.map((h) => {
  const fits = h.score >= 60, pill = make("span", fits ? "pill" : "pill none", fits ? `${h.best_part} ${h.score}` : "No strong match");
  if (fits) pill.style.setProperty("--part", ZONES[h.best_part].color);
  return make("div", fits ? "" : "faded", cover(h.album), make("div", "song", h.song), make("div", "from", h.album), make("div", "", pill));
}));

// The address remembers your choice, so you can link straight to one part, such as #cardio.
const slug = (zone) => zone.toLowerCase();
const fromAddress = () => Object.keys(ZONES).find((z) => slug(z) === location.hash.slice(1)) || "Lifting";
document.querySelectorAll("[data-zone]").forEach((b) => b.addEventListener("click", () => { history.replaceState(null, "", "#" + slug(b.dataset.zone)); show(b.dataset.zone); }));
addEventListener("hashchange", () => show(fromAddress()));
show(fromAddress());
