// charts.js — small hand-written SVG charts. No library: the whole site
// stays dependency-free so the first load is a few kilobytes.
// Every chart is a pure function of its data and returns an SVG string.
// (The SVGs are injected with innerHTML, so they carry no xmlns: the
// site's source names no external URL at all.)

function esc(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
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
  if (Math.abs(v) >= 100) return String(Math.round(v));
  if (Number.isInteger(v)) return String(v);
  return v.toFixed(1);
}

// Line chart with labelled axes, gridlines and a dot + value on each point.
export function lineChart(series, opts) {
  const o = Object.assign(
    { width: 640, height: 300, unit: "", decimals: 1, color: "#0f766e", area: true },
    opts || {},
  );
  const padL = 52, padR = 14, padT = 16, padB = 34;
  const w = o.width - padL - padR;
  const h = o.height - padT - padB;
  const values = series.map((p) => p.value);
  let min = Math.min.apply(null, values);
  let max = Math.max.apply(null, values);
  const pad = (max - min) * 0.12 || 1;
  min -= pad;
  max += pad;
  const x = (i) => padL + (i / (series.length - 1 || 1)) * w;
  const y = (v) => padT + h - ((v - min) / (max - min)) * h;
  const ticks = niceTicks(min, max, 4);
  let s = `<svg viewBox="0 0 ${o.width} ${o.height}" role="img" aria-label="Line chart">`;
  for (const t of ticks) {
    s += `<line x1="${padL}" y1="${y(t)}" x2="${padL + w}" y2="${y(t)}" stroke="#e2e8f0" stroke-width="1"/>`;
    s += `<text x="${padL - 8}" y="${y(t) + 4}" text-anchor="end" font-size="11" fill="#64748b">${esc(fmtTick(t))}${esc(o.unit)}</text>`;
  }
  const points = series.map((p, i) => `${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join(" ");
  if (o.area) {
    s += `<polygon points="${padL},${padT + h} ${points} ${padL + w},${padT + h}" fill="${o.color}" fill-opacity="0.08"/>`;
  }
  s += `<polyline points="${points}" fill="none" stroke="${o.color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`;
  series.forEach((p, i) => {
    s += `<circle cx="${x(i)}" cy="${y(p.value)}" r="3.5" fill="#ffffff" stroke="${o.color}" stroke-width="2"/>`;
    // End labels anchor inward so they never collide with the axis ticks.
    const anchor = i === 0 ? "start" : i === series.length - 1 ? "end" : "middle";
    const lx = i === 0 ? x(i) + 5 : i === series.length - 1 ? x(i) - 5 : x(i);
    s += `<text x="${lx.toFixed(1)}" y="${y(p.value) - 10}" text-anchor="${anchor}" font-size="11" font-weight="600" fill="#0f172a">${esc(p.value.toFixed(o.decimals))}</text>`;
    if (i % 2 === 0 || i === series.length - 1) {
      s += `<text x="${x(i)}" y="${o.height - 10}" text-anchor="middle" font-size="11" fill="#64748b">${esc(p.year)}</text>`;
    }
  });
  s += "</svg>";
  return s;
}

// Vertical bar chart. Negative values draw below the zero line.
export function barChart(series, opts) {
  const o = Object.assign(
    { width: 640, height: 300, unit: "", decimals: 1, color: "#0f766e", negColor: "#b45309" },
    opts || {},
  );
  const padL = 52, padR = 14, padT = 26, padB = 34;
  const w = o.width - padL - padR;
  const h = o.height - padT - padB;
  const values = series.map((p) => p.value);
  let min = Math.min(0, Math.min.apply(null, values));
  let max = Math.max(0, Math.max.apply(null, values));
  const pad = (max - min) * 0.1 || 1;
  min -= pad;
  max += pad;
  const y = (v) => padT + h - ((v - min) / (max - min)) * h;
  const slot = w / series.length;
  const bw = Math.min(54, slot * 0.62);
  const ticks = niceTicks(min, max, 4);
  let s = `<svg viewBox="0 0 ${o.width} ${o.height}" role="img" aria-label="Bar chart">`;
  for (const t of ticks) {
    s += `<line x1="${padL}" y1="${y(t)}" x2="${padL + w}" y2="${y(t)}" stroke="#e2e8f0" stroke-width="1"/>`;
    s += `<text x="${padL - 8}" y="${y(t) + 4}" text-anchor="end" font-size="11" fill="#64748b">${esc(fmtTick(t))}${esc(o.unit)}</text>`;
  }
  s += `<line x1="${padL}" y1="${y(0)}" x2="${padL + w}" y2="${y(0)}" stroke="#94a3b8" stroke-width="1.2"/>`;
  series.forEach((p, i) => {
    const cx = padL + slot * i + slot / 2;
    const top = Math.min(y(0), y(p.value));
    const bh = Math.abs(y(p.value) - y(0));
    const fill = p.value < 0 ? o.negColor : o.color;
    s += `<rect x="${(cx - bw / 2).toFixed(1)}" y="${top.toFixed(1)}" width="${bw.toFixed(1)}" height="${Math.max(bh, 1).toFixed(1)}" rx="3" fill="${fill}"/>`;
    const ly = p.value < 0 ? y(p.value) + 16 : y(p.value) - 8;
    s += `<text x="${cx}" y="${ly.toFixed(1)}" text-anchor="middle" font-size="11" font-weight="600" fill="#0f172a">${esc(p.value.toFixed(o.decimals))}${esc(o.unit)}</text>`;
    s += `<text x="${cx}" y="${o.height - 10}" text-anchor="middle" font-size="11" fill="#64748b">${esc(p.year)}</text>`;
  });
  s += "</svg>";
  return s;
}

// Horizontal bars for shares: label, bar, value.
export function shareBars(rows, opts) {
  const o = Object.assign({ width: 640, unit: "%", color: "#0f766e", decimals: 1 }, opts || {});
  const rowH = 44;
  const height = rows.length * rowH + 8;
  const padL = 150, padR = 64;
  const max = Math.max.apply(null, rows.map((r) => r.value));
  let s = `<svg viewBox="0 0 ${o.width} ${height}" role="img" aria-label="Share chart">`;
  rows.forEach((r, i) => {
    const y = 8 + i * rowH;
    const bw = ((o.width - padL - padR) * r.value) / max;
    s += `<text x="0" y="${y + 20}" font-size="13" fill="#0f172a">${esc(r.label)}</text>`;
    s += `<rect x="${padL}" y="${y + 6}" width="${Math.max(bw, 2).toFixed(1)}" height="18" rx="4" fill="${o.color}"/>`;
    s += `<text x="${(padL + bw + 8).toFixed(1)}" y="${y + 20}" font-size="13" font-weight="600" fill="#0f172a">${esc(r.value.toFixed(o.decimals))}${esc(o.unit)}</text>`;
  });
  s += "</svg>";
  return s;
}

// Donut chart with a centre total and a legend underneath.
export function donutChart(rows, opts) {
  const o = Object.assign({ size: 260, colors: ["#0f766e", "#b45309", "#0369a1", "#64748b"], decimals: 1 }, opts || {});
  const total = rows.reduce((a, r) => a + r.value, 0);
  const cx = o.size / 2, cy = o.size / 2, r = o.size / 2 - 14, sw = 34;
  const circ = 2 * Math.PI * r;
  let offset = 0;
  let s = `<svg viewBox="0 0 ${o.size} ${o.size}" role="img" aria-label="Donut chart">`;
  s += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#e2e8f0" stroke-width="${sw}"/>`;
  rows.forEach((row, i) => {
    const frac = row.value / total;
    const len = frac * circ;
    const gap = frac > 0.03 ? 3 : 0;
    s += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${o.colors[i % o.colors.length]}" stroke-width="${sw}" stroke-dasharray="${Math.max(len - gap, 0).toFixed(1)} ${(circ - len + gap).toFixed(1)}" stroke-dashoffset="${(-offset).toFixed(1)}" transform="rotate(-90 ${cx} ${cy})"/>`;
    offset += len;
  });
  s += `<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="26" font-weight="700" fill="#0f172a">${esc(total.toFixed(0))}%</text>`;
  s += `<text x="${cx}" y="${cy + 18}" text-anchor="middle" font-size="11" fill="#64748b">of value added</text>`;
  s += "</svg>";
  let legend = `<ul class="legend">`;
  rows.forEach((row, i) => {
    legend += `<li><span class="swatch" style="background:${o.colors[i % o.colors.length]}"></span>${esc(row.label)} — <strong>${esc(row.value.toFixed(o.decimals))}%</strong></li>`;
  });
  legend += "</ul>";
  return s + legend;
}
