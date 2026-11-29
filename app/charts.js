// Nippon in Numbers — small SVG charts, drawn by hand, no library.
//
// Every chart is plain inline SVG built from the numbers in data.js: a line
// chart with an area fill, a vertical bar chart, horizontal bars and a
// donut. Nothing here fetches anything; the numbers are already in the page.

function svgOpen(w, h, label) {
  return `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" preserveAspectRatio="xMidYMid meet">`;
}

function niceTicks(min, max, count) {
  const span = max - min || 1;
  const step = span / count;
  const mag = Math.pow(10, Math.floor(Math.log10(step)));
  const norm = step / mag;
  const nice = norm < 1.5 ? 1 : norm < 3.5 ? 2 : norm < 7.5 ? 5 : 10;
  const size = nice * mag;
  const start = Math.ceil(min / size) * size;
  const ticks = [];
  for (let v = start; v <= max + size * 0.001; v += size) ticks.push(v);
  return ticks;
}

function fmtTick(v) {
  if (Math.abs(v) >= 1000) return (v / 1000).toFixed(v % 1000 === 0 ? 0 : 1) + "k";
  if (Number.isInteger(v)) return String(v);
  return v.toFixed(1);
}

// Line chart: years along the bottom, values up the side, dots on each year.
export function lineChart({ years, values, format, color = "#b3402f", height = 260, label = "chart" }) {
  const W = 720, H = height, L = 56, R = 14, T = 16, B = 34;
  const min = Math.min(...values), max = Math.max(...values);
  const pad = (max - min) * 0.12 || 1;
  const lo = min - pad, hi = max + pad;
  const x = (i) => L + (i * (W - L - R)) / (years.length - 1);
  const y = (v) => T + ((hi - v) * (H - T - B)) / (hi - lo);
  const ticks = niceTicks(lo, hi, 4);
  const points = values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
  const area = `M ${x(0).toFixed(1)},${y(values[0]).toFixed(1)} ` +
    values.map((v, i) => `L ${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ") +
    ` L ${x(values.length - 1).toFixed(1)},${H - B} L ${x(0).toFixed(1)},${H - B} Z`;
  const dots = values.map((v, i) =>
    `<circle cx="${x(i).toFixed(1)}" cy="${y(v).toFixed(1)}" r="3.4" fill="#fff" stroke="${color}" stroke-width="2"/>`).join("");
  const grid = ticks.map((t) =>
    `<line x1="${L}" y1="${y(t).toFixed(1)}" x2="${W - R}" y2="${y(t).toFixed(1)}" stroke="#e4ddd2" stroke-width="1"/>` +
    `<text x="${L - 8}" y="${(y(t) + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="#6d675c">${fmtTick(t)}</text>`).join("");
  const labels = years.map((yr, i) =>
    `<text x="${x(i).toFixed(1)}" y="${H - 10}" text-anchor="middle" font-size="11" fill="#6d675c">${yr}</text>`).join("");
  const last = values.length - 1;
  const callout = `<text x="${x(last).toFixed(1)}" y="${(y(values[last]) - 12).toFixed(1)}" text-anchor="end" font-size="13" font-weight="700" fill="${color}">${format(values[last])}</text>`;
  return `${svgOpen(W, H, label)}${grid}<path d="${area}" fill="${color}" opacity="0.10"/>` +
    `<polyline points="${points}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round"/>` +
    `${dots}${labels}${callout}</svg>`;
}

// Vertical bar chart: one bar per year, value labels on top.
export function barChart({ years, values, format, color = "#1c4a6e", height = 260, label = "chart" }) {
  const W = 720, H = height, L = 56, R = 14, T = 26, B = 34;
  const max = Math.max(...values) * 1.08;
  const min = Math.min(0, ...values);
  const span = max - min;
  const slot = (W - L - R) / years.length;
  const bw = Math.min(44, slot * 0.62);
  const y = (v) => T + ((max - v) * (H - T - B)) / span;
  const zeroY = y(0);
  const ticks = niceTicks(min, max, 4);
  const grid = ticks.map((t) =>
    `<line x1="${L}" y1="${y(t).toFixed(1)}" x2="${W - R}" y2="${y(t).toFixed(1)}" stroke="#e4ddd2" stroke-width="1"/>` +
    `<text x="${L - 8}" y="${(y(t) + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="#6d675c">${fmtTick(t)}</text>`).join("");
  const bars = values.map((v, i) => {
    const bx = L + i * slot + (slot - bw) / 2;
    const top = y(Math.max(v, 0)), bottom = v < 0 ? zeroY : y(0);
    const hgt = Math.abs(bottom - top);
    return `<rect x="${bx.toFixed(1)}" y="${top.toFixed(1)}" width="${bw.toFixed(1)}" height="${Math.max(hgt, 1).toFixed(1)}" rx="3" fill="${v < 0 ? "#b3402f" : color}"/>` +
      `<text x="${(bx + bw / 2).toFixed(1)}" y="${(top - 6).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="600" fill="#3d382e">${format(v)}</text>`;
  }).join("");
  const labels = years.map((yr, i) =>
    `<text x="${(L + i * slot + slot / 2).toFixed(1)}" y="${H - 10}" text-anchor="middle" font-size="11" fill="#6d675c">${yr}</text>`).join("");
  return `${svgOpen(W, H, label)}${grid}${bars}${labels}</svg>`;
}

// Horizontal bars: a labelled row per item, value at the end.
export function hbars({ rows, format, color = "#b3402f", label = "chart" }) {
  const W = 720, rowH = 30, T = 8;
  const H = T + rows.length * rowH + 8;
  const max = Math.max(...rows.map((r) => r.value));
  const labelW = 110;
  const barMax = W - labelW - 90;
  const body = rows.map((r, i) => {
    const y = T + i * rowH;
    const w = Math.max(2, (r.value / max) * barMax);
    return `<text x="0" y="${y + 16}" font-size="12.5" fill="#3d382e">${r.name}</text>` +
      `<rect x="${labelW}" y="${y + 4}" width="${w.toFixed(1)}" height="16" rx="3" fill="${color}"/>` +
      `<text x="${labelW + w + 8}" y="${y + 17}" font-size="12" font-weight="600" fill="#3d382e">${format(r.value)}</text>`;
  }).join("");
  return `${svgOpen(W, H, label)}${body}</svg>`;
}

// Donut: shares as arcs, with a legend the caller renders beside it.
export function donut({ parts, size = 200, label = "chart" }) {
  const cx = size / 2, cy = size / 2, r = size / 2 - 14, inner = r - 30;
  const colors = ["#b3402f", "#1c4a6e", "#c99a2e", "#5d7a4a", "#7a5a8a"];
  const total = parts.reduce((s, p) => s + p.share, 0);
  let angle = -90;
  const arcs = parts.map((p, i) => {
    const frac = p.share / total;
    const a0 = (angle * Math.PI) / 180, a1 = ((angle + frac * 360) * Math.PI) / 180;
    angle += frac * 360;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    const xi1 = cx + inner * Math.cos(a1), yi1 = cy + inner * Math.sin(a1);
    const xi0 = cx + inner * Math.cos(a0), yi0 = cy + inner * Math.sin(a0);
    return `<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} L ${xi1.toFixed(1)} ${yi1.toFixed(1)} A ${inner} ${inner} 0 ${large} 0 ${xi0.toFixed(1)} ${yi0.toFixed(1)} Z" fill="${colors[i % colors.length]}"/>`;
  }).join("");
  const big = parts[0];
  return `${svgOpen(size, size, label)}${arcs}` +
    `<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="26" font-weight="700" fill="#1c2438">${big.share}%</text>` +
    `<text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="12" fill="#6d675c">${big.sector}</text></svg>`;
}
