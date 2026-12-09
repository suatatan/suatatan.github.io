const graph = document.querySelector(".graph");
const cards = document.querySelector(".cards");
const canvas = graph.querySelector("canvas");
const select = document.querySelector("#verb");
const gender = document.querySelector("#gender");
const agreementControl = document.querySelector("#agreement");
const groupLabel = document.querySelector("#group");
const panel = document.querySelector("#detail");
const details = document.querySelector("#lesson");
const speechStatus = document.querySelector("#speech-status");

const graphOrder = [
  "nous", "present", "pc",
  "imStem", "imperfect", "pqp",
  "infinitive", "future", "fa",
  "futStem", "conditional", "cp"
];
const otherOrder = ["subj", "subjPast", "imperative", "gerund", "near", "recent"];
const edges = [
  ["imperfect", "conditional", "endings"],
  ["present", "nous", "left"],
  ["nous", "imStem", "down"],
  ["imStem", "imperfect", "right"],
  ["infinitive", "futStem", "down"],
  ["futStem", "future", "branch"],
  ["futStem", "conditional", "right"],
  ["present", "pc", "right"],
  ["imperfect", "pqp", "right"],
  ["future", "fa", "right"],
  ["conditional", "cp", "right"]
];
const nodes = new Map();
const getVerb = () => verbs.find(verb => verb.name === select.value);
let active = "imperfect";
let lessons;

function make(tag, value, className) {
  const element = document.createElement(tag);
  if (value) element.textContent = value;
  if (className) element.className = className;
  return element;
}

for (const [id, label] of Object.entries(groups)) {
  const optgroup = make("optgroup");
  optgroup.label = label;
  for (const verb of verbs.filter(verb => verb.group === Number(id))) {
    const option = make("option", verb.name + " · " + verb.meaning);
    option.value = verb.name;
    optgroup.append(option);
  }
  select.append(optgroup);
}
select.value = "finir";

for (const key of [...graphOrder, ...otherOrder]) {
  const node = make("button", null, "node");
  node.type = "button";
  node.setAttribute("aria-controls", "detail");
  if (["nous", "imStem", "infinitive", "futStem"].includes(key)) node.classList.add("source");
  if (["pc", "pqp", "fa", "cp"].includes(key)) node.classList.add("compound");
  node.append(make("small"), make("strong"));
  node.lastElementChild.lang = "fr";
  node.addEventListener("click", () => {
    active = key;
    renderSelection();
    if (matchMedia("(max-width: 800px)").matches) {
      panel.scrollIntoView({ block: "nearest" });
    }
  });
  nodes.set(key, node);
  (graphOrder.includes(key) ? graph : cards).append(node);
}

function stopSpeech() {
  window.speechSynthesis?.cancel();
  speechStatus.hidden = true;
}

function speak(text) {
  stopSpeech();
  const synth = window.speechSynthesis;
  if (!synth || !window.SpeechSynthesisUtterance) {
    speechStatus.textContent = "Bu tarayıcıda seslendirme kullanılamıyor. Okunuşu IPA satırından takip edebilirsin.";
    speechStatus.hidden = false;
    return;
  }
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "fr-FR";
  const voices = synth.getVoices();
  utterance.voice = voices.find(voice => voice.lang.toLowerCase() === "fr-fr")
    ?? voices.find(voice => voice.lang.toLowerCase().startsWith("fr"))
    ?? null;
  utterance.rate = 0.85;
  utterance.onerror = event => {
    if (["canceled", "interrupted"].includes(event.error)) return;
    speechStatus.textContent = "Fransızca ses başlatılamadı. Cihazındaki seslendirme ayarlarını kontrol et veya IPA satırını kullan.";
    speechStatus.hidden = false;
  };
  synth.speak(utterance);
}

function sample({ form, translation }, speechText = form[0]) {
  const box = make("div", null, "sample");
  const expression = make("b", form[0]);
  expression.lang = "fr";
  const listen = make("button", speechText === form[0] ? "Dinle" : "Örneği dinle", "sound");
  listen.type = "button";
  listen.setAttribute("aria-label", "Dinle: " + speechText);
  listen.addEventListener("click", () => speak(speechText));
  box.append(expression, make("span", "/" + form[1] + "/", "ipa"), make("span", translation, "translation"), listen);
  return box;
}

function renderSelection() {
  stopSpeech();
  const entry = lessons[active];
  const related = new Set(edges.flatMap(([from, to]) => {
    if (from === active) return [to];
    if (to === active) return [from];
    return [];
  }));
  for (const [key, node] of nodes) {
    node.setAttribute("aria-pressed", String(key === active));
    node.classList.toggle("related", related.has(key));
  }
  const title = make("h2", entry.title);
  title.id = "detail-title";
  details.replaceChildren(title, make("div", entry.formula, "formula"), make("p", entry.use, "use"));
  if (entry.form) {
    const spoken = active === "imStem" ? lessons.imperfect.form[0]
      : active === "futStem" ? lessons.future.form[0] : entry.form[0];
    details.append(sample(entry, spoken));
  }
  details.append(make("p", entry.rule));
  if (entry.contextual) details.append(sample(entry.contextual));
  details.append(make("p", getVerb().note, "verb-note"));
  requestAnimationFrame(drawEdges);
}

function renderVerb() {
  const verb = getVerb();
  lessons = lessonFor(verb, gender.value);
  groupLabel.textContent = groups[verb.group];
  agreementControl.hidden = verb.aux !== "être";
  for (const [key, node] of nodes) {
    const entry = lessons[key];
    node.firstElementChild.textContent = entry.label || entry.title;
    node.lastElementChild.textContent = entry.form ? entry.form[0] : "Emir biçimi yok";
  }
  renderSelection();
}

function drawEdges() {
  const area = graph.getBoundingClientRect();
  const ratio = window.devicePixelRatio || 1;
  canvas.width = Math.round(area.width * ratio);
  canvas.height = Math.round(area.height * ratio);
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.scale(ratio, ratio);
  const rects = new Map(graphOrder.map(key => {
    const rect = nodes.get(key).getBoundingClientRect();
    return [key, {
      left: rect.left - area.left, right: rect.right - area.left,
      top: rect.top - area.top, bottom: rect.bottom - area.top,
      x: rect.left - area.left + rect.width / 2, y: rect.top - area.top + rect.height / 2
    }];
  }));

  for (const [from, to, kind] of edges) {
    const a = rects.get(from);
    const b = rects.get(to);
    let points;
    switch (kind) {
      case "left":
        points = [[a.left - 1, a.y], [b.right + 2, b.y]];
        break;
      case "down":
        points = [[a.x, a.bottom + 1], [b.x, b.top - 2]];
        break;
      case "branch": {
        const middle = a.right + (b.left - a.right) * .55;
        points = [[a.right + 1, a.y - 12], [middle, a.y - 12], [middle, b.y], [b.left - 2, b.y]];
        break;
      }
      case "endings": {
        const track = a.right + (rects.get("pqp").left - a.right) * .32;
        points = [[a.right + 1, a.y + 12], [track, a.y + 12], [track, b.y + 12], [b.right + 2, b.y + 12]];
        break;
      }
      default:
        points = [[a.right + 1, a.y], [b.left - 2, b.y]];
    }
    const selected = from === active || to === active;
    const color = selected ? "#6744b5" : kind === "endings" ? "#a28cce" : "#72888b";
    ctx.lineWidth = selected ? 2 : 1.3;
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.setLineDash(kind === "endings" ? [3, 3] : []);
    ctx.beginPath();
    for (const [index, [x, y]] of points.entries()) {
      if (index === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    const [x, y] = points.at(-1);
    const [px, py] = points.at(-2);
    const angle = Math.atan2(y - py, x - px);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x - 5 * Math.cos(angle - .52), y - 5 * Math.sin(angle - .52));
    ctx.lineTo(x - 5 * Math.cos(angle + .52), y - 5 * Math.sin(angle + .52));
    ctx.closePath();
    ctx.fill();
  }
}

select.addEventListener("change", renderVerb);
gender.addEventListener("change", renderVerb);
new ResizeObserver(drawEdges).observe(graph);
renderVerb();

