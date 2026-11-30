// Gemeinsame Daten und Vorschlags-Logik für App (index.html) und Push-Server (push/).
// k: 'b' = Bewegung, 'f' = Freizeit, 'a' = Ausflug, 'o' = Sonstiges
// s: Jahreszeiten (w Winter, f Frühling, s Sommer, h Herbst), 'x' = Advent
// p: Punkte. Je mehr Bewegung, desto mehr Punkte.

export const ACT = {
  radtour: {n: 'Radtour',            i: 'bike',       d: 'Mit dem Rad am Edersee entlang, z. B. bis Herzhausen.', m: 60, p: 20, s: 'fsh',  k: 'b'},
  nordic:  {n: 'Nordic Walking',     i: 'mountain',   d: 'Mit Stöcken auf dem Planetenweg.',                       m: 45, p: 15, s: 'fsh',  k: 'b'},
  rad_in:  {n: 'Heimtrainer',        i: 'bike',       d: '30 Minuten gemütlich radeln.',                          m: 30, p: 12, s: 'wfsh', k: 'b'},
  spaz:    {n: 'Spaziergang',        i: 'footprints', d: 'Eine halbe Stunde durchs Dorf oder am See.',            m: 30, p: 10, s: 'wfsh', k: 'b'},
  wspaz:   {n: 'Winterspaziergang',  i: 'snowflake',  d: 'Warm anziehen, kurze Runde bei Tageslicht.',            m: 30, p: 10, s: 'w',    k: 'b'},
  garten:  {n: 'Gartenarbeit',       i: 'sprout',     d: 'Beete pflegen, nicht zu schwer heben.',                 m: 45, p: 10, s: 'fsh',  k: 'b'},
  gym:     {n: 'Gymnastik',          i: 'activity',   d: '15 Minuten für Gleichgewicht und Beweglichkeit.',       m: 15, p: 8,  s: 'wfsh', k: 'b'},
  weihn:   {n: 'Weihnachtsmarkt',    i: 'tree',       d: 'Über einen Weihnachtsmarkt bummeln, z. B. in Korbach.', m: 120, p: 8, s: 'x',    k: 'f'},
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
export const LEGACY = {schwimm: {n: 'Schwimmen', i: 'activity'}};

export const PLACES = [
  {n: 'Planetenweg Basdorf',            km: 0,  s: 'wfsh', d: 'Lehrpfad mit Seeblick, gut in Etappen.'},
  {n: 'Seeuferweg Edersee',             km: 1,  s: 'fsh',  d: 'Flach am Wasser entlang.'},
  {n: 'Synagoge Vöhl',                  km: 7,  s: 'wfsh', d: 'Vorträge und Konzerte.'},
  {n: 'Nationalpark-Zentrum Herzhausen',km: 8,  s: 'wfsh', d: 'Ausstellung, auch bei Regen.'},
  {n: 'Schloss Waldeck',                km: 14, s: 'wfsh', d: 'Burg mit Café und Aussicht.'},
  {n: 'Altstadt Korbach',               km: 16, s: 'wfsh', d: 'Fachwerk und Cafés.'},
  {n: 'Wildtierpark Edersee',           km: 18, s: 'fsh',  d: 'Wildtiere und Greifvögel.'},
  {n: 'Baumkronenweg',                  km: 18, s: 'fsh',  d: 'Holzsteg fast ohne Stufen.'},
  {n: 'Staumauer Hemfurth',             km: 22, s: 'fsh',  d: 'Über die Mauer spazieren.'},
  {n: 'Frankenberg (Eder)',             km: 24, s: 'wfsh', d: 'Rathaus mit zehn Türmen.'},
  {n: 'Twistesee',                      km: 30, s: 'fs',   d: 'Rundweg um den See.'},
  {n: 'Kurpark Bad Wildungen',          km: 32, s: 'wfsh', d: 'Großer, ebener Park.'}
];

const pad = n => String(n).padStart(2, '0');
export const iso = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
export const season = d => { const m = d.getMonth(); return m < 2 || m === 11 ? 'w' : m < 5 ? 'f' : m < 8 ? 's' : 'h'; };
const fits = (a, d) => a.s.includes(season(d)) || (a.s === 'x' && d.getMonth() === 11 && d.getDate() < 24);
export const kw = d => { const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())); t.setUTCDate(t.getUTCDate() + 4 - (t.getUTCDay() || 7)); const y = new Date(Date.UTC(t.getUTCFullYear(), 0, 1)); return Math.ceil(((t - y) / 864e5 + 1) / 7); };
const rnd = seed => { let s = seed % 2147483647 || 7; return () => (s = s * 16807 % 2147483647) / 2147483647; };

// Zwei Vorschläge pro Tag: eine Bewegung und eine Freizeitidee; an einem Wochenendtag ein Ausflug.
// swap: [n, m] = wie oft der Vorschlag 1 bzw. 2 weitergeschaltet wurde
export function plan(d, swap = [0, 0]) {
  const key = iso(d), r = rnd(Number(key.replace(/-/g, '')) * 31 + 7), wd = (d.getDay() + 6) % 7;
  const pick = (k, i) => { const pool = Object.keys(ACT).filter(x => ACT[x].k === k && fits(ACT[x], d)); const base = Math.floor(r() * pool.length); return pool[(base + swap[i]) % pool.length]; };
  const wkR = rnd(kw(d) * 97 + d.getFullYear()), outDay = 5 + Math.floor(wkR() * 2);
  const a1 = pick('b', 0);
  if (wd === outDay) {
    const pl = PLACES.filter(p => p.s.includes(season(d))), p = pl[(Math.floor(wkR() * pl.length) + swap[1]) % pl.length];
    return [{id: a1}, {id: 'ausflug', place: p}];
  }
  return [{id: a1}, {id: pick('f', 1)}];
}

export const title = p => p.place ? p.place.n : ACT[p.id].n;
