// Gemeinsame Daten und Vorschlags-Logik der App.
// k: 'b' = Bewegung, 'f' = Freizeit, 'a' = Ausflug, 'o' = Sonstiges
// s: Jahreszeiten (w Winter, f Frühling, s Sommer, h Herbst), 'x' = Advent
// p: Punkte. Je mehr Bewegung, desto mehr Punkte.
// o: draußen (wetterabhängig), x: anstrengend (bei Hitze meiden)

export const ACT = {
  radtour: {n: 'Radtour',            i: 'bike',       d: 'Mit dem Rad am Edersee entlang, z. B. bis Herzhausen.', m: 60, p: 20, s: 'fsh',  k: 'b', o: 1, x: 1},
  nordic:  {n: 'Nordic Walking',     i: 'mountain',   d: 'Mit Stöcken auf dem Planetenweg.',                       m: 45, p: 15, s: 'fsh',  k: 'b', o: 1, x: 1},
  rad_in:  {n: 'Heimtrainer',        i: 'bike',       d: '30 Minuten gemütlich radeln.',                          m: 30, p: 12, s: 'wfsh', k: 'b'},
  spaz:    {n: 'Spaziergang',        i: 'footprints', d: 'Eine halbe Stunde durchs Dorf oder am See.',            m: 30, p: 10, s: 'wfsh', k: 'b', o: 1},
  wspaz:   {n: 'Winterspaziergang',  i: 'snowflake',  d: 'Warm anziehen, kurze Runde bei Tageslicht.',            m: 30, p: 10, s: 'w',    k: 'b', o: 1},
  garten:  {n: 'Gartenarbeit',       i: 'sprout',     d: 'Beete pflegen, nicht zu schwer heben.',                 m: 45, p: 10, s: 'fsh',  k: 'b', o: 1, x: 1},
  ytgym:   {n: 'Übungen mit YouTube', i: 'play',       d: 'Bei einem Übungsvideo mitmachen, z. B. Gymnastik im Sitzen.', m: 20, p: 10, s: 'wfsh', k: 'b'},
  gym:     {n: 'Gymnastik',          i: 'activity',   d: '15 Minuten für Gleichgewicht und Beweglichkeit.',       m: 15, p: 8,  s: 'wfsh', k: 'b'},
  weihn:   {n: 'Weihnachtsmarkt',    i: 'tree',       d: 'Über einen Weihnachtsmarkt bummeln, z. B. in Korbach.', m: 120, p: 8, s: 'x',    k: 'f', o: 1},
  kochen:  {n: 'Kochen',             i: 'pot',        d: 'Nimm dir Zeit und koch etwas Leckeres.',                m: 60, p: 6,  s: 'wfsh', k: 'f'},
  vhs:     {n: 'VHS-Kurs',           i: 'cap',        d: 'Einen Kurs oder Vortrag aussuchen und anmelden.',       m: 30, p: 6,  s: 'wfsh', k: 'f'},
  besuch:  {n: 'Besuch',             i: 'users',      d: 'Freunde, Nachbarn oder Familie besuchen.',              m: 90, p: 6,  s: 'wfsh', k: 'f'},
  kaffee:  {n: 'Kaffee trinken',     i: 'coffee',     d: 'Mit jemandem ins Café gehen.',                          m: 90, p: 5,  s: 'wfsh', k: 'f'},
  enkel:   {n: 'Enkel anrufen',      i: 'phone',      d: 'Hören, was es bei den Enkeln Neues gibt.',              m: 20, p: 4,  s: 'wfsh', k: 'f'},
  lesen:   {n: 'Buch lesen',         i: 'book',       d: 'Ein Kapitel in deinem Buch lesen.',                     m: 30, p: 4,  s: 'wfsh', k: 'f'},
  kopf:    {n: 'Rätseln',            i: 'puzzle',     d: 'Kreuzworträtsel oder Sudoku.',                          m: 30, p: 4,  s: 'wfsh', k: 'f'},
  fotos:   {n: 'Fotos anschauen',    i: 'image',      d: 'Alte Fotos anschauen, gern mit jemandem zusammen.',     m: 30, p: 3,  s: 'wfsh', k: 'f'},
  hoerbuch:{n: 'Hörbuch hören',      i: 'headphones', d: 'Ein Kapitel hören, gern auch beim Spazieren.',          m: 30, p: 3,  s: 'wfsh', k: 'f'},
  podcast: {n: 'Podcast hören',      i: 'mic',        d: 'Eine Folge über ein Thema, das dich interessiert.',     m: 30, p: 3,  s: 'wfsh', k: 'f'},
  doku:    {n: 'Dokumentation',      i: 'tv',         d: 'Eine Doku anschauen, z. B. in der ARD-Mediathek.',      m: 45, p: 3,  s: 'wfsh', k: 'f'},
  youtube: {n: 'YouTube-Video',      i: 'play',       d: 'Ein interessantes Video anschauen.',                    m: 20, p: 2,  s: 'wfsh', k: 'f'},
  ausflug: {n: 'Ausflug mit dem Auto', i: 'car',      d: '',                                                      m: 180, p: 10, s: 'wfsh', k: 'a'},
  sonst:   {n: 'Sonstiges',          i: 'star',       d: '',                                                      m: 30, p: 5,  s: '',     k: 'o'}
};

// Nicht mehr vorgeschlagen, aber alte Einträge sollen weiter richtig angezeigt werden
export const LEGACY = {schwimm: {n: 'Schwimmen', i: 'activity', k: 'b'}};

// km: ungefähre Strecke mit dem Auto ab Basdorf. q: Suchbegriff für Apple Karten. in: auch bei schlechtem Wetter gut (drinnen).
export const PLACES = [
  // Zu Fuß ab Basdorf
  {n: 'Planetenweg Basdorf',              km: 0,  s: 'wfsh', q: 'Planetenweg Basdorf Vöhl',            d: 'Lehrpfad mit Seeblick, gut in Etappen.'},
  {n: 'Seeuferweg Edersee',               km: 1,  s: 'fsh',  q: 'Basdorf Edersee',                      d: 'Flach am Wasser entlang.'},
  // Mit dem Auto, bis ca. 20 km
  {n: 'Burgruine Itter',                  km: 6,  s: 'fsh',  q: 'Burgruine Itter Thalitter',            d: 'Reste einer mittelalterlichen Burg, kurzer Aufstieg.'},
  {n: 'Synagoge Vöhl', in: 1,                    km: 7,  s: 'wfsh', q: 'Ehemalige Synagoge Vöhl',              d: 'Gedenkort mit Vorträgen und Konzerten.'},
  {n: 'Nationalpark-Zentrum Herzhausen', in: 1,  km: 8,  s: 'wfsh', q: 'Nationalparkzentrum Kellerwald-Edersee Herzhausen', d: 'Ausstellung zum Buchenwald, auch bei Regen.'},
  {n: 'Schloss Waldeck', in: 1,                  km: 14, s: 'wfsh', q: 'Schloss Waldeck',                      d: 'Burg hoch über dem See mit Café und Aussicht.'},
  {n: 'Waldecker Bergbahn',               km: 14, s: 'fsh',  q: 'Waldecker Bergbahn',                   d: 'Mit der Bahn vom Seeufer hinauf zum Schloss.'},
  {n: 'Schifffahrt auf dem Edersee',      km: 14, s: 'fsh',  q: 'Personenschifffahrt Edersee Waldeck',  d: 'Rundfahrt über den See, im Winter Pause.'},
  {n: 'Altstadt Korbach',                 km: 16, s: 'wfsh', q: 'Altstadt Korbach',                     d: 'Fachwerk, Kilianskirche und Cafés.'},
  {n: 'Museum Korbach', in: 1,                   km: 16, s: 'wfsh', q: 'Wolfgang-Bonhage-Museum Korbach',      d: 'Stadtgeschichte und Gold vom Eisenberg.'},
  {n: 'Wildtierpark Edersee',             km: 18, s: 'fsh',  q: 'Wildtierpark Edersee',                 d: 'Wildtiere und Greifvögel. Wege teils hügelig.'},
  {n: 'Baumkronenweg Edersee',            km: 18, s: 'fsh',  q: 'Baumkronenweg Edersee',                d: 'Holzsteg in den Baumkronen, fast ohne Stufen.'},
  {n: 'Halbinsel Scheid',                 km: 20, s: 'fsh',  q: 'Halbinsel Scheid Edersee',             d: 'Ruhige Halbinsel mit Wegen am Wasser.'},
  // 20 bis 40 km
  {n: 'Staumauer Hemfurth',               km: 22, s: 'fsh',  q: 'Edersee Staumauer',                    d: 'Über die Mauer spazieren, Blick über den See.'},
  {n: 'Frankenberg (Eder)',               km: 24, s: 'wfsh', q: 'Rathaus Frankenberg Eder',             d: 'Rathaus mit zehn Türmen und Altstadt.'},
  {n: 'Twistesee',                        km: 30, s: 'fs',   q: 'Twistesee Bad Arolsen',                d: 'Rundweg um den See, gut mit dem Fahrrad.'},
  {n: 'Kurpark Bad Wildungen',            km: 32, s: 'wfsh', q: 'Kurpark Bad Wildungen',                d: 'Großer, ebener Park mit Wandelhalle.'},
  {n: 'Schloss Friedrichstein', in: 1,           km: 32, s: 'wfsh', q: 'Schloss Friedrichstein Bad Wildungen', d: 'Barockschloss über Bad Wildungen mit Museum.'},
  {n: 'Residenzschloss Bad Arolsen', in: 1,      km: 35, s: 'wfsh', q: 'Residenzschloss Bad Arolsen',          d: 'Barockschloss mit Park und Allee.'},
  {n: 'Dom und Altstadt Fritzlar', in: 1,        km: 35, s: 'wfsh', q: 'Dom Fritzlar',                         d: 'Fachwerkstadt mit Dom und Marktplatz.'},
  {n: 'Diemelsee',                        km: 40, s: 'fsh',  q: 'Diemelsee Heringhausen',               d: 'Stausee im Sauerland mit Uferweg.'},
  {n: 'Ettelsberg in Willingen',          km: 40, s: 'wfsh', q: 'Ettelsberg Seilbahn Willingen',        d: 'Mit der Seilbahn hinauf zum Hochheideturm.'},
  // Tagesausflüge über 40 km
  {n: 'Kahler Asten',                     km: 55, s: 'wfsh', q: 'Kahler Asten Winterberg',              d: 'Aussichtsturm, im Winter oft Schnee.'},
  {n: 'Bergpark Wilhelmshöhe Kassel',     km: 55, s: 'wfsh', q: 'Bergpark Wilhelmshöhe',                d: 'Welterbe mit Herkules, Schloss und Wasserspielen (Mai–Okt.).'},
  {n: 'Grimmwelt Kassel', in: 1,                 km: 55, s: 'wfsh', q: 'Grimmwelt Kassel',                     d: 'Museum über die Brüder Grimm und ihre Märchen.'},
  {n: 'Altstadt Marburg',                 km: 65, s: 'wfsh', q: 'Landgrafenschloss Marburg',            d: 'Elisabethkirche, Altstadt und Schloss.'}
];

const pad = n => String(n).padStart(2, '0');
export const iso = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
export const season = d => { const m = d.getMonth(); return m < 2 || m === 11 ? 'w' : m < 5 ? 'f' : m < 8 ? 's' : 'h'; };
const fits = (a, d) => a.s.includes(season(d)) || (a.s === 'x' && d.getMonth() === 11 && d.getDate() < 24);
export const kw = d => { const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())); t.setUTCDate(t.getUTCDate() + 4 - (t.getUTCDay() || 7)); const y = new Date(Date.UTC(t.getUTCFullYear(), 0, 1)); return Math.ceil(((t - y) / 864e5 + 1) / 7); };
// Zufallszahlen pro Tag (immer gleich für dasselbe Datum). Der Startwert wird erst gut durchmischt,
// sonst liefern aufeinanderfolgende Tage fast dieselben Vorschläge.
const rnd = seed => {
  let a = (seed ^ 0x2545F491) >>> 0;
  a = Math.imul(a ^ (a >>> 16), 0x45d9f3b); a = Math.imul(a ^ (a >>> 16), 0x45d9f3b); a = (a ^ (a >>> 16)) >>> 0;
  return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
};

// Wetter einordnen. w: {code, tmax, tmin, rain (Regenwahrscheinlichkeit %), wind (km/h), uv}
const WET = c => (c >= 51 && c <= 67) || (c >= 80 && c <= 82) || c >= 95;
const SNOW = c => (c >= 71 && c <= 77) || c === 85 || c === 86;
export function wxClass(w) {
  if (!w) return null;
  const wet = w.rain >= 60 || (WET(w.code) && w.rain >= 40), snow = SNOW(w.code);
  const ice = w.tmin <= 0 && (wet || snow || [56, 57, 66, 67].includes(w.code));
  const storm = w.wind >= 50;
  const bad = wet || snow || ice || storm;
  return {bad, wet, snow, ice, storm, hot: w.tmax >= 26, veryHot: w.tmax >= 30, cold: w.tmax <= 3,
          nice: !bad && w.tmax >= 8 && w.tmax < 26};
}

// Zwei Vorschläge pro Tag: eine Bewegung und eine Freizeitidee; an einem Wochenendtag ein Ausflug.
// swap: [n, m] = wie oft der Vorschlag 1 bzw. 2 weitergeschaltet wurde
// wx: Ergebnis von wxClass für diesen Tag (oder null ohne Wetterdaten)
export function plan(d, swap = [0, 0], wx = null, avoid = []) {
  const key = iso(d), r = rnd(Number(key.replace(/-/g, '')) * 31 + 7), wd = (d.getDay() + 6) % 7;
  const ok = a => {
    if (!wx) return true;
    if (wx.bad && a.o) return false;                 // Regen, Schnee, Glätte, Sturm: drinnen
    if (wx.veryHot && a.x) return false;             // ab 30 °C nichts Anstrengendes
    if (wx.nice && a.k === 'b' && !a.o) return false; // schönes Wetter: Bewegung draußen
    return true;
  };
  const pick = (k, i) => {
    const all = Object.keys(ACT).filter(x => ACT[x].k === k && fits(ACT[x], d));
    const good = all.filter(x => ok(ACT[x]));
    const liked = good.filter(x => !avoid.includes(x));   // was wiederholt nicht gefallen hat, seltener vorschlagen
    const pool = liked.length ? liked : good.length ? good : all;
    const base = Math.floor(r() * pool.length); return pool[(base + swap[i]) % pool.length];
  };
  const wkR = rnd(kw(d) * 97 + d.getFullYear()), outDay = 5 + Math.floor(wkR() * 2);
  const a1 = pick('b', 0);
  if (wd === outDay) {
    let pl = PLACES.filter(p => p.km > 2 && p.s.includes(season(d)));
    if (wx && (wx.bad || wx.veryHot)) pl = pl.filter(p => p.in);
    const p = pl[(Math.floor(wkR() * pl.length) + swap[1]) % pl.length];
    return [{id: a1}, {id: 'ausflug', place: p}];
  }
  return [{id: a1}, {id: pick('f', 1)}];
}

export const title = p => p.place ? p.place.n : ACT[p.id].n;

// ---- Punkte für selbst eingetragene Aktivitäten ----
// Freitext wird einer Standard-Aktivität zugeordnet; deren Punkte gelten als Maßstab.
const MATCH = [
  [/schwimm|aqua|wassergym|wandern|wanderung|bergtour|nordic/i, 'nordic'],
  [/rad|fahrrad|e-?bike|velo/i, 'radtour'],
  [/heimtrainer|ergometer|crosstrainer|laufband/i, 'rad_in'],
  [/garten|rasen|holz|hecke|laub|schnee schipp|schnee räum|umgraben/i, 'garten'],
  [/tanz|kegel|boule|boccia|golf|tischtennis|fitness|kraft|sport|turn|walking|joggen|laufen/i, 'spaz'],
  [/spazier|hund|gassi|zu fuß|fußweg|runde/i, 'spaz'],
  [/(übung|gymnastik|yoga|sport|training|fitness|workout).*(youtube|video)|(youtube|video).*(übung|gymnastik|yoga|sport|training|fitness|workout|mitgemacht)/i, 'ytgym'],
  [/yoga|gymnastik|reha|physio|stretch|dehn|übung|qi ?gong|tai ?chi|sitzgym/i, 'gym'],
  [/museum|ausstellung|konzert|theater|kino|vortrag|kurs|seminar|vhs|führung/i, 'vhs'],
  [/chor|singen|musik|instrument|verein|stammtisch|treffen|feier|fest|kirche|gottesdienst|ehrenamt|besuch|nachbar|freund/i, 'besuch'],
  [/koch|back|kuchen|marmelade|einmach/i, 'kochen'],
  [/café|cafe|kaffee|essen gehen|restaurant/i, 'kaffee'],
  [/telefon|anruf|angerufen|videoanruf|skype|whatsapp/i, 'enkel'],
  [/lesen|gelesen|buch|zeitung|zeitschrift/i, 'lesen'],
  [/rätsel|sudoku|schach|karten|skat|doppelkopf|spiel|puzzle/i, 'kopf'],
  [/hörbuch/i, 'hoerbuch'], [/podcast|radio/i, 'podcast'],
  [/foto|album|dias?\b/i, 'fotos'],
  [/fernseh|tv|doku|film|mediathek/i, 'doku'],
  [/youtube|video/i, 'youtube'],
  [/ausflug|fahrt|tour/i, 'ausflug']
];
export const guessAct = text => (MATCH.find(([re]) => re.test(text || '')) || [, 'sonst'])[1];

// Punkte = Punkte der Referenz-Aktivität, angepasst an die Dauer (halb bis doppelt so viel)
export function score(id, minutes, text = '') {
  const ref = id === 'sonst' ? guessAct(text) : id, a = ACT[ref];
  const min = Math.max(5, Math.min(600, Math.round(+minutes || a.m)));
  const factor = Math.max(0.5, Math.min(2, min / a.m));
  return {ref, min, pts: Math.max(1, Math.round(a.p * factor))};
}

// ---- Bewertung nach der Aktivität ----
// Anstrengung passt die Punkte an: leicht weniger, anstrengend mehr.
export const EFFORT = {1: {n: 'Leicht', f: 0.8, d: '−20 %'}, 2: {n: 'Mittel', f: 1, d: '±0'}, 3: {n: 'Anstrengend', f: 1.25, d: '+25 %'}};
export const FUN = {3: 'Gut', 2: 'Geht so', 1: 'Nicht so'};
export const withEffort = (base, eff) => Math.max(1, Math.round(base * (EFFORT[eff] ? EFFORT[eff].f : 1)));
