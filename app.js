const canvas = document.querySelector("#artCanvas");
const ctx = canvas.getContext("2d");

const controls = {
  language: document.querySelector("#languageSelect"),
  style: document.querySelector("#styleSelect"),
  complexity: document.querySelector("#complexityRange"),
  stroke: document.querySelector("#strokeRange"),
  accent: document.querySelector("#accentRange"),
  formulaPanel: document.querySelector("#formulaPanel"),
  formulaX: document.querySelector("#formulaX"),
  formulaY: document.querySelector("#formulaY"),
  formulaScale: document.querySelector("#formulaScaleRange"),
  formulaDetails: document.querySelector("#formulaDetailsCheck"),
  formulaNote: document.querySelector("#formulaNote"),
  formulaPresets: [...document.querySelectorAll("[data-formula]")],
  grain: document.querySelector("#grainCheck"),
  glow: document.querySelector("#glowCheck"),
  generate: document.querySelector("#generateBtn"),
  download: document.querySelector("#downloadBtn"),
  workTitle: document.querySelector("#workTitleInput"),
  publish: document.querySelector("#publishBtn"),
  clearLibrary: document.querySelector("#clearLibraryBtn"),
  gallery: document.querySelector("#gallery"),
  dialog: document.querySelector("#workDialog"),
  dialogImage: document.querySelector("#dialogImage"),
  dialogTitle: document.querySelector("#dialogTitle"),
  dialogStyle: document.querySelector("#dialogStyle"),
  dialogParams: document.querySelector("#dialogParams"),
  dialogClose: document.querySelector("#dialogCloseBtn"),
  cloneWork: document.querySelector("#cloneWorkBtn"),
  likeDialog: document.querySelector("#likeDialogBtn"),
  bgColor: document.querySelector("#bgColorInput"),
  lineColor: document.querySelector("#lineColorInput"),
  accentColor: document.querySelector("#accentColorInput"),
  swatches: [...document.querySelectorAll(".swatch")]
};

const palettes = {
  mono: { bg: "#111111", line: "#f0f0eb", faint: "rgba(240,240,235,0.35)", accent: "#ffffff" },
  neon: { bg: "#061214", line: "#bffff1", faint: "rgba(149,255,227,0.28)", accent: "#77ffcf" },
  warm: { bg: "#17110f", line: "#ffe2b7", faint: "rgba(255,216,168,0.28)", accent: "#ffb35c" },
  ink: { bg: "#eee9dd", line: "#151515", faint: "rgba(21,21,21,0.32)", accent: "#000000" }
};

let compositionSeed = Math.random() * 100000;
let seed = compositionSeed;
let paletteName = "mono";
let selectedWorkId = null;
let language = localStorage.getItem("geometry-studio-language") || "ru";
let customPalette = { bg: "#111111", line: "#f0f0eb", accent: "#ffffff" };

const libraryKey = "geometry-studio-library";
const translations = {
  ru: {
    title: "Генератор эстетичных фигур",
    language: "Язык",
    generate: "Сгенерировать",
    downloadTitle: "Скачать PNG",
    workTitle: "Название работы",
    workPlaceholder: "Например: Hex Orbit",
    publish: "Выложить в библиотеку",
    style: "Стиль",
    complexity: "Сложность",
    stroke: "Толщина линий",
    accent: "Акцент",
    formulaScale: "Масштаб формулы",
    formulaDetails: "Фоновые детали",
    formulaNote: "Доступны t, u, n, a, PI, TAU, sin, cos, tan, abs, sqrt, pow.",
    bgColor: "Цвет фона",
    lineColor: "Цвет линий",
    accentColor: "Цвет акцента",
    grain: "Зерно",
    glow: "Свечение",
    library: "Общая библиотека",
    clear: "Очистить",
    open: "Открыть",
    close: "Закрыть",
    clone: "Создать копию",
    like: "Лайк",
    unlike: "Убрать",
    copy: "копия",
    empty: "Пока здесь пусто. Сгенерируй фигуру, дай ей название и выложи в библиотеку.",
    clearConfirm: "Очистить библиотеку на этом устройстве?",
    enabled: "Включено",
    disabled: "Выключено",
    enabledPlural: "Включены",
    disabledPlural: "Выключены",
    likes: (count) => `${count} лайк${count === 1 ? "" : "ов"}`,
    styles: { constellation: "Орбиты", crystal: "Кристалл", polygon: "Многоугольник", diagram: "Чертеж", formula: "Формула" },
    palettes: { mono: "Белый на черном", neon: "Неоновый", warm: "Теплый", ink: "Светлая бумага", custom: "Свои цвета" },
    params: { style: "Стиль", palette: "Палитра", complexity: "Сложность", stroke: "Толщина", accent: "Акцент", grain: "Зерно", glow: "Свечение", scale: "Масштаб", details: "Детали" },
    formulas: { rose: "Роза", lissajous: "Лиссажу", orbit: "Орбита", spiral: "Спираль" },
    formulaErrorSymbols: "В формуле есть неподдерживаемые символы",
    formulaErrorName: (name) => `Неизвестное имя: ${name}`,
    formulaErrorPoints: "Формула не дала достаточно точек"
  },
  en: {
    title: "Aesthetic shape generator",
    language: "Language",
    generate: "Generate",
    downloadTitle: "Download PNG",
    workTitle: "Work title",
    workPlaceholder: "For example: Hex Orbit",
    publish: "Publish to library",
    style: "Style",
    complexity: "Complexity",
    stroke: "Line width",
    accent: "Accent",
    formulaScale: "Formula scale",
    formulaDetails: "Background details",
    formulaNote: "Available: t, u, n, a, PI, TAU, sin, cos, tan, abs, sqrt, pow.",
    bgColor: "Background",
    lineColor: "Lines",
    accentColor: "Accent color",
    grain: "Grain",
    glow: "Glow",
    library: "Shared library",
    clear: "Clear",
    open: "Open",
    close: "Close",
    clone: "Create copy",
    like: "Like",
    unlike: "Unlike",
    copy: "copy",
    empty: "Nothing here yet. Generate a shape, name it, and publish it to the library.",
    clearConfirm: "Clear the library on this device?",
    enabled: "On",
    disabled: "Off",
    enabledPlural: "On",
    disabledPlural: "Off",
    likes: (count) => `${count} like${count === 1 ? "" : "s"}`,
    styles: { constellation: "Orbits", crystal: "Crystal", polygon: "Polygon", diagram: "Blueprint", formula: "Formula" },
    palettes: { mono: "White on black", neon: "Neon", warm: "Warm", ink: "Light paper", custom: "Custom colors" },
    params: { style: "Style", palette: "Palette", complexity: "Complexity", stroke: "Width", accent: "Accent", grain: "Grain", glow: "Glow", scale: "Scale", details: "Details" },
    formulas: { rose: "Rose", lissajous: "Lissajous", orbit: "Orbit", spiral: "Spiral" },
    formulaErrorSymbols: "The formula has unsupported symbols",
    formulaErrorName: (name) => `Unknown name: ${name}`,
    formulaErrorPoints: "The formula did not produce enough points"
  },
  ja: {
    title: "美しい図形ジェネレーター",
    language: "言語",
    generate: "生成",
    downloadTitle: "PNGを保存",
    workTitle: "作品名",
    workPlaceholder: "例: Hex Orbit",
    publish: "ライブラリに投稿",
    style: "スタイル",
    complexity: "複雑さ",
    stroke: "線の太さ",
    accent: "アクセント",
    formulaScale: "数式スケール",
    formulaDetails: "背景ディテール",
    formulaNote: "使用可: t, u, n, a, PI, TAU, sin, cos, tan, abs, sqrt, pow.",
    bgColor: "背景色",
    lineColor: "線の色",
    accentColor: "アクセント色",
    grain: "粒子",
    glow: "発光",
    library: "共有ライブラリ",
    clear: "クリア",
    open: "開く",
    close: "閉じる",
    clone: "コピーを作成",
    like: "いいね",
    unlike: "解除",
    copy: "コピー",
    empty: "まだ何もありません。図形を生成して名前を付け、ライブラリに投稿してください。",
    clearConfirm: "この端末のライブラリを削除しますか?",
    enabled: "オン",
    disabled: "オフ",
    enabledPlural: "オン",
    disabledPlural: "オフ",
    likes: (count) => `${count} いいね`,
    styles: { constellation: "軌道", crystal: "クリスタル", polygon: "多角形", diagram: "図面", formula: "数式" },
    palettes: { mono: "黒地に白", neon: "ネオン", warm: "暖色", ink: "明るい紙", custom: "カスタム色" },
    params: { style: "スタイル", palette: "パレット", complexity: "複雑さ", stroke: "太さ", accent: "アクセント", grain: "粒子", glow: "発光", scale: "スケール", details: "ディテール" },
    formulas: { rose: "ローズ", lissajous: "リサージュ", orbit: "軌道", spiral: "スパイラル" },
    formulaErrorSymbols: "数式に未対応の記号があります",
    formulaErrorName: (name) => `不明な名前: ${name}`,
    formulaErrorPoints: "数式から十分な点を作れませんでした"
  },
  es: {
    title: "Generador de figuras estéticas",
    language: "Idioma",
    generate: "Generar",
    downloadTitle: "Descargar PNG",
    workTitle: "Título de la obra",
    workPlaceholder: "Por ejemplo: Hex Orbit",
    publish: "Publicar en biblioteca",
    style: "Estilo",
    complexity: "Complejidad",
    stroke: "Grosor de línea",
    accent: "Acento",
    formulaScale: "Escala de fórmula",
    formulaDetails: "Detalles de fondo",
    formulaNote: "Disponibles: t, u, n, a, PI, TAU, sin, cos, tan, abs, sqrt, pow.",
    bgColor: "Color de fondo",
    lineColor: "Color de líneas",
    accentColor: "Color de acento",
    grain: "Grano",
    glow: "Brillo",
    library: "Biblioteca compartida",
    clear: "Limpiar",
    open: "Abrir",
    close: "Cerrar",
    clone: "Crear copia",
    like: "Me gusta",
    unlike: "Quitar",
    copy: "copia",
    empty: "Todavía no hay nada. Genera una figura, ponle nombre y publícala en la biblioteca.",
    clearConfirm: "¿Limpiar la biblioteca en este dispositivo?",
    enabled: "Activado",
    disabled: "Desactivado",
    enabledPlural: "Activados",
    disabledPlural: "Desactivados",
    likes: (count) => `${count} me gusta`,
    styles: { constellation: "Órbitas", crystal: "Cristal", polygon: "Polígono", diagram: "Plano", formula: "Fórmula" },
    palettes: { mono: "Blanco sobre negro", neon: "Neón", warm: "Cálido", ink: "Papel claro", custom: "Colores propios" },
    params: { style: "Estilo", palette: "Paleta", complexity: "Complejidad", stroke: "Grosor", accent: "Acento", grain: "Grano", glow: "Brillo", scale: "Escala", details: "Detalles" },
    formulas: { rose: "Rosa", lissajous: "Lissajous", orbit: "Órbita", spiral: "Espiral" },
    formulaErrorSymbols: "La fórmula tiene símbolos no admitidos",
    formulaErrorName: (name) => `Nombre desconocido: ${name}`,
    formulaErrorPoints: "La fórmula no produjo suficientes puntos"
  }
};

const formulaPresets = {
  rose: {
    x: "cos(5*t) * cos(t)",
    y: "cos(5*t) * sin(t)"
  },
  lissajous: {
    x: "sin(3*t + PI/2)",
    y: "sin(4*t)"
  },
  orbit: {
    x: "(0.72 + 0.18*cos(7*t)) * cos(t)",
    y: "(0.72 + 0.18*cos(7*t)) * sin(t)"
  },
  spiral: {
    x: "(0.18 + 0.82*u) * cos((2+n/2)*t)",
    y: "(0.18 + 0.82*u) * sin((2+n/2)*t)"
  }
};

function random() {
  const x = Math.sin(seed++) * 10000;
  return x - Math.floor(x);
}

function rand(min, max) {
  return min + random() * (max - min);
}

function tr() {
  return translations[language] || translations.ru;
}

function point(cx, cy, radius, angle) {
  return [cx + Math.cos(angle) * radius, cy + Math.sin(angle) * radius];
}

function polygon(cx, cy, radius, sides, rotation = -Math.PI / 2) {
  return Array.from({ length: sides }, (_, i) => {
    const angle = rotation + (Math.PI * 2 * i) / sides;
    return point(cx, cy, radius, angle);
  });
}

function drawPath(points, close = false, width = 3, color = current().line) {
  ctx.beginPath();
  points.forEach(([x, y], index) => index ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
  if (close) ctx.closePath();
  ctx.lineWidth = width;
  ctx.strokeStyle = color;
  ctx.lineJoin = "miter";
  ctx.lineCap = "round";
  ctx.stroke();
}

function drawCircle(x, y, radius, width = 3, color = current().line) {
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.lineWidth = width;
  ctx.strokeStyle = color;
  ctx.stroke();
}

function current() {
  if (paletteName === "custom") {
    return {
      bg: customPalette.bg,
      line: customPalette.line,
      faint: hexToRgba(customPalette.line, 0.32),
      accent: customPalette.accent
    };
  }
  return palettes[paletteName];
}

function hexToRgba(hex, alpha) {
  const clean = hex.replace("#", "");
  const value = parseInt(clean, 16);
  const r = (value >> 16) & 255;
  const g = (value >> 8) & 255;
  const b = value & 255;
  return `rgba(${r},${g},${b},${alpha})`;
}

function clear() {
  const p = current();
  ctx.fillStyle = p.bg;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
}

function setupLine() {
  const p = current();
  ctx.shadowBlur = controls.glow.checked ? 18 : 0;
  ctx.shadowColor = p.line;
}

function drawOuterFrame(cx, cy, radius, sides, stroke) {
  const pts = polygon(cx, cy, radius, sides, -Math.PI / 2 + rand(-0.18, 0.18));
  drawPath(pts, true, stroke * 1.45);
  return pts;
}

function drawConstellation() {
  const complexity = Number(controls.complexity.value);
  const stroke = Number(controls.stroke.value);
  const accent = Number(controls.accent.value) / 100;
  const center = 600;
  const sides = Math.round(rand(5, 8));
  const outer = drawOuterFrame(center, center, 292, sides, stroke);
  const anchors = [];

  for (let i = 0; i < complexity + 3; i++) {
    anchors.push([rand(330, 870), rand(330, 870)]);
  }

  for (let i = 0; i < anchors.length - 1; i++) {
    drawPath([anchors[i], anchors[i + 1]], false, rand(1.6, stroke));
  }

  for (let i = 0; i < complexity; i++) {
    const a = outer[Math.floor(rand(0, outer.length))];
    const b = anchors[Math.floor(rand(0, anchors.length))];
    drawPath([a, b], false, rand(1.2, stroke * 0.82), current().faint);
  }

  for (let i = 0; i < 4 + complexity * accent; i++) {
    const [x, y] = anchors[Math.floor(rand(0, anchors.length))];
    drawCircle(x + rand(-36, 36), y + rand(-36, 36), rand(18, 80), rand(1.8, stroke));
  }

  for (let i = 0; i < 3; i++) {
    const [x, y] = point(center, center, rand(115, 235), rand(0, Math.PI * 2));
    const tri = polygon(x, y, rand(22, 52), 3, rand(0, Math.PI * 2));
    drawPath(tri, true, stroke * 0.85);
  }
}

function drawCrystal() {
  const complexity = Number(controls.complexity.value);
  const stroke = Number(controls.stroke.value);
  const center = 600;
  const base = polygon(center, center, 290, Math.round(rand(6, 9)), rand(-0.4, 0.4));
  const shards = [];

  for (let i = 0; i < base.length; i++) {
    const a = base[i];
    const b = base[(i + 1) % base.length];
    const c = [rand(390, 810), rand(350, 850)];
    shards.push([a, b, c]);
  }

  shards.slice(0, complexity + 2).forEach((shape, index) => {
    drawPath(shape, true, index % 3 === 0 ? stroke * 1.4 : stroke * 0.72);
  });

  for (let i = 0; i < complexity; i++) {
    const a = base[Math.floor(rand(0, base.length))];
    const b = base[Math.floor(rand(0, base.length))];
    drawPath([a, b], false, rand(1.5, stroke * 0.95));
  }
}

function drawPolygonStudy() {
  const complexity = Number(controls.complexity.value);
  const stroke = Number(controls.stroke.value);
  const center = 600;
  const outer = drawOuterFrame(center, center, 275, 6, stroke * 1.4);
  const inner = polygon(center, center, rand(165, 230), 4, rand(0, Math.PI));
  drawPath(inner, true, stroke);

  for (let i = 0; i < complexity + 5; i++) {
    const a = outer[Math.floor(rand(0, outer.length))];
    const b = inner[Math.floor(rand(0, inner.length))];
    drawPath([a, b], false, rand(1.5, stroke));
  }

  for (let i = 0; i < complexity; i++) {
    const edge = Math.floor(rand(0, outer.length));
    const a = outer[edge];
    const b = outer[(edge + 1) % outer.length];
    const mid = [(a[0] + b[0]) / 2 + rand(-30, 30), (a[1] + b[1]) / 2 + rand(-30, 30)];
    drawPath([a, mid, b], false, stroke * 0.78);
  }
}

function drawDiagram() {
  const complexity = Number(controls.complexity.value);
  const stroke = Number(controls.stroke.value);
  const center = 600;
  const outer = drawOuterFrame(center, center, 285, Math.round(rand(5, 7)), stroke);

  for (let i = 0; i < complexity + 1; i++) {
    const [x, y] = point(center, center, rand(70, 245), rand(0, Math.PI * 2));
    const sides = Math.round(rand(3, 7));
    drawPath(polygon(x, y, rand(36, 110), sides, rand(0, Math.PI)), true, rand(1.5, stroke));
  }

  for (let i = 0; i < complexity + 4; i++) {
    const a = outer[Math.floor(rand(0, outer.length))];
    const b = point(center, center, rand(40, 260), rand(0, Math.PI * 2));
    drawPath([a, b], false, rand(1.2, stroke * 0.75), i % 2 ? current().line : current().faint);
  }
}

function compileFormula(expression) {
  const allowedNames = new Set([
    "t", "u", "n", "a", "PI", "TAU", "E",
    "sin", "cos", "tan", "asin", "acos", "atan",
    "abs", "sqrt", "pow", "min", "max", "floor", "ceil", "round"
  ]);
  const source = expression.trim().replaceAll("^", "**");
  if (!source || !/^[\d\s+\-*/%().,a-zA-Z_]+$/.test(source)) {
    throw new Error(tr().formulaErrorSymbols);
  }

  const names = source.match(/[a-zA-Z_]+/g) || [];
  const unknown = names.find((name) => !allowedNames.has(name));
  if (unknown) {
    throw new Error(tr().formulaErrorName(unknown));
  }

  return new Function(
    "t", "u", "n", "a",
    "const { PI, E, sin, cos, tan, asin, acos, atan, abs, sqrt, pow, min, max, floor, ceil, round } = Math; const TAU = PI * 2; return " + source + ";"
  );
}

function drawFormula() {
  const stroke = Number(controls.stroke.value);
  const complexity = Number(controls.complexity.value);
  const accent = Number(controls.accent.value) / 100;
  const scale = Number(controls.formulaScale.value);
  const steps = 420 + complexity * 90;
  let formulaX;
  let formulaY;

  try {
    formulaX = compileFormula(controls.formulaX.value);
    formulaY = compileFormula(controls.formulaY.value);
    controls.formulaNote.textContent = tr().formulaNote;
    controls.formulaNote.classList.remove("error");
  } catch (error) {
    controls.formulaNote.textContent = error.message;
    controls.formulaNote.classList.add("error");
    drawPath(polygon(600, 600, 260, 6), true, stroke * 1.2, current().faint);
    return;
  }

  const points = [];
  const turns = controls.formulaX.value.includes("u") || controls.formulaY.value.includes("u") ? 1 + complexity / 4 : 1;
  for (let i = 0; i <= steps; i++) {
    const u = i / steps;
    const t = u * Math.PI * 2 * turns;
    const x = Number(formulaX(t, u, complexity, accent));
    const y = Number(formulaY(t, u, complexity, accent));
    if (Number.isFinite(x) && Number.isFinite(y)) {
      points.push([600 + x * scale, 600 + y * scale]);
    }
  }

  if (points.length < 2) {
    controls.formulaNote.textContent = tr().formulaErrorPoints;
    controls.formulaNote.classList.add("error");
    return;
  }

  drawPath(points, false, stroke * 1.25);

  if (!controls.formulaDetails.checked) return;

  const chordStep = Math.max(18, Math.floor(points.length / (complexity + 5)));
  for (let i = 0; i < points.length - chordStep; i += chordStep) {
    const offset = Math.floor(rand(chordStep, chordStep * 3));
    const target = points[(i + offset) % points.length];
    drawPath([points[i], target], false, rand(1, stroke * 0.75), current().faint);
  }

  for (let i = 0; i < complexity; i++) {
    const p = points[Math.floor(rand(0, points.length))];
    drawCircle(p[0], p[1], rand(10, 42 + accent * 60), rand(1, stroke * 0.75), i % 2 ? current().line : current().faint);
  }
}

function addAccentBands() {
  const count = Math.round(Number(controls.accent.value) / 18);
  ctx.save();
  ctx.globalAlpha = 0.92;
  ctx.strokeStyle = current().accent;
  ctx.lineWidth = Number(controls.stroke.value) * 2.2;
  for (let i = 0; i < count; i++) {
    drawPath([[rand(260, 540), rand(320, 850)], [rand(610, 920), rand(310, 860)]], false, ctx.lineWidth, current().accent);
  }
  ctx.restore();
}

function addGrain() {
  if (!controls.grain.checked) return;
  const image = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const data = image.data;
  for (let i = 0; i < data.length; i += 4) {
    const noise = (random() - 0.5) * 18;
    data[i] += noise;
    data[i + 1] += noise;
    data[i + 2] += noise;
  }
  ctx.putImageData(image, 0, 0);
}

function render(newSeed = false) {
  if (newSeed) compositionSeed = Math.random() * 100000;
  seed = compositionSeed;
  clear();
  setupLine();

  const style = controls.style.value;
  if (style === "constellation") drawConstellation();
  if (style === "crystal") drawCrystal();
  if (style === "polygon") drawPolygonStudy();
  if (style === "diagram") drawDiagram();
  if (style === "formula") drawFormula();

  if (style !== "formula") addAccentBands();
  ctx.shadowBlur = 0;
  addGrain();
}

function getCurrentState() {
  return {
    style: controls.style.value,
    complexity: controls.complexity.value,
    stroke: controls.stroke.value,
    accent: controls.accent.value,
    palette: paletteName,
    grain: controls.grain.checked,
    glow: controls.glow.checked,
    formulaX: controls.formulaX.value,
    formulaY: controls.formulaY.value,
    formulaScale: controls.formulaScale.value,
    formulaDetails: controls.formulaDetails.checked,
    customPalette: { ...customPalette },
    seed: compositionSeed
  };
}

function applyState(state, copy = false) {
  controls.style.value = state.style;
  controls.complexity.value = state.complexity;
  controls.stroke.value = state.stroke;
  controls.accent.value = state.accent;
  controls.grain.checked = state.grain;
  controls.glow.checked = state.glow;
  controls.formulaX.value = state.formulaX || formulaPresets.rose.x;
  controls.formulaY.value = state.formulaY || formulaPresets.rose.y;
  controls.formulaScale.value = state.formulaScale || 285;
  controls.formulaDetails.checked = state.formulaDetails ?? true;
  customPalette = { ...customPalette, ...(state.customPalette || {}) };
  controls.bgColor.value = customPalette.bg;
  controls.lineColor.value = customPalette.line;
  controls.accentColor.value = customPalette.accent;
  paletteName = state.palette || "mono";
  compositionSeed = copy ? Math.random() * 100000 : state.seed || Math.random() * 100000;
  controls.swatches.forEach((item) => item.classList.toggle("active", item.dataset.palette === paletteName));
  syncFormulaPanel();
  render(false);
}

function readLibrary() {
  try {
    return JSON.parse(localStorage.getItem(libraryKey)) || [];
  } catch {
    return [];
  }
}

function writeLibrary(items) {
  localStorage.setItem(libraryKey, JSON.stringify(items));
}

function formatDate(value) {
  const locales = { ru: "ru-RU", en: "en-US", ja: "ja-JP", es: "es-ES" };
  return new Intl.DateTimeFormat(locales[language] || "ru-RU", { day: "2-digit", month: "short" }).format(new Date(value));
}

function getParamsList(state) {
  const labels = tr().params;
  const params = [
    [labels.style, tr().styles[state.style] || state.style],
    [labels.palette, tr().palettes[state.palette] || state.palette],
    [labels.complexity, state.complexity],
    [labels.stroke, state.stroke],
    [labels.accent, state.accent],
    [labels.grain, state.grain ? tr().enabled : tr().disabled],
    [labels.glow, state.glow ? tr().enabled : tr().disabled]
  ];

  if (state.style === "formula") {
    params.push(["x(t)", state.formulaX]);
    params.push(["y(t)", state.formulaY]);
    params.push([labels.scale, state.formulaScale]);
    params.push([labels.details, state.formulaDetails ? tr().enabledPlural : tr().disabledPlural]);
  }

  return params;
}

function publishWork() {
  render(false);
  const state = getCurrentState();
  const items = readLibrary();
  const title = controls.workTitle.value.trim() || `${tr().styles[state.style]} ${items.length + 1}`;
  const work = {
    id: `${Date.now()}-${Math.round(Math.random() * 100000)}`,
    title,
    image: canvas.toDataURL("image/png"),
    likes: 0,
    liked: false,
    createdAt: new Date().toISOString(),
    state
  };

  items.unshift(work);
  writeLibrary(items);
  controls.workTitle.value = "";
  renderGallery();
  openWork(work.id);
}

function toggleLike(id) {
  const items = readLibrary();
  const work = items.find((item) => item.id === id);
  if (!work) return;
  work.liked = !work.liked;
  work.likes = Math.max(0, work.likes + (work.liked ? 1 : -1));
  writeLibrary(items);
  renderGallery();
  if (selectedWorkId === id) openWork(id);
}

function openWork(id) {
  const work = readLibrary().find((item) => item.id === id);
  if (!work) return;

  selectedWorkId = id;
  controls.dialogImage.src = work.image;
  controls.dialogTitle.textContent = work.title;
  controls.dialogStyle.textContent = `${tr().styles[work.state.style]} · ${formatDate(work.createdAt)} · ${tr().likes(work.likes)}`;
  controls.likeDialog.textContent = work.liked ? tr().unlike : tr().like;
  controls.dialogParams.innerHTML = "";

  getParamsList(work.state).forEach(([name, value]) => {
    const dt = document.createElement("dt");
    const dd = document.createElement("dd");
    dt.textContent = name;
    dd.textContent = value;
    controls.dialogParams.append(dt, dd);
  });

  if (!controls.dialog.open) controls.dialog.showModal();
}

function cloneSelectedWork() {
  const work = readLibrary().find((item) => item.id === selectedWorkId);
  if (!work) return;
  applyState(work.state, false);
  controls.workTitle.value = `${work.title} — ${tr().copy}`;
  controls.dialog.close();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderGallery() {
  const items = readLibrary();
  controls.gallery.innerHTML = "";

  if (!items.length) {
    const empty = document.createElement("div");
    empty.className = "empty-library";
    empty.textContent = tr().empty;
    controls.gallery.append(empty);
    return;
  }

  items.forEach((work) => {
    const card = document.createElement("article");
    card.className = "work-card";
    card.innerHTML = `
      <img src="${work.image}" alt="">
      <div class="work-card-body">
        <h3></h3>
        <div class="work-meta">
          <span>${tr().styles[work.state.style]} · ${formatDate(work.createdAt)}</span>
          <span>${tr().likes(work.likes)}</span>
        </div>
        <div class="card-actions">
          <button type="button" data-open="${work.id}">${tr().open}</button>
          <button type="button" data-like="${work.id}">${work.liked ? "♥" : "♡"} ${work.likes}</button>
        </div>
      </div>
    `;
    card.querySelector("h3").textContent = work.title;
    controls.gallery.append(card);
  });
}

function clearLibrary() {
  if (!readLibrary().length) return;
  const ok = confirm(tr().clearConfirm);
  if (!ok) return;
  localStorage.removeItem(libraryKey);
  renderGallery();
}

function setLabelText(control, text) {
  const label = control.closest("label");
  const node = [...label.childNodes].find((item) => item.nodeType === Node.TEXT_NODE && item.textContent.trim());
  if (node) node.textContent = `\n            ${text}\n            `;
}

function setCheckText(control, text) {
  const label = control.closest("label");
  const node = [...label.childNodes].find((item) => item.nodeType === Node.TEXT_NODE && item.textContent.trim());
  if (node) node.textContent = `\n            ${text}\n          `;
}

function updateStyleOptions() {
  [...controls.style.options].forEach((option) => {
    option.textContent = tr().styles[option.value];
  });
}

function applyLanguage() {
  language = controls.language.value;
  localStorage.setItem("geometry-studio-language", language);
  document.documentElement.lang = language;
  document.querySelector(".brand h1").textContent = tr().title;
  setLabelText(controls.language, tr().language);
  controls.generate.textContent = tr().generate;
  controls.download.title = tr().downloadTitle;
  setLabelText(controls.workTitle, tr().workTitle);
  controls.workTitle.placeholder = tr().workPlaceholder;
  controls.publish.textContent = tr().publish;
  setLabelText(controls.style, tr().style);
  setLabelText(controls.complexity, tr().complexity);
  setLabelText(controls.stroke, tr().stroke);
  setLabelText(controls.accent, tr().accent);
  setLabelText(controls.formulaScale, tr().formulaScale);
  setCheckText(controls.formulaDetails, tr().formulaDetails);
  setLabelText(controls.bgColor, tr().bgColor);
  setLabelText(controls.lineColor, tr().lineColor);
  setLabelText(controls.accentColor, tr().accentColor);
  setCheckText(controls.grain, tr().grain);
  setCheckText(controls.glow, tr().glow);
  document.querySelector(".library-head h2").textContent = tr().library;
  controls.clearLibrary.textContent = tr().clear;
  controls.dialogClose.setAttribute("aria-label", tr().close);
  controls.cloneWork.textContent = tr().clone;
  controls.formulaNote.textContent = tr().formulaNote;
  controls.formulaNote.classList.remove("error");
  updateStyleOptions();
  controls.formulaPresets.forEach((button) => {
    button.textContent = tr().formulas[button.dataset.formula];
  });
  controls.swatches.forEach((button) => {
    button.title = tr().palettes[button.dataset.palette];
  });
  renderGallery();
  if (selectedWorkId && controls.dialog.open) openWork(selectedWorkId);
}

function useCustomPalette() {
  paletteName = "custom";
  customPalette = {
    bg: controls.bgColor.value,
    line: controls.lineColor.value,
    accent: controls.accentColor.value
  };
  controls.swatches.forEach((item) => item.classList.remove("active"));
  render(false);
}

function download() {
  const link = document.createElement("a");
  link.download = `geometry-${Date.now()}.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
}

function syncFormulaPanel() {
  controls.formulaPanel.classList.toggle("active", controls.style.value === "formula");
}

controls.generate.addEventListener("click", () => render(true));
controls.download.addEventListener("click", download);
controls.publish.addEventListener("click", publishWork);
controls.clearLibrary.addEventListener("click", clearLibrary);
controls.language.addEventListener("change", () => {
  applyLanguage();
  render(false);
});
controls.dialogClose.addEventListener("click", () => controls.dialog.close());
controls.cloneWork.addEventListener("click", cloneSelectedWork);
controls.likeDialog.addEventListener("click", () => toggleLike(selectedWorkId));
controls.dialog.addEventListener("click", (event) => {
  if (event.target === controls.dialog) controls.dialog.close();
});
controls.gallery.addEventListener("click", (event) => {
  const openButton = event.target.closest("[data-open]");
  const likeButton = event.target.closest("[data-like]");
  if (openButton) openWork(openButton.dataset.open);
  if (likeButton) toggleLike(likeButton.dataset.like);
});

[controls.style, controls.complexity, controls.stroke, controls.accent, controls.formulaX, controls.formulaY, controls.formulaScale, controls.formulaDetails, controls.grain, controls.glow].forEach((control) => {
  control.addEventListener("input", () => render(false));
  control.addEventListener("change", () => {
    syncFormulaPanel();
    render(false);
  });
});

[controls.bgColor, controls.lineColor, controls.accentColor].forEach((control) => {
  control.addEventListener("input", useCustomPalette);
  control.addEventListener("change", useCustomPalette);
});

controls.formulaPresets.forEach((button) => {
  button.addEventListener("click", () => {
    const preset = formulaPresets[button.dataset.formula];
    controls.formulaX.value = preset.x;
    controls.formulaY.value = preset.y;
    controls.style.value = "formula";
    syncFormulaPanel();
    render(true);
  });
});

controls.swatches.forEach((button) => {
  button.addEventListener("click", () => {
    paletteName = button.dataset.palette;
    const next = palettes[paletteName];
    controls.bgColor.value = next.bg;
    controls.lineColor.value = next.line;
    controls.accentColor.value = next.accent;
    customPalette = { bg: next.bg, line: next.line, accent: next.accent };
    controls.swatches.forEach((item) => item.classList.toggle("active", item === button));
    render(false);
  });
});

controls.language.value = language;
syncFormulaPanel();
applyLanguage();
render(true);
renderGallery();
