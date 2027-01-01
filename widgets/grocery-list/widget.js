// A tap anywhere opens the grocery sheet. The items come from data.json, which a chat writes when it adds items. It knows no ticks.
// SET THIS: the link that a tap opens, such as your own Grocery List sheet.
const SHEET = "https://claude.ai";
// 2D ART. Each picture is a list of [path, fill] or [path, color, line width] on a field of 100 x 100.
const P = s => s.match(/[MLQCZ][^MLQCZ]*/g).map(c => [c[0], ...(c.slice(1).match(/-?[\d.]+/g) || []).map(v => v / 100)]);
const E = (x, y, rx, ry = rx, deg = 0) => { const a = deg * Math.PI / 180, k = 0.5523, at = (u, v) => [(x + u * rx * Math.cos(a) - v * ry * Math.sin(a)) / 100, (y + u * rx * Math.sin(a) + v * ry * Math.cos(a)) / 100];
  return [["M", ...at(1, 0)], ["C", ...at(1, k), ...at(k, 1), ...at(0, 1)], ["C", ...at(-k, 1), ...at(-1, k), ...at(-1, 0)], ["C", ...at(-1, -k), ...at(-k, -1), ...at(0, -1)], ["C", ...at(k, -1), ...at(1, -k), ...at(1, 0)], ["Z"]]; };
const many = (list, rx, ry, deg = 0) => list.flatMap(([x, y, d]) => E(x, y, rx, ry, d ?? deg));
const draw = (shapes, size, label) => ZStack({ width: size, height: size, label }, shapes.map(([d, color, line]) => Path({ d, width: size, height: size, ...(line ? { stroke: color, lineWidth: line * size / 100, lineCap: "round" } : { fill: color }) })));
const SHADE = "#00000026", GREEN = "#2E9E4F", LEAF = "#7ED957", CREAM = "#FFF6E5";

const CARROT = [[P("M66 30C66 14 80 8 84 6C84 18 80 26 72 32M68 32C76 24 88 22 94 24C90 34 80 36 72 36M64 32C58 20 62 10 66 4C72 12 72 24 70 32"), GREEN], [P("M58 30C68 26 78 36 73 46C62 66 40 84 12 92C18 64 38 40 58 30Z"), "#FF8A1F"], [P("M50 42L58 50M38 54L48 62M30 68L37 74"), "#D9620C", 3.4]];
const MILK = [[P("M28 36L72 36L72 94L28 94Z"), "#FFFFFF"], [P("M28 36L38 18L62 18L72 36Z"), "#DCE8FA"], [P("M38 8L62 8L62 19L38 19Z"), "#3D6BE0"], [P("M28 56C40 48 58 66 72 56L72 82L28 82Z"), "#3D6BE0"], [E(50, 69, 7), "#FFFFFF"]];
const GOODS = {
  produce: () => [...CARROT, [E(70, 74, 20, 18), "#F0412F"], [E(64, 68, 5, 4, -30), "#FFB3A6"], [P("M70 60C64 52 58 56 56 58C62 60 64 62 70 62C76 62 80 58 84 56C80 52 74 54 70 60Z"), GREEN]],
  meat: () => [[P("M14 58C6 30 34 12 62 16C94 20 98 48 78 56C62 62 60 84 40 86C24 88 18 74 14 58Z"), "#FFE3C9"], [P("M21 56C15 36 38 20 61 23C87 27 89 45 74 50C55 56 53 77 39 79C28 80 24 70 21 56Z"), "#E2414B"], [E(36, 48, 10, 8, -20), "#FFE3C9"], [E(36, 48, 5, 4, -20), "#E9B98E"], [P("M56 34C62 32 68 34 72 38M50 62C54 56 58 52 62 50"), "#FF9A9A", 3.4]],
  fish: () => [[P("M68 52C80 38 90 32 96 30C92 44 92 60 96 74C88 72 78 64 68 52Z"), "#2B59C9"], [P("M36 32C46 14 60 18 66 30Z"), "#2B59C9"], [P("M4 54C16 26 56 20 78 52C56 84 16 82 4 54Z"), "#4F8BFF"], [P("M8 60C22 78 54 80 76 54C56 66 28 70 8 60Z"), "#CFE0FF"], [E(22, 48, 6), "#FFFFFF"], [E(21, 48, 3), "#1F1B3A"], [P("M36 38C41 48 41 58 36 66M50 42C53 48 53 54 50 60M60 46C62 50 62 53 60 57"), "#2B59C9", 3]],
  dairy: () => [...MILK.map(([d, ...o]) => [d.map(([c, ...v]) => [c, ...v.map((x, i) => i % 2 ? x : x - 0.16)]), ...o]), [P("M48 70L92 52L96 70L96 94L48 94Z"), "#FFC21A"], [P("M48 70L92 52L96 70Z"), "#FFE27A"], [many([[62, 82], [78, 78], [86, 88]], 4.6), "#E09A00"]],
  bread: () => [[P("M10 44C10 22 90 22 90 44C90 54 84 56 82 58L82 84L18 84L18 58C16 56 10 54 10 44Z"), "#C9762B"], [P("M17 44C17 29 83 29 83 44C83 51 77 53 75 55L75 77L25 77L25 55C23 53 17 51 17 44Z"), "#FFD9A0"], [P("M38 46L46 58M54 46L62 58"), "#E9A95C", 4]],
  cans: () => [[P("M24 22L76 22L76 82C76 94 24 94 24 82Z"), "#C9D3E3"], [P("M24 36C24 44 76 44 76 36L76 74C76 82 24 82 24 74Z"), "#F0412F"], [E(50, 22, 26, 8), "#EEF3FA"], [E(50, 22, 19, 5), "#AEBBD0"], [E(50, 60, 13, 12), "#FFF6E5"], [many([[45, 58, 30], [55, 58, -30], [50, 66, 0]], 5, 3.4), "#7A1020"]],
  frozen: () => [[P("M50 74L50 94"), "#E9B97A", 9], [P("M28 34C28 2 72 2 72 34L72 70C72 78 68 80 62 80L38 80C32 80 28 78 28 70Z"), "#FF5C8A"], [P("M28 42L72 42L72 60L28 60Z"), "#FFC21A"], [P("M28 60L72 60L72 70C72 78 68 80 62 80L38 80C32 80 28 78 28 70Z"), "#35CDBE"], [P("M38 24L38 66"), "#FFFFFF80", 5]],
  world: () => [[P("M58 4L46 46M72 6L54 46"), "#8C4A2E", 4.5], [P("M16 46C18 34 32 42 36 34C44 28 52 40 60 34C70 30 82 36 84 46Z"), "#FFD052"], [P("M14 46L86 46L76 92L24 92Z"), "#F0412F"], [E(50, 69, 13), "#FFD052"], [P("M43 69L57 69M50 62L50 76"), "#F0412F", 3.4]],
  extras: () => [[P("M42 10L68 10L68 24L42 24Z"), "#F0412F"], [P("M42 14L28 14M44 24C44 32 40 34 38 38"), "#F0412F", 6], [P("M44 24L64 24L64 34C76 40 78 48 78 58L78 86C78 92 74 94 70 94L38 94C34 94 30 92 30 86L30 58C30 48 32 40 44 34Z"), "#8B5CF6"], [P("M30 58L78 58L78 78L30 78Z"), "#FFFFFF"], [P("M54 60L57 66L63 68L57 70L54 76L51 70L45 68L51 66Z"), "#FFC21A"], [many([[16, 8], [14, 16], [18, 23]], 3), "#FFFFFF"]],
};
const AISLES = [[/produce|fruit|veg/, "produce"], [/sea|fish/, "fish"], [/meat/, "meat"], [/dairy/, "dairy"], [/bread|baker/, "bread"], [/can|dry|pantry/, "cans"], [/froz/, "frozen"], [/asian|inter/, "world"]];
const goods = (name, size) => draw(GOODS[(AISLES.find(([re]) => re.test(name.toLowerCase())) || [0, "extras"])[1]](), size);
const into = (shapes, k, x, y) => shapes.map(([d, c, line]) => [d.map(([op, ...v]) => [op, ...v.map((n, i) => n * k + (i % 2 ? y : x) / 100)]), c, line && line * k]);
// The bag: bread, carrot, milk and an apple look out of it.
const BAG = [[E(50, 95, 40, 4), SHADE], ...into(MILK, 0.56, 42, 2), [P("M24 60C10 34 6 16 14 8C24 2 34 20 42 50Z"), "#E9A44C"], [P("M15 20L23 15M19 31L29 26M24 42L34 37"), "#FFDDA3", 3.6], ...into([CARROT[0]], 0.5, 8, 4), [P("M38 22C44 16 54 18 54 26L48 60L36 60Z"), "#FF8A1F"], [P("M40 30L46 32M42 40L48 41"), "#D9620C", 2.4], [E(76, 42, 13), "#F0412F"], [P("M76 30C76 26 78 23 81 22"), "#6B3419", 2.6],
  [P("M14 48L22 53L30 48L38 53L46 48L54 53L62 48L70 53L78 48L86 48L82 95L18 95Z"), "#D9A066"], [P("M70 53L78 48L86 48L82 95L70 95Z"), "#BF8448"], [P("M43 86C27 73 29 62 37 62C41 62 43 65 44 67C45 65 47 62 51 62C59 62 60 74 43 86Z"), "#F0412F"]];

const INK = { light: "#1F1B3A", dark: "#FFFFFF" }, FIRST = { light: "#FFC83D", dark: "#7A4300" }, FULL = { maxWidth: "infinity", maxHeight: "infinity" };
const GROUNDS = [{ light: "#B4E66A", dark: "#2C6428" }, { light: "#FF9DBB", dark: "#86224F" }, { light: "#7CC8FF", dark: "#1B4A94" }, { light: "#FFA366", dark: "#8F3510" }, { light: "#35CDBE", dark: "#0C5C60" }, { light: "#C9A9FF", dark: "#4E2A96" }, { light: "#FFC83D", dark: "#7A4300" }];
const t = (s, font, weight, o = {}) => Text(String(s), { font, weight, color: INK, lineLimit: 1, ...o });
const str = v => (typeof v === "string" ? v.trim() : ""), names = v => (Array.isArray(v) ? v : []).map(str).filter(Boolean);
const short = name => name.replace(/^canned.*/i, "Canned").replace(/^bread.*/i, "Bread").replace(/^inter.*/i, "World");
// No more than `max` sections: the smallest ones go into one tile.
const squash = (all, max) => { if (all.length <= max) return all; const keep = [...all].sort((a, b) => b.n - a.n).slice(0, max - 1), rest = all.filter(s => !keep.includes(s)); return [...all.filter(s => keep.includes(s)), { name: "Other", n: rest.reduce((n, s) => n + s.n, 0) }]; };

widget = {
  layout: 2,
  initialState: { total: 0, staples: 0, sections: [] }, refreshMinutes: 60,
  async load(ctx) {
    const d = storage.get("data", null) || {}, s = ctx.state;
    s.sections = (Array.isArray(d.sections) ? d.sections : []).filter(x => x && str(x.name)).map(x => ({ name: str(x.name), n: names(x.items).length })).filter(x => x.n).slice(0, 10);
    s.total = s.sections.reduce((n, x) => n + x.n, 0);
    s.staples = names(d.staples).length;
  },
  render(ctx) {
    const s = ctx.state, f = ctx.family, w = ctx.width, h = ctx.height, small = f === "small", medium = f === "medium", xl = f === "extraLarge", wide = f === "extraWide";
    const root = kid => ZStack({ fullBleed: true, padding: 0, ...FULL, containerBackground: { linear: [FIRST, FIRST] }, tint: "#F0412F", color: INK, design: "rounded" }, kid);
    const open = (o, kid) => Link(SHEET, { ...o }, kid), bag = size => draw(BAG, size, "Grocery bag");
    const words = (z, y) => VStack({ align: "leading", spacing: 0 }, t(s.total, z, "bold", { minScale: 0.7, accentable: true }), t(s.total === 1 ? "item" : "items", y, "semibold"));
    const extra = s.staples && s.total ? t("+ " + s.staples + " staples", 15, "regular", { opacity: 0.8 }) : null;
    // The front: the bag and the count.
    if (small || !s.total) return root(open({ width: w - 16, height: h - 16 }, VStack({ align: "center", spacing: 2, width: w - 16, height: h - 16 }, bag(Math.min(w, h) * 0.6), t(s.total ? s.total + (s.total === 1 ? " item" : " items") : "No groceries", s.total ? 20 : 15, "bold", { minScale: 0.8, accentable: true }))));
    const grid = (list, columns, gw, gh, edge) => { const rows = []; for (let i = 0; i < list.length; i += columns) rows.push(list.slice(i, i + columns)); const rh = gh / rows.length;
      return VStack({ spacing: 0, width: gw, height: gh }, rows.map((row, r) => HStack({ spacing: 0, width: gw, height: rh }, row.map((x, c) => { const a = gw / row.length, rim = { leading: c || edge.left ? 4 : 8, trailing: c < row.length - 1 ? 4 : 8, top: r || edge.top ? 4 : 8, bottom: r < rows.length - 1 ? 4 : 8 }, room = Math.min(rh - 12, medium ? 38 : xl || wide ? 84 : 60);
        return ZStack({ width: a, height: rh }, Rectangle({ fill: GROUNDS[(r * columns + c) % GROUNDS.length], width: a, height: rh }), VStack({ spacing: 0, width: a, height: rh, padding: rim }, open(FULL, HStack({ spacing: medium ? 4 : 10, ...FULL, frameAlign: "leading", padding: { leading: medium ? 2 : c ? 10 : 12 } }, goods(x.name, room),
          VStack({ align: "leading", spacing: 0, maxWidth: "infinity", frameAlign: "leading" }, t(x.n, medium ? 17 : 20, "bold"), t(short(x.name), medium ? 13 : 15, "semibold", { minScale: 0.8 })))))); })))); };
    if (medium || wide) { const a = medium ? 124 : 300; return root(HStack({ spacing: 0, width: w, height: h }, ZStack({ width: a, height: h }, VStack({ spacing: 0, width: a, height: h, padding: { leading: 8, trailing: 4, vertical: 8 } }, open(FULL, medium
        ? VStack({ align: "leading", spacing: 2, ...FULL, frameAlign: "leading", padding: { leading: 12 } }, bag(84), t(s.total + (s.total === 1 ? " item" : " items"), 20, "bold", { minScale: 0.8, accentable: true }))
        : VStack({ align: "leading", spacing: 8, ...FULL, frameAlign: "leading", padding: { leading: 20 } }, bag(210), words(48, 20), extra)))), grid(squash(s.sections, medium ? 6 : 10), 2, w - a, h, { left: true }))); }
    const top = xl ? 190 : 122;
    return root(VStack({ spacing: 0, width: w, height: h }, VStack({ spacing: 0, width: w, height: top, padding: { horizontal: 8, top: 8, bottom: 4 } }, open(FULL, HStack({ spacing: 20, ...FULL, padding: { leading: 12 } }, VStack({ align: "leading", spacing: 4, maxWidth: "infinity", frameAlign: "leading" }, words(48, 20), extra), bag(top - 16)))), grid(squash(s.sections, 10), 2, w, h - top, { top: true })));
  },
  extraWide: ctx => widget.render(ctx),
  lockScreen: {
    circular: ctx => VStack({ spacing: 0 }, Icon("basket", { font: 17, style: "fill" }), Text(String(ctx.state.total), { font: 17, weight: "semibold", lineLimit: 1, minScale: 0.6 })),
    rectangular: ctx => VStack({ align: "leading", spacing: 0, maxWidth: "infinity", frameAlign: "leading" }, Text("Groceries", { font: 15, weight: "semibold", lineLimit: 1 }), Text(ctx.state.total ? ctx.state.total + (ctx.state.total === 1 ? " item" : " items") : "Nothing added", { font: 15, lineLimit: 1 }), ctx.state.staples ? Text("+ " + ctx.state.staples + " staples", { font: 15, color: "secondary", lineLimit: 1 }) : null),
    inline: ctx => Text(ctx.state.total ? "Groceries: " + ctx.state.total : "No groceries", { lineLimit: 1 }),
  },
};
