// A tap anywhere opens the Cooking project. The plan comes from data.json, which a chat writes with each new plan.
// SET THIS: the link that a tap opens, such as your own Claude project.
const PLAN = "https://claude.ai";
// 2D ART. Each picture is a list of [path, fill] or [path, color, line width] on a field of 100 x 100.
const P = s => s.match(/[MLQCZ][^MLQCZ]*/g).map(c => [c[0], ...(c.slice(1).match(/-?[\d.]+/g) || []).map(v => v / 100)]);
const E = (x, y, rx, ry = rx, deg = 0) => { const a = deg * Math.PI / 180, k = 0.5523, at = (u, v) => [(x + u * rx * Math.cos(a) - v * ry * Math.sin(a)) / 100, (y + u * rx * Math.sin(a) + v * ry * Math.cos(a)) / 100];
  return [["M", ...at(1, 0)], ["C", ...at(1, k), ...at(k, 1), ...at(0, 1)], ["C", ...at(-k, 1), ...at(-1, k), ...at(-1, 0)], ["C", ...at(-1, -k), ...at(-k, -1), ...at(0, -1)], ["C", ...at(k, -1), ...at(1, -k), ...at(1, 0)], ["Z"]]; };
const many = (list, rx, ry, deg = 0) => list.flatMap(([x, y, d]) => E(x, y, rx, ry, d ?? deg));
const draw = (shapes, size, label) => ZStack({ width: size, height: size, label }, shapes.map(([d, color, line]) => Path({ d, width: size, height: size, ...(line ? { stroke: color, lineWidth: line * size / 100, lineCap: "round" } : { fill: color }) })));
const SHADE = "#00000026", GREEN = "#2E9E4F", LEAF = "#7ED957", CREAM = "#FFF6E5";

const STEAM = [P("M36 26C30 20 42 14 36 6M52 24C46 18 58 12 52 4M68 26C62 20 74 14 68 6"), "#FFFFFFCC", 3.5];
const MOUND = P("M12 50C18 34 36 30 50 30C64 30 82 34 88 50C80 60 20 60 12 50Z");
// A bowl: what lies in it stands behind its front wall.
const bowl = (color, deep, ...inside) => [[E(50, 93, 32, 4), SHADE], [E(50, 49, 43, 12), CREAM], ...inside, [P("M36 86L64 86L61 94L39 94Z"), deep], [P("M7 49C9 78 28 90 50 90C72 90 91 78 93 49C80 62 20 62 7 49Z"), color],
  [P("M12 68C20 84 34 90 50 90C66 90 80 84 88 68C76 79 64 82 50 82C36 82 24 79 12 68Z"), deep], [P("M7 49C20 62 80 62 93 49"), CREAM, 3]];
const plate = (...on) => [[E(52, 56, 45), SHADE], [E(50, 52, 45), "#FFFFFF"], [E(50, 52, 35), "#E4ECF7"], ...on];
const sprig = [[P("M26 80C38 78 50 74 62 68M30 70C40 70 50 66 60 60"), "#6CC04A", 4.5], [many([[64, 66], [70, 62], [72, 70], [66, 73], [62, 58], [68, 55], [77, 65]], 5.5), GREEN], [many([[66, 64], [72, 66], [66, 56]], 2.4), LEAF]];
const lemon = [[E(27, 32, 10), "#FFC21A"], [E(27, 32, 7.8), "#FFF1A1"], [P("M27 25L27 39M21 28.5L33 35.5M21 35.5L33 28.5"), "#FFC21A", 1.6]];
const FOOD = {
  chili: () => [STEAM, ...bowl("#1FA7B8", "#14808F", [MOUND, "#C62F1F"], [many([[24, 46, 20], [38, 38, -30], [56, 36, 15], [72, 42, 40], [48, 49, 0], [64, 51, -20]], 5.4, 3.6), "#7A1020"], [many([[31, 42, 50], [46, 42, 10], [65, 44, -40], [80, 49, 0], [36, 51, 20]], 4.6, 3), "#2A1512"], [many([[42, 34, 10], [60, 43, 45], [28, 51, 0], [76, 46, 20]], 3.4, 2.4), "#FFC21A"], [many([[52, 32, 40], [57, 31, -35], [34, 36, 30], [70, 37, -30]], 4, 2.2), LEAF])],
  salmon: () => plate([P("M20 50C17 33 42 24 66 27C84 30 86 43 76 50C58 62 24 66 20 50Z"), "#D9483B"], [P("M20 46C17 29 42 20 66 23C84 26 86 39 76 46C58 58 24 62 20 46Z"), "#FF8360"], [P("M36 27C31 36 33 46 39 54M49 23C44 33 46 43 52 50M62 23C58 31 60 39 65 46"), "#FFD2BF", 2.6], ...sprig, ...lemon),
  steak: () => plate([P("M20 46C16 26 40 18 62 22C86 26 86 46 70 50C56 54 54 62 40 62C28 62 22 56 20 46Z"), "#FFE3C9"], [P("M25 45C22 31 42 23 61 27C79 30 80 43 67 46C54 49 50 57 40 57C31 57 26 53 25 45Z"), "#B5463A"], [P("M36 34L44 46M48 30L56 42M60 30L67 40"), "#6E2018", 3], ...sprig),
  chicken: () => plate([P("M30 64L18 76"), "#FFFFFF", 7], [many([[15, 75], [19, 80]], 5), "#FFFFFF"], [P("M26 66C22 44 44 18 66 22C86 26 84 54 64 60C50 64 38 72 26 66Z"), "#D9762B"], [P("M42 42C48 32 58 28 68 30"), "#FFC27A", 4], [P("M44 76C54 78 66 74 74 68"), "#6CC04A", 4.5], [many([[76, 66], [80, 62], [81, 70], [74, 72]], 5), GREEN]),
  pasta: () => bowl("#3D6BE0", "#2A4BB0", [MOUND, "#FFD052"], [P("M18 46C28 34 40 54 52 40M34 36C46 30 58 50 72 36M50 48C62 38 74 54 84 46M24 52C36 44 44 56 56 50"), "#F09A1F", 2.6], [P("M34 36C42 24 62 24 68 36C66 46 38 48 34 36Z"), "#E23D28"], [many([[42, 36], [54, 32], [61, 39]], 5, 3.8), "#8C3B2E"], [many([[48, 27, 30], [56, 26, -30]], 6, 3), GREEN]),
  pie: () => [STEAM, [E(50, 90, 38, 4), SHADE], [P("M12 58L88 58L79 88L21 88Z"), "#3D6BE0"], [P("M16 70L84 70L82 77L18 77Z"), "#FFFFFF55"], [P("M9 58C14 26 86 26 91 58Z"), "#F2A541"], [many([[12, 58], [23, 58], [34, 58], [45, 58], [56, 58], [67, 58], [78, 58], [88, 58]], 6.4, 5), "#D97E22"], [P("M50 38L50 48M36 41L39 50M64 41L61 50"), "#A65512", 3]],
  rice: () => bowl("#E23D5B", "#AF2443", [MOUND, "#FFFFFF"], [P("M18 47C24 36 38 32 48 34C46 46 30 54 18 47Z"), "#8C4A2E"], [P("M24 46L40 38M30 49L44 42"), "#5E2C18", 2.4], [E(66, 41, 13, 8), "#FFF6E5"], [E(66, 40, 6.5, 4.6), "#FFB81F"], [many([[50, 48, 30], [54, 34, -20], [44, 52, 0], [58, 51, 40]], 3.4, 2), GREEN]),
  curry: () => [[E(80, 32, 20, 12, -50), "#D99145"], [E(80, 31, 17, 9.5, -50), "#FFD9A0"], [many([[76, 37], [82, 28], [87, 21]], 2.4), "#C47A2C"], ...bowl("#6A3FC8", "#4A2699", [MOUND, "#F58220"], [P("M28 46C32 36 50 36 54 44C56 52 42 52 42 46"), "#FFF1DC", 3], [many([[64, 38], [72, 46], [32, 38], [62, 50]], 5.6, 4), "#C9501A"], [many([[56, 34, 30], [61, 33, -30], [78, 42, 20]], 4, 2.2), LEAF])],
  soup: () => [STEAM, ...bowl("#FF7A3D", "#D1521B", [E(50, 49, 38, 9.5), "#9CCB3B"], [P("M30 49C38 43 52 45 50 50C48 54 36 53 38 49"), "#FFF6E5", 2.4], [many([[62, 46], [72, 50], [66, 53]], 3.6, 2.4, 20), "#E9A44C"], [many([[26, 46, 20], [56, 52, 0]], 3.6, 2.2), GREEN])],
  tacos: () => [[E(50, 88, 42, 5), SHADE], [P("M30 70C24 34 52 14 74 26C92 36 92 62 84 74Z"), "#E8A93A"], [many([[36, 40, 20], [48, 28, -20], [64, 23, 10], [78, 30, 30]], 9, 7), LEAF], [many([[34, 48], [54, 25], [72, 26]], 5), "#F0412F"], [many([[30, 54, 40], [43, 36, -30], [59, 25, 10]], 7, 4), "#C9501A"], [P("M10 82C6 48 32 28 54 36C74 44 78 68 72 84C52 90 28 90 10 82Z"), "#FFC94D"], [many([[26, 62], [40, 52], [56, 60], [44, 74], [62, 76], [24, 76]], 2.6, 2), "#E8A93A"]],
  tinga: () => bowl("#1FA7B8", "#14808F", [MOUND, "#FFFFFF"], [P("M16 48C20 34 38 28 54 33C58 42 46 54 30 54C24 54 18 52 16 48Z"), "#D9531E"], [P("M22 47C30 38 38 46 50 36M26 51C36 46 42 50 52 42M28 40C36 34 42 38 48 33"), "#FF9A5C", 2.6], [P("M60 46C60 36 70 32 82 42C78 50 68 54 60 46Z"), "#3F9B3A"], [P("M63 46C64 39 71 36 79 42C75 48 68 50 63 46Z"), "#D6EE8A"], [many([[56, 51], [64, 53]], 4), "#F0412F"], [many([[40, 33, 30], [34, 46, -30], [56, 36, 20]], 3.8, 2), LEAF]),
  plainrice: () => [STEAM, ...bowl("#3D6BE0", "#2A4BB0", [P("M12 50C16 26 36 22 50 22C64 22 84 26 88 50C80 60 20 60 12 50Z"), "#FFFFFF"], [many([[28, 42, 30], [38, 32, -20], [50, 40, 10], [62, 31, 40], [72, 43, -30], [44, 50, 0], [60, 50, 20], [52, 28, -10]], 3.6, 1.7), "#CFDAEC"])],
  lentils: () => [STEAM, ...bowl("#8B5CF6", "#6537CC", [E(50, 49, 38, 9.5), "#E8931F"], [many([[24, 49, 0], [36, 53, 20], [46, 45, -20], [58, 54, 10], [70, 46, 0], [78, 51, 30]], 3.2, 2.2), "#8C4A1E"], [many([[33, 46, 20], [66, 51, -20], [50, 51, 0]], 4, 2.8), "#F0412F"], [many([[42, 50, 30], [58, 46, -30], [74, 48, 20]], 3.8, 2.2), GREEN])],
  shepherd: () => [STEAM, [E(50, 90, 42, 4), SHADE], [P("M4 58L96 58"), "#1FA7B8", 8], [P("M10 54L90 54L84 84C83 88 80 89 76 89L24 89C20 89 17 88 16 84Z"), "#1FA7B8"], [P("M15 62L85 62L83 74L17 74Z"), "#8C4A2E"], [many([[26, 68], [44, 66], [62, 70], [76, 67]], 3.2), "#FF9326"], [many([[35, 70], [53, 70], [70, 66]], 2.6), LEAF], [many([[18, 52], [34, 46], [50, 43], [66, 46], [82, 52], [50, 54], [32, 55], [68, 55]], 11, 9), "#FFE3A3"], [P("M22 48C28 42 34 42 38 46M44 42C50 36 56 38 60 43M66 48C72 44 78 46 80 51"), "#E0A03C", 3], [many([[40, 52, 30], [58, 51, -30]], 3.6, 2), GREEN]],
  paella: () => [[P("M4 52L96 52"), "#F2A541", 9], [E(52, 56, 42), SHADE], [E(50, 52, 42), "#3A3550"], [E(50, 52, 36), "#FFC21A"], [P("M34 34C26 40 30 52 40 48M62 30C74 32 74 46 62 46M46 66C50 76 66 74 64 62"), "#FF7A59", 7], [many([[50, 38], [56, 56], [36, 60], [72, 56], [48, 52], [58, 80], [30, 70]], 3), GREEN], [P("M42 56L50 62M60 66L70 70M28 50L32 60"), "#E23D28", 3.6]],
  salad: () => bowl("#8B5CF6", "#6537CC", [many([[24, 38, 20], [42, 27, -20], [62, 26, 10], [78, 37, -30]], 15, 12), GREEN], [many([[32, 40, 30], [52, 34, 0], [70, 40, -20]], 12, 9), LEAF], [many([[40, 40], [66, 32]], 7), "#F0412F"], [many([[38, 38], [64, 30]], 2), "#FFB3A6"], [many([[53, 24, 10], [78, 46, 0], [26, 47, 0]], 6, 4.6), "#FF9326"], [P("M47 46C50 38 60 38 62 46M20 34C22 27 31 26 34 32"), "#FFD93D", 4], [P("M60 46C62 39 73 39 75 46"), "#C04BB5", 2.6]),
  yogurt: () => bowl("#FF5C8A", "#D1386A", [MOUND, "#FFFFFF"], [many([[22, 48], [29, 43], [31, 51], [37, 46], [25, 40]], 4, 3), "#D98B3A"], [many([[56, 48], [64, 52], [66, 43], [74, 49]], 4.8), "#4056C8"], [many([[55, 46.6], [65, 41.6], [73, 47.6]], 1.4), "#A9B8FF"], [P("M40 30C46 24 56 26 56 34C56 42 48 46 46 46C42 44 36 36 40 30ZM66 26C73 23 80 29 77 36C75 42 68 42 66 41C62 38 61 29 66 26Z"), "#EF2D42"], [many([[45, 33], [50, 36], [46, 40], [70, 31], [72, 36]], 1.1), "#FFD93D"], [many([[44, 27, 30], [51, 26, -30], [68, 24, 0]], 4.4, 2), GREEN]),
  fruit: () => bowl("#1FA7B8", "#14808F", [MOUND, "#FFD93D"], [many([[26, 42], [60, 34]], 10, 9), "#EF2D42"], [many([[43, 35], [74, 42]], 9, 8), "#FF9326"], [many([[38, 48], [55, 47], [66, 47]], 5), "#4056C8"], [many([[50, 29, 30], [30, 34, -20]], 5, 2.4), GREEN]),
  oats: () => bowl("#FF9326", "#D46A0C", [MOUND, "#EBCB9A"], [many([[28, 44, 20], [50, 50, 0], [70, 46, -20]], 3, 2), "#C99B5C"], [many([[40, 40], [47, 36], [50, 43]], 5), "#4056C8"], [many([[62, 38], [68, 43]], 5.4), "#EF2D42"]),
  pancakes: () => [[E(50, 88, 44, 8), "#FFFFFF"], [P("M18 76C18 92 82 92 82 76Z"), "#C9762B"], [E(50, 76, 32, 9), "#F7C06A"], [P("M18 62C18 78 82 78 82 62Z"), "#C9762B"], [E(50, 62, 32, 9), "#F7C06A"], [P("M18 48C18 64 82 64 82 48Z"), "#C9762B"], [E(50, 48, 32, 10), "#F7C06A"], [P("M26 46C34 38 66 38 74 46C80 54 72 54 72 66C70 72 66 70 66 62C62 54 46 54 42 58C42 68 36 68 35 58C32 52 24 52 26 46Z"), "#8C3F14"], [P("M42 40L54 36L62 42L50 47Z"), "#FFE873"], [P("M42 40L50 47L50 52L42 45ZM50 47L62 42L62 47L50 52Z"), "#FFC93C"]],
  cookies: () => [[E(40, 58, 32), SHADE], [E(38, 55, 32), "#DB9A4F"], [E(66, 38, 26), SHADE], [E(67, 35, 26), "#F0B566"], [many([[24, 46], [34, 64], [48, 72], [22, 64], [60, 28], [76, 26], [68, 42], [82, 42], [54, 42]], 4.6, 4), "#5E2C18"]],
  coffee: () => [STEAM, [E(46, 92, 34, 4), SHADE], [P("M74 50C96 46 96 76 70 74"), "#E23D5B", 7], [P("M16 42L76 42C76 74 68 90 46 90C24 90 16 74 16 42Z"), "#FF5C7A"], [E(46, 42, 30, 8), CREAM], [E(46, 42, 25, 6), "#6B3419"]],
  pot: () => [STEAM, [E(50, 91, 36, 4), SHADE], [P("M8 54L92 54"), "#B3261E", 8], [P("M16 46L84 46L80 82C79 88 74 90 68 90L32 90C26 90 21 88 20 82Z"), "#F0412F"], [P("M14 46C18 30 82 30 86 46Z"), "#FF7A59"], [E(50, 32, 6, 4), "#3A3550"], [P("M28 56L30 76"), "#FFFFFF88", 4]],
};
const KINDS = [[/shepherd|cottage pie/, "shepherd"], [/lentil|dal\b/, "lentils"], [/(tinga|chicken).*bowl/, "tinga"], [/taco|tinga|burrito|quesadilla/, "tacos"], [/gyudon|beef.*(rice|bowl)/, "rice"],
  [/chili|stew/, "chili"], [/salmon|fish|trout|cod|tuna/, "salmon"], [/pancake|waffle/, "pancakes"], [/cookie/, "cookies"], [/fruit/, "fruit"], [/yogurt|granola/, "yogurt"], [/oat|porridge/, "oats"], [/salad|slaw|greens/, "salad"], [/paella/, "paella"], [/pasta|spaghetti|noodle|lasagn/, "pasta"], [/pie/, "pie"],
  [/butter chicken|curry|masala|tikka/, "curry"], [/soup|broth|chowder/, "soup"], [/steak|beef|pork|chop|lamb/, "steak"], [/chicken|turkey|tinga/, "chicken"], [/rice|bowl/, "plainrice"], [/coffee/, "coffee"]];
// The picture goes by the name of the dish. A dish that none of them fits gets the pot.
const food = (name, size) => draw(FOOD[(KINDS.find(([re]) => re.test(name.toLowerCase())) || [0, "pot"])[1]](), size);

const INK = { light: "#1F1B3A", dark: "#FFFFFF" }, NIGHT = { light: "#FFC83D", dark: "#7A4300" };
const GROUNDS = [NIGHT, { light: "#35CDBE", dark: "#0C5C60" }, { light: "#FF9DBB", dark: "#86224F" }, { light: "#7CC8FF", dark: "#1B4A94" }, { light: "#B4E66A", dark: "#2C6428" }, { light: "#FFA366", dark: "#8F3510" }];
const t = (s, font, weight, o = {}) => Text(String(s), { font, weight, color: INK, lineLimit: 1, ...o });
const str = v => (typeof v === "string" ? v.trim() : ""), list = v => (Array.isArray(v) ? v : []);
// 1 dish. Low tiles have the words beside the picture, high ones under it.
const tile = (dish, w, h, o) => { const flat = h < 125, art = flat ? Math.min(h - 6, w < 150 ? 54 : 68) : Math.min(w - 20, h - 78), z = o.font;
  return flat ? HStack({ spacing: 4, width: w, height: h, padding: { leading: o.lead, trailing: 4 } }, t(dish.name, z, "bold", { minScale: 0.85, lineLimit: h < 52 ? 2 : 3, textAlign: "leading", maxWidth: "infinity", frameAlign: "leading" }), food(dish.name, art))
    : VStack({ spacing: 0, width: w, height: h, padding: { horizontal: 8, bottom: 12 } }, Spacer({ minLength: 0 }), food(dish.name, art), Spacer({ minLength: 2 }), t(dish.name, z, "bold", { lineLimit: 2, minScale: 0.8, textAlign: "center" }), o.note ? t(dish.note, 13, "regular", { padding: { top: 6 }, opacity: 0.8, minScale: 0.85 }) : null); };
// The tiles fill the widget. An odd last one takes the whole row.
const mosaic = (dishes, columns, w, h, cell) => { const rows = []; for (let i = 0; i < dishes.length; i += columns) rows.push(dishes.slice(i, i + columns)); const rh = h / rows.length;
  return VStack({ spacing: 0, width: w, height: h }, rows.map((row, r) => HStack({ spacing: 0, width: w, height: rh }, row.map((d, c) => cell(d, r * columns + c, w / row.length, rh, { leading: c ? 4 : 8, trailing: c < row.length - 1 ? 4 : 8, top: r ? 4 : 8, bottom: r < rows.length - 1 ? 4 : 8 }))))); };

widget = {
  layout: 2,
  initialState: { dinners: [], side: null, morning: null }, refreshMinutes: 60,
  async load(ctx) {
    const d = storage.get("data", null) || {}, s = ctx.state, side = list(d.sides).map(str).filter(Boolean), [meal, ...more] = list(d.breakfast).map(str).filter(Boolean);
    s.dinners = list(d.dinners).filter(x => x && str(x.name)).slice(0, 3).map(x => ({ name: str(x.name), note: str(x.time) || "Dinner" }));
    s.side = side.length ? { name: side.slice(0, 2).join(", "), note: "Side" } : null;
    s.morning = meal ? { name: meal, note: more.length ? "Breakfast + " + more[0].toLowerCase() : "Breakfast" } : null;
  },
  render(ctx) {
    const s = ctx.state, f = ctx.family, w = ctx.width, h = ctx.height, small = f === "small", all = [...s.dinners, s.side, s.morning].filter(Boolean);
    const root = kid => ZStack({ fullBleed: true, padding: 0, maxWidth: "infinity", maxHeight: "infinity", containerBackground: { linear: [NIGHT, NIGHT] }, tint: "#F0412F", color: INK, design: "rounded" }, kid);
    if (!all.length) return root(Link(PLAN, { width: w - 16, height: h - 16 }, VStack({ spacing: 8, width: w - 16, height: h - 16, padding: 12 }, food("pot", Math.min(w, h) * 0.5), t("No meals yet", 15, "bold"))));
    const dishes = small && s.dinners.length ? s.dinners : all;
    const columns = small ? 1 : f === "extraWide" ? Math.min(dishes.length, 5) : 2, o = { font: small || f === "medium" ? 13 : f === "large" ? 15 : 17, note: !small && f !== "medium" };
    // Each tile is a Link of its own, 8 from the rim of the widget and 4 from its neighbors.
    return root(mosaic(dishes, columns, w, h, (d, i, a, b, rim) => ZStack({ width: a, height: b }, Rectangle({ fill: GROUNDS[i % GROUNDS.length], width: a, height: b }),
      VStack({ spacing: 0, width: a, height: b, padding: rim }, Link(PLAN, { maxWidth: "infinity", maxHeight: "infinity" }, tile(d, a - rim.leading - rim.trailing, b - rim.top - rim.bottom, { ...o, lead: rim.leading > 4 ? 12 : 10 }))))));
  },
  extraWide: ctx => widget.render(ctx),
  lockScreen: {
    circular: ctx => VStack({ spacing: 0 }, Icon("fork-knife", { font: 17, style: "fill" }), Text(ctx.state.dinners.length ? String(ctx.state.dinners.length) : "–", { font: 17, weight: "semibold", lineLimit: 1 })),
    rectangular: ctx => { const [a, b] = ctx.state.dinners; return VStack({ align: "leading", spacing: 0, maxWidth: "infinity", frameAlign: "leading" }, Text("Dinners", { font: 15, weight: "semibold", lineLimit: 1 }), Text(a ? a.name : "None planned", { font: 15, lineLimit: 1, minScale: 0.6 }), b ? Text(b.name, { font: 15, lineLimit: 1, minScale: 0.6 }) : null); },
    inline: ctx => Text(ctx.state.dinners[0] ? ctx.state.dinners[0].name : "No meals planned", { lineLimit: 1 }),
  },
};
