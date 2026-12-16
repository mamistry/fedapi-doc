// Runs the page script against a tiny DOM stub, plus unit tests of the pure helpers.
const fs = require('fs');
const assert = require('assert');
const html = fs.readFileSync(__dirname + '/../cms-api-reference.html', 'utf8');
const src = fs.readFileSync(__dirname + '/reference-script.cjs', 'utf8');

// ---- parse nav/panels out of the HTML (stub data) ----
const panelIds = [...html.matchAll(/<section class="panel" id="([^"]+)" data-title="([^"]*)"/g)].map(m => [m[1], m[2]]);
const navLinks = [...html.matchAll(/<li class="nav-item" data-text="([^"]*)"><a href="#([^"]+)" data-id="[^"]+">([^<]*)/g)].map(m => ({ text: m[1], id: m[2], label: m[3] }));

class El {
  constructor(o = {}) { Object.assign(this, { attrs: {}, children: [], parentNode: null, tagName: 'DIV', style: {}, listeners: {}, open: false, innerHTML: '', textContent: '' }, o); this.classes = new Set(o.classes || []); }
  get classList() { const s = this.classes; return { toggle: (c, on) => (on ? s.add(c) : s.delete(c)), add: c => s.add(c), remove: c => s.delete(c), contains: c => s.has(c) }; }
  getAttribute(k) { return this.attrs[k] ?? null; }
  setAttribute(k, v) { this.attrs[k] = v; }
  removeAttribute(k) { delete this.attrs[k]; }
  addEventListener(t, f) { (this.listeners[t] = this.listeners[t] || []).push(f); }
  scrollIntoView() {}
  closest() { return null; }
  querySelector() { return null; }
  querySelectorAll() { return []; }
}
const side = new El({ tagName: 'NAV' });
const details = new El({ tagName: 'DETAILS' }); details.parentNode = side;
const panels = panelIds.map(([id, title]) => new El({ id, attrs: { 'data-title': title }, classes: ['panel'] }));
const links = navLinks.map(n => { const a = new El({ tagName: 'A', attrs: { 'data-id': n.id }, textContent: n.label }); a.parentNode = details; return a; });
const items = navLinks.map(n => new El({ attrs: { 'data-text': n.text } }));
const box = new El({ value: '' }), pager = new El(), expand = new El(), collapse = new El(), menu = new El();
const byId = { 'nav-search': box, pager, expand, collapse, 'menu-btn': menu };
const win = new El();
const document = {
  documentElement: new El(), title: '', body: new El(),
  getElementById: id => byId[id],
  querySelector: s => (s === '.side' ? side : (s.match(/data-id="([^"]+)"/) ? links.find(l => l.attrs['data-id'] === s.match(/data-id="([^"]+)"/)[1]) : null)),
  querySelectorAll: s => (s === '.panel' ? panels : s === '.side a[data-id]' ? links : s === '.nav-item' ? items : s === 'details.group,details.section' ? [details] : s === '.side details' ? [details] : []),
  addEventListener() {},
};
const location = { hash: '' };
const calls = [];
const sandbox = { document, location, window: { addEventListener: (t, f) => (win.listeners[t] = [f]), scrollTo: (...a) => calls.push(a) }, module: undefined, decodeURIComponent, setTimeout };
new Function(...Object.keys(sandbox), src)(...Object.values(sandbox));

const active = () => panels.filter(p => p.classes.has('active')).map(p => p.id);
const fire = h => { location.hash = h; win.listeners.hashchange.forEach(f => f()); };

// default route
assert.deepStrictEqual(active(), ['home'], 'default shows home');
// query route
fire('#q-get-article-by-cms-id');
assert.deepStrictEqual(active(), ['q-get-article-by-cms-id']);
assert.ok(links.find(l => l.attrs['data-id'] === 'q-get-article-by-cms-id').classes.has('current'), 'nav marks current');
assert.strictEqual(links.filter(l => l.classes.has('current')).length, 1, 'exactly one current');
assert.strictEqual(details.open, true, 'ancestor group opens');
assert.ok(pager.innerHTML.includes('href="#'), 'pager rendered');
assert.ok(document.title.startsWith('getArticleByCmsId'), 'title updated: ' + document.title);
// entity + resolution
fire('#e-video-v2'); assert.deepStrictEqual(active(), ['e-video-v2']);
fire('#entities-resolution'); assert.deepStrictEqual(active(), ['entities-resolution']);
// unknown route falls back to home
fire('#nope'); assert.deepStrictEqual(active(), ['home']);
// every nav link resolves to exactly one panel
for (const l of links) { fire('#' + l.attrs['data-id']); assert.strictEqual(active().length, 1); assert.strictEqual(active()[0], l.attrs['data-id']); }
// search filters
box.value = 'videov2'; box.listeners.input.forEach(f => f());
const visible = items.filter(i => i.style.display !== 'none').length;
assert.ok(visible > 0 && visible < items.length, 'filter narrows: ' + visible + '/' + items.length);
box.value = ''; box.listeners.input.forEach(f => f());
assert.strictEqual(items.filter(i => i.style.display === 'none').length, 0, 'clear restores');
console.log('ok: panels', panels.length, 'nav links', links.length, 'filter videov2 ->', visible);
