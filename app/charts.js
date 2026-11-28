// Small SVG chart builders for Taiwan Data Atlas. No libraries: every chart
// is drawn from the site's own data into an <svg> with labelled axes, so a
// screenshot shows a real, readable chart and the numbers behind it.

const NS = 'http://www.w3.org/2000/svg';
const INK = '#0f2a43';
const TEAL = '#0e7c7b';
const AMBER = '#e8a33d';
const RUST = '#c65d3a';
const GRID = '#e3e8ec';
const MUTED = '#5d6b78';

function el(tag, attrs, text) {
  const node = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs || {})) node.setAttribute(k, v);
  if (text !== undefined && text !== null) node.textContent = text;
  return node;
}

function niceMax(values) {
  const m = Math.max(...values.map((v) => Math.abs(v)));
  if (m <= 0) return 1;
  const pow = Math.pow(10, Math.floor(Math.log10(m)));
  const n = m / pow;
  const step = n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10;
  return step * pow;
}

function axes(svg, w, h, pad, min, max, ticks) {
  const y0 = h - pad.b;
  const y1 = pad.t;
  const span = max - min || 1;
  const y = (v) => y1 + ((max - v) / span) * (y0 - y1);
  for (let i = 0; i <= ticks; i++) {
    const v = min + ((max - min) * i) / ticks;
    const yy = y(v);
    svg.appendChild(el('line', { x1: pad.l, y1: yy, x2: w - pad.r, y2: yy, stroke: GRID, 'stroke-width': 1 }));
    svg.appendChild(el('text', { x: pad.l - 6, y: yy + 4, 'text-anchor': 'end', 'font-size': 11, fill: MUTED }, fmtTick(v)));
  }
  svg.appendChild(el('line', { x1: pad.l, y1: y0, x2: w - pad.r, y2: y0, stroke: '#c8d2d9', 'stroke-width': 1 }));
  return { y, y0 };
}

function fmtTick(v) {
  if (Number.isInteger(v)) return String(v);
  return v.toFixed(1);
}

function fmtValue(v, decimals) {
  return decimals === 0 ? String(Math.round(v)) : v.toFixed(decimals === undefined ? 1 : decimals);
}

// Vertical bars. data: [{label, value}]. Negative values hang below zero.
export function barChart(data, opts) {
  const o = Object.assign({ width: 720, height: 300, color: TEAL, decimals: 1, unit: '', ymin: null, ymax: null }, opts || {});
  const svg = el('svg', {
    viewBox: `0 0 ${o.width} ${o.height}`,
    width: '100%',
    role: 'img',
    'aria-label': o.label || 'Bar chart',
  });
  const pad = { l: 48, r: 12, t: 14, b: 30 };
  const values = data.map((d) => d.value);
  let max = o.ymax !== null ? o.ymax : niceMax(values);
  let min = o.ymin !== null ? o.ymin : (Math.min(0, ...values) < 0 ? -niceMax(values.map((v) => -v)) : 0);
  if (min > 0) min = 0;
  const { y, y0 } = axes(svg, o.width, o.height, pad, min, max, 4);
  const slot = (o.width - pad.l - pad.r) / data.length;
  const bw = Math.min(44, slot * 0.62);
  data.forEach((d, i) => {
    const cx = pad.l + slot * i + slot / 2;
    const yv = y(d.value);
    const top = Math.min(yv, y0);
    const hgt = Math.abs(y0 - yv);
    const bar = el('rect', {
      x: cx - bw / 2,
      y: top,
      width: bw,
      height: Math.max(hgt, 1.5),
      rx: 2,
      fill: d.value < 0 ? RUST : o.color,
    });
    svg.appendChild(bar);
    svg.appendChild(el('text', {
      x: cx, y: top - 5, 'text-anchor': 'middle', 'font-size': 11.5, 'font-weight': 600, fill: INK,
    }, fmtValue(d.value, o.decimals) + o.unit));
    svg.appendChild(el('text', {
      x: cx, y: o.height - 10, 'text-anchor': 'middle', 'font-size': 11, fill: MUTED,
    }, String(d.label)));
  });
  return svg;
}

// Line chart with dots and value labels on key points.
export function lineChart(data, opts) {
  const o = Object.assign({ width: 720, height: 300, color: TEAL, decimals: 1, unit: '', ymin: null, ymax: null }, opts || {});
  const svg = el('svg', {
    viewBox: `0 0 ${o.width} ${o.height}`,
    width: '100%',
    role: 'img',
    'aria-label': o.label || 'Line chart',
  });
  const pad = { l: 48, r: 16, t: 20, b: 30 };
  const values = data.map((d) => d.value);
  let max = o.ymax !== null ? o.ymax : niceMax(values);
  let min = o.ymin !== null ? o.ymin : Math.min(0, ...values);
  if (min > 0) min = 0;
  if (max - min < 1) max = min + 1;
  const { y, y0 } = axes(svg, o.width, o.height, pad, min, max, 4);
  const x = (i) => pad.l + ((o.width - pad.l - pad.r) * i) / Math.max(data.length - 1, 1);
  const pts = data.map((d, i) => `${x(i).toFixed(1)},${y(d.value).toFixed(1)}`).join(' ');
  svg.appendChild(el('polyline', { points: pts, fill: 'none', stroke: o.color, 'stroke-width': 2.5, 'stroke-linejoin': 'round' }));
  data.forEach((d, i) => {
    svg.appendChild(el('circle', { cx: x(i), cy: y(d.value), r: 4, fill: '#ffffff', stroke: o.color, 'stroke-width': 2.5 }));
    if (i % 2 === 0 || i === data.length - 1) {
      svg.appendChild(el('text', {
        x: x(i), y: y(d.value) - 10, 'text-anchor': 'middle', 'font-size': 11, 'font-weight': 600, fill: INK,
      }, fmtValue(d.value, o.decimals) + o.unit));
    }
    svg.appendChild(el('text', {
      x: x(i), y: o.height - 10, 'text-anchor': 'middle', 'font-size': 11, fill: MUTED,
    }, String(d.label)));
  });
  return svg;
}

// Grouped bars: two series side by side per year (exports vs imports).
export function groupedBarChart(data, opts) {
  const o = Object.assign({ width: 720, height: 320, decimals: 0 }, opts || {});
  const svg = el('svg', {
    viewBox: `0 0 ${o.width} ${o.height}`,
    width: '100%',
    role: 'img',
    'aria-label': o.label || 'Grouped bar chart',
  });
  const pad = { l: 52, r: 12, t: 16, b: 30 };
  const max = niceMax(data.flatMap((d) => [d.a, d.b]));
  const { y, y0 } = axes(svg, o.width, o.height, pad, 0, max, 4);
  const slot = (o.width - pad.l - pad.r) / data.length;
  const bw = Math.min(26, slot * 0.3);
  data.forEach((d, i) => {
    const cx = pad.l + slot * i + slot / 2;
    const pairs = [
      { v: d.a, color: TEAL },
      { v: d.b, color: AMBER },
    ];
    pairs.forEach((p, j) => {
      const x0 = cx - bw - 2 + j * (bw + 4);
      const yv = y(p.v);
      svg.appendChild(el('rect', { x: x0, y: yv, width: bw, height: Math.max(y0 - yv, 1.5), rx: 2, fill: p.color }));
    });
    svg.appendChild(el('text', {
      x: cx, y: o.height - 10, 'text-anchor': 'middle', 'font-size': 11, fill: MUTED,
    }, String(d.label)));
  });
  const legend = (x, color, text) => {
    svg.appendChild(el('rect', { x, y: 2, width: 12, height: 12, rx: 2, fill: color }));
    svg.appendChild(el('text', { x: x + 17, y: 12, 'font-size': 12, fill: INK }, text));
  };
  legend(pad.l, TEAL, o.aLabel || 'Series A');
  legend(pad.l + 110, AMBER, o.bLabel || 'Series B');
  return svg;
}

// One horizontal stacked bar showing shares of a whole (age structure).
export function shareBar(parts, opts) {
  const o = Object.assign({ width: 720, height: 96 }, opts || {});
  const svg = el('svg', {
    viewBox: `0 0 ${o.width} ${o.height}`,
    width: '100%',
    role: 'img',
    'aria-label': o.label || 'Share bar',
  });
  const colors = [TEAL, AMBER, RUST];
  const pad = { l: 8, r: 8, t: 8, b: 8 };
  const total = parts.reduce((s, p) => s + p.share, 0);
  const barW = o.width - pad.l - pad.r;
  const barH = 34;
  let x = pad.l;
  parts.forEach((p, i) => {
    const w = (p.share / total) * barW;
    svg.appendChild(el('rect', { x, y: pad.t, width: Math.max(w - 2, 2), height: barH, rx: 3, fill: colors[i % colors.length] }));
    const cx = x + w / 2;
    svg.appendChild(el('text', {
      x: cx, y: pad.t + barH / 2 + 4, 'text-anchor': 'middle', 'font-size': 12.5, 'font-weight': 700, fill: '#ffffff',
    }, `${p.share.toFixed(1)}%`));
    x += w;
  });
  let lx = pad.l;
  parts.forEach((p, i) => {
    svg.appendChild(el('rect', { x: lx, y: pad.t + barH + 12, width: 12, height: 12, rx: 2, fill: colors[i % colors.length] }));
    svg.appendChild(el('text', { x: lx + 17, y: pad.t + barH + 22, 'font-size': 12, fill: INK }, `${p.group} — ${p.value.toLocaleString('en-US')}`));
    lx += 17 + p.group.length * 6.6 + 150;
  });
  return svg;
}
