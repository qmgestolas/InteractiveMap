/* ========= DATA ========= */
var W = 888, H = 912;                 // size of the map "canvas" (SVG units)
var LNG0 = 123.55, LAT0 = 13.48, S = 2400;   // top-left corner + scale (units per degree)
var KM_PER_UNIT = 111.32 * Math.cos(13.2 * Math.PI / 180) / S;
var LEGAZPI = { lat: 13.1391, lng: 123.7438 };

var CATS = {
  nature:    { label: 'Nature',    color: '#3f7d4e' },
  heritage:  { label: 'Heritage',  color: '#b5532a' },
  adventure: { label: 'Adventure', color: '#c48a14' },
  leisure:   { label: 'Leisure',   color: '#7a4b8f' }
};

// The 5 tourist spots
var SITES = [
  { id: 'mayon', q: 'Mayon Volcano Natural Park, Albay, Philippines', name: 'Mayon Volcano', cat: 'nature', place: 'Legazpi / Daraga / Camalig area',
    lat: 13.2570, lng: 123.6856,
    desc: 'The volcano Albay is known for, with a near-perfect cone about 2,462 m high. Clearest on morning views from Legazpi.' },
  { id: 'cagsawa', q: 'Cagsawa Ruins, Daraga, Albay, Philippines', name: 'Cagsawa Ruins', cat: 'heritage', place: 'Daraga',
    lat: 13.1677, lng: 123.7008,
    desc: 'The old bell tower left from a church buried when Mayon erupted in 1814.' },
  { id: 'daraga', q: 'Daraga Church, Daraga, Albay, Philippines', name: 'Daraga Church', cat: 'heritage', place: 'Daraga',
    lat: 13.1542, lng: 123.7089,
    desc: 'Hilltop church (Our Lady of the Gate) facing Mayon, with a view over Legazpi.' },
  { id: 'lignon', q: 'Lignon Hill Nature Park, Legazpi, Albay, Philippines', name: 'Lignon Hill Nature Park', cat: 'adventure', place: 'Legazpi City',
    lat: 13.1573, lng: 123.7335,
    desc: 'Hill park above Legazpi with a viewpoint, a zipline and ATV rides.' },
  { id: 'sumlang', q: 'Sumlang Lake, Camalig, Albay, Philippines', name: 'Sumlang Lake', cat: 'leisure', place: 'Camalig',
    lat: 13.1706, lng: 123.6568,
    desc: 'Small lake in Camalig where you can ride a bamboo raft with Mayon in the background.' }
];

// Map details (all as [lat, lng])
var COAST = [[13.80,123.30],[13.80,123.64],[13.48,123.66],[13.46,123.69],[13.41,123.715],[13.36,123.735],[13.31,123.755],
  [13.26,123.785],[13.21,123.785],[13.17,123.775],[13.14,123.77],[13.11,123.745],[13.00,123.72],[13.00,123.30]];
var ISLAND = [[13.225,123.795],[13.245,123.84],[13.225,123.89],[13.185,123.885],[13.175,123.83],[13.195,123.795]];

var FOREST = [
  [[13.48,123.55],[13.48,123.64],[13.42,123.66],[13.38,123.60],[13.40,123.55]],
  [[13.30,123.56],[13.30,123.61],[13.25,123.62],[13.21,123.58],[13.23,123.55]],
  [[13.14,123.64],[13.15,123.67],[13.125,123.675],[13.115,123.65]],
  [[13.225,123.80],[13.24,123.84],[13.20,123.86],[13.19,123.81]]
];
var FARM = [
  [[13.20,123.74],[13.20,123.775],[13.27,123.78],[13.32,123.75],[13.28,123.74]],
  [[13.16,123.56],[13.16,123.64],[13.19,123.64],[13.21,123.57]],
  [[13.115,123.69],[13.12,123.73],[13.14,123.72],[13.135,123.68]],
  [[13.34,123.64],[13.36,123.70],[13.40,123.69],[13.38,123.63]]
];
var LEGAZPI_URBAN = [[13.125,123.725],[13.125,123.762],[13.150,123.768],[13.158,123.742],[13.148,123.718]];
var URBAN = [
  LEGAZPI_URBAN,
  [[13.145,123.695],[13.165,123.715],[13.17,123.70],[13.155,123.685]],   // Daraga
  [[13.180,123.632],[13.195,123.64],[13.19,123.652],[13.178,123.648]],   // Camalig
  [[13.188,123.60],[13.202,123.605],[13.2,123.617],[13.188,123.615]],    // Guinobatan
  [[13.345,123.715],[13.37,123.725],[13.372,123.708],[13.35,123.700]],   // Tabaco
  [[13.452,123.672],[13.466,123.68],[13.462,123.688],[13.450,123.684]]   // Tiwi
];

var RIVERS = [
  [[13.215,123.705],[13.19,123.715],[13.17,123.725],[13.15,123.745],[13.142,123.768]],
  [[13.215,123.66],[13.20,123.64],[13.18,123.625],[13.165,123.60],[13.15,123.57]],
  [[13.25,123.735],[13.25,123.76],[13.245,123.785]],
  [[13.30,123.70],[13.33,123.72],[13.345,123.74]]
];
var LAKE = [[13.1745,123.6535],[13.1750,123.6590],[13.1730,123.6625],[13.1685,123.6615],[13.1670,123.6550],[13.1705,123.6520]];

var HIGHWAYS = [
  [[13.19,123.55],[13.18,123.58],[13.178,123.62],[13.172,123.66],[13.170,123.685],[13.1677,123.7008],[13.1542,123.7089],[13.148,123.725],[13.140,123.745]],
  [[13.140,123.745],[13.175,123.755],[13.21,123.77],[13.26,123.772],[13.31,123.745],[13.36,123.727],[13.42,123.70],[13.46,123.672]],
  [[13.172,123.66],[13.20,123.625],[13.24,123.62],[13.28,123.635],[13.31,123.67],[13.335,123.715]]
];
var LOCAL_ROADS = [
  [[13.148,123.725],[13.1573,123.7335]],
  [[13.1677,123.7008],[13.19,123.695],[13.215,123.69],[13.235,123.688]],
  [[13.1114,123.6786],[13.13,123.70],[13.1542,123.7089]],
  [[13.172,123.66],[13.1706,123.6568]],
  [[13.140,123.745],[13.1428,123.7525]]
];

var HILLS = [ [13.1573,123.7335,16], [13.1542,123.7089,10] ];   // lat, lng, radius

/* ========= STATE ========= */
var svgNS = 'http://www.w3.org/2000/svg';
var svg = document.getElementById('map');
var mapEl = document.getElementById('mapwrap');
var infoEl = document.getElementById('info');
var tipEl = document.getElementById('tip');
var listEl = document.getElementById('list');

var view = { x: 0, y: 0, w: W, h: H };
var markers = {};            // id -> { g, site }
var listBtns = {};           // id -> button
var labels = [];             // { g, x, y } text labels kept at constant screen size
var lod = [];                // { node, maxW } detail layers shown only when zoomed in enough
var activeId = null;
var currentCat = 'all';
var anim = 0;
var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

var TIER = { 1: 99999, 2: 640, 3: 360 };   // label tier -> map width at which it appears

/* ========= HELPER FUNCTIONS ========= */
function project(lat, lng) {                 // lat/lng -> map x/y
  return { x: (lng - LNG0) * S, y: (LAT0 - lat) * S };
}
function unproject(x, y) {                   // map x/y -> lat/lng
  return { lat: LAT0 - y / S, lng: LNG0 + x / S };
}

function haversineKm(a, b) {                 // distance between two lat/lng points
  var R = 6371, rad = Math.PI / 180;
  var dLat = (b.lat - a.lat) * rad, dLng = (b.lng - a.lng) * rad;
  var h = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
          Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
  return 2 * R * Math.asin(Math.sqrt(h));
}

function el(tag, attrs, parent) {            // create an SVG element
  var n = document.createElementNS(svgNS, tag);
  for (var k in attrs) n.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(n);
  return n;
}

function pathFrom(points, open) {            // [[lat,lng],...] -> SVG path
  return points.map(function (p, i) {
    var q = project(p[0], p[1]);
    return (i ? 'L' : 'M') + q.x.toFixed(1) + ',' + q.y.toFixed(1);
  }).join(' ') + (open ? '' : 'Z');
}

function rnd(n) { var x = Math.sin(n * 12.9898) * 43758.5453; return x - Math.floor(x); }   // repeatable "random"

function visibleSites() {
  return SITES.filter(function (s) { return currentCat === 'all' || s.cat === currentCat; });
}
function siteById(id) {
  return SITES.filter(function (s) { return s.id === id; })[0];
}

/* ========= DRAW THE MAP ========= */
function drawBase() {
  var defs = el('defs', {}, svg);
  var clip = el('clipPath', { id: 'landClip' }, defs);
  el('path', { d: pathFrom(COAST) }, clip);
  el('path', { d: pathFrom(ISLAND) }, clip);
  var clipCity = el('clipPath', { id: 'cityClip' }, defs);
  el('path', { d: pathFrom(LEGAZPI_URBAN) }, clipCity);

  // 1) latitude / longitude grid
  var grat = el('g', {}, svg);
  for (var lng = 123.55; lng <= 123.951; lng += 0.05) {
    var a = project(13.9, lng), b = project(12.9, lng);
    el('path', { class: 'grat ns', d: 'M' + a.x + ',' + a.y + ' L' + b.x + ',' + b.y }, grat);
  }
  for (var lat = 12.95; lat <= 13.851; lat += 0.05) {
    var c = project(lat, 123.2), d = project(lat, 124.0);
    el('path', { class: 'grat ns', d: 'M' + c.x + ',' + c.y + ' L' + d.x + ',' + d.y }, grat);
  }

  // 2) shallow water, land, island
  el('path', { class: 'shallow ns', d: pathFrom(COAST) }, svg);
  el('path', { class: 'shallow ns', d: pathFrom(ISLAND) }, svg);
  el('path', { class: 'land ns', d: pathFrom(COAST) }, svg);
  el('path', { class: 'land ns', d: pathFrom(ISLAND) }, svg);

  // 3) land use (clipped to land)
  var use = el('g', { 'clip-path': 'url(#landClip)' }, svg);
  FOREST.forEach(function (p) { el('path', { d: pathFrom(p), fill: '#c9d6a8', opacity: 0.9 }, use); });
  FARM.forEach(function (p) { el('path', { d: pathFrom(p), fill: '#eee6bf', opacity: 0.95 }, use); });
  URBAN.forEach(function (p) { el('path', { d: pathFrom(p), fill: '#e6d3b3', stroke: '#d3bc94', 'stroke-width': 1, class: 'ns' }, use); });

  // 4) Mayon: contour rings, gullies, crater
  var m = project(13.2570, 123.6856);
  var ringColors = ['#e6dcc0', '#dacda9', '#cbbc92', '#baa97d', '#a69468', '#907d55'];
  [128, 102, 78, 54, 32, 16].forEach(function (r, i) {
    el('ellipse', { cx: m.x, cy: m.y, rx: r, ry: r * 0.92, fill: ringColors[i], stroke: '#8a7752', 'stroke-width': 0.8, 'stroke-opacity': 0.5, class: 'ns' }, svg);
  });
  for (var i = 0; i < 20; i++) {
    var ang = i / 20 * Math.PI * 2 + rnd(i) * 0.2, r2 = 90 + rnd(i + 30) * 32;
    var x1 = m.x + Math.cos(ang) * 12, y1 = m.y + Math.sin(ang) * 11;
    var xm = m.x + Math.cos(ang + 0.14) * r2 * 0.55, ym = m.y + Math.sin(ang + 0.14) * r2 * 0.5;
    var x2 = m.x + Math.cos(ang) * r2, y2 = m.y + Math.sin(ang) * r2 * 0.92;
    el('path', { d: 'M' + x1 + ',' + y1 + ' Q' + xm + ',' + ym + ' ' + x2 + ',' + y2, fill: 'none', stroke: '#6d5a3e', 'stroke-width': 1.1, opacity: 0.5, class: 'ns' }, svg);
  }
  el('ellipse', { cx: m.x, cy: m.y, rx: 8, ry: 6, fill: '#4a3b2a' }, svg);

  // 5) small hills (Lignon Hill, Daraga Church hill)
  HILLS.forEach(function (h) {
    var p = project(h[0], h[1]);
    [h[2], h[2] * 0.62, h[2] * 0.3].forEach(function (r, i) {
      el('ellipse', { cx: p.x, cy: p.y, rx: r, ry: r * 0.85, fill: ['#dad3ae', '#ccc596', '#bab280'][i], stroke: '#9a8c62', 'stroke-width': 0.7, class: 'ns' }, svg);
    });
  });

  // 6) rivers and lake
  RIVERS.forEach(function (r) {
    el('path', { d: pathFrom(r, true), fill: 'none', stroke: '#7fb0bd', 'stroke-width': 2.2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: 'ns' }, svg);
  });
  el('path', { d: pathFrom(LAKE), fill: '#9cc3cd', stroke: '#6a9ea9', 'stroke-width': 1.2, class: 'ns' }, svg);

  // 7) roads (casing first, then fill)
  LOCAL_ROADS.forEach(function (r) {
    el('path', { d: pathFrom(r, true), fill: 'none', stroke: '#d2c6ab', 'stroke-width': 4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: 'ns' }, svg);
    el('path', { d: pathFrom(r, true), fill: 'none', stroke: '#fff', 'stroke-width': 2.4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: 'ns' }, svg);
  });
  HIGHWAYS.forEach(function (r) {
    el('path', { d: pathFrom(r, true), fill: 'none', stroke: '#c9964a', 'stroke-width': 6.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: 'ns' }, svg);
    el('path', { d: pathFrom(r, true), fill: 'none', stroke: '#f8d98c', 'stroke-width': 4.2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: 'ns' }, svg);
  });

  // 8) Legazpi street grid (only when zoomed in)
  var streets = el('g', { 'clip-path': 'url(#cityClip)' }, svg);
  for (var la = 13.122; la <= 13.160; la += 0.0035) {
    var p1 = project(la, 123.715), p2 = project(la, 123.77);
    el('path', { d: 'M' + p1.x + ',' + p1.y + ' L' + p2.x + ',' + p2.y, stroke: '#fff', 'stroke-width': 1.4, class: 'ns' }, streets);
  }
  for (var ln = 123.715; ln <= 123.77; ln += 0.0045) {
    var q1 = project(13.12, ln), q2 = project(13.16, ln);
    el('path', { d: 'M' + q1.x + ',' + q1.y + ' L' + q2.x + ',' + q2.y, stroke: '#fff', 'stroke-width': 1.4, class: 'ns' }, streets);
  }
  lod.push({ node: streets, maxW: 360 });

  // 9) labels, towns, points of interest
  addLabel('Albay Gulf', 13.32, 123.835, { size: 19, tier: 1, cls: 'water' });
  addLabel('Cagraray Island', 13.162, 123.84, { size: 12, tier: 1, cls: 'water' });
  addLabel('Legazpi City', 13.139, 123.744, { size: 14, tier: 1, cls: 'town', dot: true, bold: true, dy: 16 });
  addLabel('Tabaco', 13.3581, 123.7306, { size: 13, tier: 1, cls: 'town', dot: true, dy: -8, dx: -26 });
  addLabel('Daraga', 13.158, 123.7, { size: 12.5, tier: 2, cls: 'town', dot: true, dy: -8, dx: -22 });
  addLabel('Camalig', 13.186, 123.642, { size: 12.5, tier: 2, cls: 'town', dot: true, dy: -8, dx: -4 });
  addLabel('Guinobatan', 13.1944, 123.6081, { size: 12.5, tier: 2, cls: 'town', dot: true, dy: -8 });
  addLabel('Tiwi', 13.459, 123.679, { size: 12.5, tier: 2, cls: 'town', dot: true, dy: -8, dx: -16 });
  addLabel('Malilipot', 13.31, 123.735, { size: 12, tier: 2, cls: 'town', dot: true, dy: -8, dx: -26 });
  addLabel('Santo Domingo', 13.2113, 123.77, { size: 12, tier: 2, cls: 'town', dot: true, dy: -8, dx: -34 });
  addLabel('Bicol Int\'l Airport', 13.1114, 123.6786, { size: 11.5, tier: 2, cls: 'poi', icon: '\u2708' });
  addLabel('Legazpi Port', 13.1428, 123.7525, { size: 11, tier: 3, cls: 'poi', icon: '\u2693', dy: 16 });
  addLabel('Quitinday Hills', 13.13, 123.66, { size: 11, tier: 3, cls: 'poi' });
  addLabel('Maharlika Highway', 13.172, 123.665, { size: 10.5, tier: 3, cls: 'road', dy: 18 });
  addLabel('Legazpi\u2013Tabaco Road', 13.27, 123.775, { size: 10.5, tier: 3, cls: 'road', dx: -52 });
}

function addLabel(text, lat, lng, o) {       // text label (+ optional dot or icon), constant screen size
  var p = project(lat, lng);
  var g = el('g', { class: 'lbl' }, svg);
  var dx = o.dx || 0, dy = o.dy || (o.icon ? 0 : 4);
  if (o.dot) el('circle', { cx: 0, cy: 0, r: o.bold ? 4.5 : 3.5, fill: '#fff', stroke: '#3b3226', 'stroke-width': 1.6 }, g);
  if (o.icon) {
    el('circle', { cx: 0, cy: 0, r: 9, fill: '#fff', stroke: '#a89c86', 'stroke-width': 1.3 }, g);
    var ic = el('text', { x: 0, y: 4, 'text-anchor': 'middle', 'font-size': 11, fill: '#6b5f4f', stroke: 'none' }, g);
    ic.textContent = o.icon;
    dy = 22;
  }
  var t = el('text', { class: o.cls, x: dx, y: dy, 'text-anchor': 'middle', 'font-size': o.size, 'font-weight': o.bold ? 700 : 400 }, g);
  t.textContent = text;
  labels.push({ g: g, x: p.x, y: p.y });
  lod.push({ node: g, maxW: TIER[o.tier] });
}

function drawMarkers() {
  SITES.forEach(function (s, i) {
    var color = CATS[s.cat].color;
    var g = el('g', { class: 'marker', tabindex: 0, role: 'button', 'aria-label': s.name, 'data-id': s.id }, svg);
    var pin = el('g', { class: 'pin' }, g);
    el('ellipse', { cx: 0, cy: 0, rx: 9, ry: 3, fill: 'rgba(0,0,0,.25)' }, pin);
    el('path', { d: 'M0,0 C-6,-12 -17,-20 -17,-30 A17,17 0 1 1 17,-30 C17,-20 6,-12 0,0Z',
                 fill: color, stroke: '#fff', 'stroke-width': 2 }, pin);
    el('circle', { cx: 0, cy: -30, r: 11, fill: '#fff' }, pin);
    var t = el('text', { x: 0, y: -25.5, 'text-anchor': 'middle', 'font-size': 14, 'font-weight': 700,
                         fill: color, 'font-family': 'sans-serif' }, pin);
    t.textContent = i + 1;
    markers[s.id] = { g: g, site: s };

    // EVENTS on each marker
    g.addEventListener('click', function (e) { e.stopPropagation(); selectSite(s.id); });
    g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selectSite(s.id); } });
    g.addEventListener('mouseenter', function () { showTip(s); });
    g.addEventListener('mousemove', moveTip);
    g.addEventListener('mouseleave', hideTip);
  });
}

function drawList() {
  SITES.forEach(function (s, i) {
    var li = document.createElement('li');
    li.setAttribute('data-cat', s.cat);
    var b = document.createElement('button');
    var km = haversineKm(LEGAZPI, s).toFixed(1);
    b.innerHTML = '<span class="num" style="background:' + CATS[s.cat].color + '">' + (i + 1) + '</span>' +
      '<span><b>' + s.name + '</b><small>' + CATS[s.cat].label + ' &middot; ' + s.place + ' &middot; ' + km + ' km</small></span>';
    b.addEventListener('click', function () { selectSite(s.id); });   // EVENT: click list item
    li.appendChild(b);
    listEl.appendChild(li);
    listBtns[s.id] = b;
  });
}

function drawLegend() {
  var html = '';
  for (var k in CATS) html += '<span><i style="background:' + CATS[k].color + '"></i>' + CATS[k].label + '</span>';
  html += '<br><span><i class="ln" style="background:#f8d98c"></i>Highway</span>' +
          '<span><i class="ln" style="background:#7fb0bd"></i>River</span>' +
          '<span><i class="sq" style="background:#e6d3b3"></i>Town</span>' +
          '<span><i class="sq" style="background:#c9d6a8"></i>Forest</span>';
  document.getElementById('legend').innerHTML = html;
}

/* ========= VIEW (zoom / pan) ========= */
function setView(v) {
  view = v;
  svg.setAttribute('viewBox', v.x.toFixed(2) + ' ' + v.y.toFixed(2) + ' ' + v.w.toFixed(2) + ' ' + v.h.toFixed(2));
  updateMarkerScale();
  applyLod();
  updateScale();
  positionInfo();
}

function updateMarkerScale() {               // keep pins and labels the same size on screen
  var ctm = svg.getScreenCTM();
  if (!ctm) return;
  var k = (1 / ctm.a).toFixed(4);
  SITES.forEach(function (s) {
    var p = project(s.lat, s.lng);
    markers[s.id].g.setAttribute('transform', 'translate(' + p.x.toFixed(1) + ',' + p.y.toFixed(1) + ') scale(' + k + ')');
  });
  labels.forEach(function (l) {
    l.g.setAttribute('transform', 'translate(' + l.x.toFixed(1) + ',' + l.y.toFixed(1) + ') scale(' + k + ')');
  });
}

function applyLod() {                        // show more detail as you zoom in
  lod.forEach(function (d) { d.node.style.display = view.w <= d.maxW ? '' : 'none'; });
}

function updateScale() {                     // scale bar like Google Maps
  var ctm = svg.getScreenCTM();
  if (!ctm) return;
  var pxPerKm = ctm.a / KM_PER_UNIT;
  var nice = [0.1, 0.2, 0.5, 1, 2, 5, 10, 20], pick = nice[0];
  nice.forEach(function (km) { if (km * pxPerKm <= 130) pick = km; });
  document.getElementById('scalebar').style.width = Math.max(20, pick * pxPerKm) + 'px';
  document.getElementById('scaletxt').textContent = pick < 1 ? (pick * 1000) + ' m' : pick + ' km';
}

function animateTo(target, ms) {
  cancelAnimationFrame(anim);
  if (reduceMotion || !ms) { setView(target); return; }
  var from = { x: view.x, y: view.y, w: view.w, h: view.h }, t0 = performance.now();
  function step(now) {
    var p = Math.min(1, (now - t0) / ms);
    var e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
    setView({ x: from.x + (target.x - from.x) * e, y: from.y + (target.y - from.y) * e,
              w: from.w + (target.w - from.w) * e, h: from.h + (target.h - from.h) * e });
    if (p < 1) anim = requestAnimationFrame(step);
  }
  anim = requestAnimationFrame(step);
}

function zoomTarget(factor, cx, cy) {        // view after zooming around (cx, cy)
  var w = Math.max(110, Math.min(W * 1.3, view.w * factor));
  var ratio = w / view.w;
  var h = w * H / W;
  return { x: cx - (cx - view.x) * ratio, y: cy - (cy - view.y) * ratio, w: w, h: h };
}

function viewFor(sites, pad) {               // view that fits a list of sites
  var xs = sites.map(function (s) { return project(s.lat, s.lng).x; });
  var ys = sites.map(function (s) { return project(s.lat, s.lng).y; });
  var minX = Math.min.apply(null, xs), maxX = Math.max.apply(null, xs);
  var minY = Math.min.apply(null, ys), maxY = Math.max.apply(null, ys);
  var w = Math.max(maxX - minX + pad * 2, (maxY - minY + pad * 2) * W / H, 220);
  var h = w * H / W;
  return { x: (minX + maxX) / 2 - w / 2, y: (minY + maxY) / 2 - h / 2, w: w, h: h };
}

function screenToSvg(clientX, clientY) {
  var pt = svg.createSVGPoint();
  pt.x = clientX; pt.y = clientY;
  return pt.matrixTransform(svg.getScreenCTM().inverse());
}

/* ========= INFO WINDOW + TOOLTIP ========= */
function buildInfo(s) {
  var km = haversineKm(LEGAZPI, s).toFixed(1);
  var link = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(s.q);
  return '<button class="x" aria-label="Close">&times;</button>' +
    '<h3>' + s.name + '</h3>' +
    '<div class="meta"><span class="tag" style="background:' + CATS[s.cat].color + '">' + CATS[s.cat].label + '</span>' +
    s.place + ' &middot; ~' + km + ' km from Legazpi proper</div>' +
    '<p>' + s.desc + '</p>' +
    '<div class="acts"><button class="go" id="zoomHere">Zoom in</button>' +
    '<a href="' + link + '" target="_blank" rel="noopener">Open in Google Maps</a></div>';
}

function openInfo(s) {
  infoEl.innerHTML = buildInfo(s);
  infoEl.style.display = 'block';
  infoEl.querySelector('.x').addEventListener('click', closeInfo);
  infoEl.querySelector('#zoomHere').addEventListener('click', function () { focusSite(s, 150); });
  positionInfo();
}

function closeInfo() {
  if (activeId) {
    markers[activeId].g.classList.remove('active');
    listBtns[activeId].classList.remove('active');
  }
  activeId = null;
  infoEl.style.display = 'none';
}

function positionInfo() {
  if (!activeId) return;
  var s = siteById(activeId), p = project(s.lat, s.lng);
  var pt = svg.createSVGPoint(); pt.x = p.x; pt.y = p.y;
  var sp = pt.matrixTransform(svg.getScreenCTM());
  var r = mapEl.getBoundingClientRect();
  infoEl.style.left = (sp.x - r.left) + 'px';
  infoEl.style.top = (sp.y - r.top - 64) + 'px';
}

function showTip(s) { tipEl.textContent = s.name; tipEl.style.display = 'block'; }
function moveTip(e) {
  var r = mapEl.getBoundingClientRect();
  tipEl.style.left = (e.clientX - r.left) + 'px';
  tipEl.style.top = (e.clientY - r.top) + 'px';
}
function hideTip() { tipEl.style.display = 'none'; }

/* ========= ACTIONS ========= */
function focusSite(s, width) {               // center the map on a site
  var p = project(s.lat, s.lng);
  var h = width * H / W;
  animateTo({ x: p.x - width / 2, y: p.y - h * 0.62, w: width, h: h }, 600);
}

function selectSite(id) {
  var s = siteById(id);
  if (activeId) closeInfo();
  activeId = id;
  markers[id].g.classList.add('active');
  markers[id].g.parentNode.appendChild(markers[id].g);   // bring pin to front
  listBtns[id].classList.add('active');
  listBtns[id].scrollIntoView({ block: 'nearest' });
  openInfo(s);
  focusSite(s, 300);
}

function setFilter(cat) {
  currentCat = cat;
  document.querySelectorAll('.chip').forEach(function (c) {
    c.setAttribute('aria-pressed', c.getAttribute('data-cat') === cat ? 'true' : 'false');
  });
  SITES.forEach(function (s) {
    var show = cat === 'all' || s.cat === cat;
    markers[s.id].g.classList.toggle('hidden', !show);
    listBtns[s.id].parentNode.classList.toggle('hidden', !show);
  });
  if (activeId && !(cat === 'all' || siteById(activeId).cat === cat)) closeInfo();
  var vis = visibleSites();
  document.getElementById('count').textContent = 'Showing ' + vis.length + ' of ' + SITES.length + ' places';
  animateTo(viewFor(vis, 140), 500);
}

function resetView() {
  closeInfo();
  animateTo(viewFor(visibleSites(), 140), 500);
}

/* ========= EVENTS ========= */
// 1) filter buttons
document.getElementById('chips').addEventListener('click', function (e) {
  var b = e.target.closest('.chip');
  if (b) setFilter(b.getAttribute('data-cat'));
});

// 2) zoom buttons
function zoomButton(factor) {
  var cx = view.x + view.w / 2, cy = view.y + view.h / 2;
  animateTo(zoomTarget(factor, cx, cy), 250);
}
document.getElementById('zin').addEventListener('click', function () { zoomButton(0.6); });
document.getElementById('zout').addEventListener('click', function () { zoomButton(1.6); });
document.getElementById('zreset').addEventListener('click', resetView);

// 3) mouse wheel zoom
svg.addEventListener('wheel', function (e) {
  e.preventDefault();
  var c = screenToSvg(e.clientX, e.clientY);
  setView(zoomTarget(e.deltaY < 0 ? 0.85 : 1.18, c.x, c.y));
}, { passive: false });

// 4) drag to pan
var drag = null;
svg.addEventListener('pointerdown', function (e) {
  if (e.target.closest('.marker')) return;
  cancelAnimationFrame(anim);
  drag = { sx: e.clientX, sy: e.clientY, vx: view.x, vy: view.y, moved: false };
  svg.classList.add('grabbing');
});
window.addEventListener('pointermove', function (e) {
  if (!drag) return;
  var a = svg.getScreenCTM().a;
  var dx = e.clientX - drag.sx, dy = e.clientY - drag.sy;
  if (Math.abs(dx) + Math.abs(dy) > 4) drag.moved = true;
  setView({ x: drag.vx - dx / a, y: drag.vy - dy / a, w: view.w, h: view.h });
});
window.addEventListener('pointerup', function () {
  if (!drag) return;
  if (!drag.moved) closeInfo();            // click on empty map closes the info window
  drag = null;
  svg.classList.remove('grabbing');
});

// 5) live latitude / longitude under the mouse
svg.addEventListener('mousemove', function (e) {
  var c = screenToSvg(e.clientX, e.clientY), ll = unproject(c.x, c.y);
  document.getElementById('coords').textContent = ll.lat.toFixed(4) + '\u00B0 N, ' + ll.lng.toFixed(4) + '\u00B0 E';
});

// 6) keyboard shortcuts
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') closeInfo();
  else if (e.key === '+' || e.key === '=') zoomButton(0.6);
  else if (e.key === '-') zoomButton(1.6);
  else if (e.key === '0') resetView();
});

// 7) window resize keeps pins, labels and info window in place
window.addEventListener('resize', function () { updateMarkerScale(); updateScale(); positionInfo(); });

/* ========= START ========= */
function init() {
  drawBase();
  drawMarkers();
  drawList();
  drawLegend();
  setFilter('all');
  setView(viewFor(SITES, 140));
}
init();
