// Builds the docs-style reference page (left menu + detail pane) from the verified Explainer draft.
import { readFileSync, writeFileSync } from 'node:fs';

const here = p => new URL(p, import.meta.url);
const md = readFileSync(here('../candidate.archify.md'), 'utf8');
const SHA = 'd4d56ee31cf1446349a479c8fe2655251d271e71';
const GH = 'https://github.com/warnermediacode/sports-gsp-cms-api/blob/' + SHA + '/';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// ---------- parse ----------
const firstPanel = md.search(/^## /m);
const head = md.slice(0, firstPanel);
const sources = {};
for (const m of head.matchAll(/^@source (\S+) title="([^"]*)" path=(\S+) lines=(\d+):(\d+)$/gm))
  sources[m[1]] = { title: m[2], path: m[3], a: m[4], b: m[5] };
const title = head.match(/^# (.+?) \{#/m)[1];
const scope = head.match(/^@answer scope="([^"]*)"/m)[1];
const headBody = head.split('\n').filter(l => !l.startsWith('@') && !l.startsWith('# ')).join('\n').trim();

const panels = [];
for (const m of md.slice(firstPanel).matchAll(/^## (.+?) \{#([a-z0-9-]+)(?: span=\d+)?\}\n/gm)) {
  panels.push({ title: m[1], id: m[2], start: m.index + m[0].length + firstPanel, hstart: m.index + firstPanel });
}
panels.forEach((p, i) => (p.body = md.slice(p.start, i + 1 < panels.length ? panels[i + 1].hstart : md.length).trim()));
const byId = Object.fromEntries(panels.map(p => [p.id, p]));

// ---------- markdown subset to HTML ----------
function makeInline(cites) {
  return s => {
    const codes = [];
    s = s.replace(/`([^`]+)`/g, (_, c) => (codes.push(c), '\u0000' + (codes.length - 1) + '\u0000'));
    s = esc(s);
    s = s.replace(/\[\]\(source:([a-z0-9-]+)\)/g, (_, id) => {
      if (!sources[id]) throw new Error('unknown source ' + id);
      let n = cites.indexOf(id) + 1;
      if (!n) { cites.push(id); n = cites.length; }
      return `<sup class="cite"><a href="#" data-src="${n}" title="${esc(sources[id].title)}">${n}</a></sup>`;
    });
    s = s.replace(/\[([^\]]+)\]\(block:([a-z0-9-]+)\)/g, (_, t, id) => {
      if (!byId[id]) throw new Error('unknown block link ' + id);
      return `<a class="xref" href="#${id}">${t}</a>`;
    });
    s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    return s.replace(/\u0000(\d+)\u0000/g, (_, i) => `<code>${esc(codes[i])}</code>`);
  };
}
function render(body) {
  const cites = [];
  const inline = makeInline(cites);
  const lines = body.split('\n');
  const out = [];
  let i = 0;
  while (i < lines.length) {
    const l = lines[i];
    if (!l.trim()) { i++; continue; }
    if (l.startsWith('|')) {
      const rows = [];
      while (i < lines.length && lines[i].startsWith('|')) rows.push(lines[i++]);
      const split = r => r.replace(/^\|\s?/, '').replace(/\s?\|$/, '').split(/(?<!\\)\|/).map(c => c.trim().replace(/\\\|/g, '|'));
      const header = split(rows[0]);
      const data = rows.slice(2).map(split);
      out.push(
        `<div class="tablewrap"><table><thead><tr>${header.map(c => `<th>${inline(c)}</th>`).join('')}</tr></thead><tbody>${data
          .map(r => `<tr>${r.map(c => `<td>${inline(c)}</td>`).join('')}</tr>`)
          .join('')}</tbody></table></div>`,
      );
      continue;
    }
    if (l.startsWith('- ')) {
      const items = [];
      while (i < lines.length && lines[i].startsWith('- ')) items.push(lines[i++].slice(2));
      out.push(`<ul>${items.map(x => `<li>${inline(x)}</li>`).join('')}</ul>`);
      continue;
    }
    const para = [];
    while (i < lines.length && lines[i].trim() && !lines[i].startsWith('|') && !lines[i].startsWith('- ')) para.push(lines[i++]);
    const text = para.join(' ');
    const h = text.match(/^\*\*([^*]+)\*\*(?: \((\d+)\))?$/);
    if (h) out.push(`<h3>${esc(h[1])}${h[2] ? ` <span class="count">${h[2]}</span>` : ''}</h3>`);
    else out.push(`<p>${inline(text)}</p>`);
  }
  let html = out.join('\n');
  if (cites.length) {
    html += `\n<aside class="sources"><h4>Sources at commit d4d56ee</h4><ol>${cites
      .map((id, k) => {
        const s = sources[id];
        return `<li id="__SRC__-${k + 1}"><a href="${GH}${s.path}#L${s.a}-L${s.b}" target="_blank" rel="noopener">${esc(s.title)}</a> <span class="path">${esc(s.path)}:${s.a}-${s.b}</span></li>`;
      })
      .join('')}</ol></aside>`;
  }
  return html;
}

// ---------- navigation model ----------
const queryIdx = byId['queries-index'].body.split('\n');
const groups = [];
let cur = null;
const deprecated = new Set();
for (const l of queryIdx) {
  const g = l.match(/^\*\*(.+?)\*\* \((\d+)\)$/);
  if (g) { cur = { name: g[1], ids: [] }; groups.push(cur); continue; }
  const r = l.match(/^\| \[([^\]]+)\]\(block:(q-[a-z0-9-]+)\)( \(deprecated\))?/);
  if (r && cur) { cur.ids.push(r[2]); if (r[3]) deprecated.add(r[2]); }
}
const qCount = groups.reduce((n, g) => n + g.ids.length, 0);
const entityIds = panels.filter(p => p.id.startsWith('e-')).sort((a, b) => a.title.localeCompare(b.title)).map(p => p.id);
const mutIds = panels.filter(p => p.id.startsWith('m-')).map(p => p.id);
const covered = new Set(['home', 'reading-guide', 'cache-model', 'cache-hints', 'gaps', 'queries-index', 'mutations-index', 'entities-index', 'entities-resolution', ...groups.flatMap(g => g.ids), ...entityIds, ...mutIds]);
const stray = panels.filter(p => !covered.has(p.id)).map(p => p.id);
if (stray.length) throw new Error('panels missing from nav: ' + stray);
if (qCount !== 46) throw new Error('expected 46 query pages, found ' + qCount);

const navLink = (id, label, extra = '') =>
  `<li class="nav-item" data-text="${esc(label.toLowerCase())}"><a href="#${id}" data-id="${id}">${esc(label)}${extra}</a></li>`;
const dep = '<span class="tag dep">deprecated</span>';
const nav = [];
nav.push(`<div class="nav-label">Overview</div><ul class="nav-list">${navLink('home', 'Introduction')}${navLink('reading-guide', 'How to read this reference')}${navLink('cache-model', 'Cache model')}${navLink('cache-hints', 'Declared cache hints')}${navLink('gaps', 'Not documented or unverified')}</ul>`);
nav.push(
  `<details class="section" open data-section="queries"><summary><span>Queries</span><span class="count">${qCount}</span></summary><ul class="nav-list">${navLink('queries-index', 'All queries')}</ul>${groups
    .map(g => `<details class="group" data-group><summary><span>${esc(g.name)}</span><span class="count">${g.ids.length}</span></summary><ul class="nav-list">${g.ids.map(id => navLink(id, byId[id].title, deprecated.has(id) ? dep : '')).join('')}</ul></details>`)
    .join('')}</details>`,
);
nav.push(`<details class="section" open data-section="mutations"><summary><span>Mutations</span><span class="count">${mutIds.length}</span></summary><ul class="nav-list">${navLink('mutations-index', 'Overview')}${mutIds.map(id => navLink(id, byId[id].title, '<span class="tag mock">mock only</span>')).join('')}</ul></details>`);
nav.push(`<details class="section" open data-section="entities"><summary><span>Entities</span><span class="count">${entityIds.length}</span></summary><ul class="nav-list">${navLink('entities-index', 'All entities')}${navLink('entities-resolution', 'How _entities resolution works')}${entityIds.map(id => navLink(id, byId[id].title)).join('')}</ul></details>`);

// ---------- pages ----------
const crumb = id => {
  if (id.startsWith('q-')) {
    const g = groups.find(x => x.ids.includes(id));
    return `<a href="#queries-index">Queries</a> <span>›</span> ${esc(g ? g.name : 'Other')}`;
  }
  if (id.startsWith('e-')) return `<a href="#entities-index">Entities</a>`;
  if (id.startsWith('m-')) return `<a href="#mutations-index">Mutations</a>`;
  if (id === 'entities-resolution') return `<a href="#entities-index">Entities</a>`;
  return 'Overview';
};
const pageTitle = p => (p.id === 'queries-index' ? 'All queries' : p.id === 'entities-index' ? 'All entities' : p.id === 'mutations-index' ? 'Mutations overview' : p.title);
const sections = [];
const home = (() => {
  const cites = [];
  const intro = render(headBody).replace(/__SRC__/g, 'home');
  return `<section class="panel" id="home" data-title="${esc(title)}"><div class="crumb">Overview</div><h1>${esc(title.replace(/ \{#.*/, ''))}</h1><p class="scope">${esc(scope)}</p>${intro}<div class="cards"><a class="card" href="#queries-index"><strong>${qCount} queries</strong><span>Grouped by what they return</span></a><a class="card" href="#mutations-index"><strong>No real mutations</strong><span>One mock-only write field</span></a><a class="card" href="#entities-index"><strong>${entityIds.length} entities</strong><span>Federated types and <code>_entities</code></span></a></div></section>`;
})();
sections.push(home);
for (const p of panels) {
  let html = render(p.body).replace(/__SRC__/g, p.id);
  sections.push(`<section class="panel" id="${p.id}" data-title="${esc(pageTitle(p))}"><div class="crumb">${crumb(p.id)}</div><h1>${esc(pageTitle(p))}${deprecated.has(p.id) ? ' ' + dep : ''}</h1>${html}</section>`);
}

const css = `
:root{--bg:#fff;--fg:#1b2430;--muted:#5c6b7a;--line:#e3e8ee;--side:#f6f8fa;--accent:#0b5fff;--accent-bg:#e8f0ff;--code:#f1f3f6;--warn:#b54708;--warn-bg:#fff4e5}
@media (prefers-color-scheme:dark){:root{--bg:#0f1419;--fg:#e6ebf1;--muted:#9aa7b4;--line:#27313c;--side:#141b22;--accent:#6ea0ff;--accent-bg:#1b2a44;--code:#1d262f;--warn:#ffb86b;--warn-bg:#33270f}}
*{box-sizing:border-box}html{scroll-behavior:auto}
body{margin:0;background:var(--bg);color:var(--fg);font:15px/1.55 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif}
a{color:var(--accent);text-decoration:none}a:hover{text-decoration:underline}
code{font:12.5px/1.4 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;background:var(--code);padding:1px 5px;border-radius:4px;word-break:break-word}
.layout{display:grid;grid-template-columns:320px minmax(0,1fr);min-height:100vh}
.side{position:sticky;top:0;height:100vh;overflow:auto;background:var(--side);border-right:1px solid var(--line);padding:16px 12px 40px}
.brand{font-weight:700;font-size:16px;padding:2px 8px 2px}.brand small{display:block;font-weight:400;color:var(--muted);font-size:12px}
.search{width:100%;margin:12px 0 8px;padding:8px 10px;border:1px solid var(--line);border-radius:6px;background:var(--bg);color:var(--fg);font:inherit}
.tools{display:flex;gap:8px;padding:0 4px 8px}.tools button{border:0;background:none;color:var(--accent);cursor:pointer;font:inherit;font-size:12px;padding:0}
.nav-label{font-size:11px;text-transform:uppercase;letter-spacing:.06em;color:var(--muted);padding:10px 8px 4px}
.nav-list{list-style:none;margin:0;padding:0}
.nav-item a{display:flex;justify-content:space-between;gap:8px;align-items:center;padding:4px 8px;border-radius:6px;color:var(--fg);font-size:13.5px;overflow-wrap:anywhere}
.nav-item a:hover{background:var(--accent-bg);text-decoration:none}
.nav-item a.current{background:var(--accent-bg);color:var(--accent);font-weight:600}
details.section>summary{font-weight:700;font-size:14px;padding:8px 8px;margin-top:6px}
details.group{margin-left:6px}details.group>summary{font-weight:600;font-size:13px;padding:5px 8px;color:var(--fg)}
details.group>.nav-list{margin-left:10px;border-left:1px solid var(--line);padding-left:4px}
details.section>.nav-list{margin-left:6px}
summary{cursor:pointer;display:flex;justify-content:space-between;align-items:center;border-radius:6px;list-style:none;user-select:none}
summary::-webkit-details-marker{display:none}
summary::before{content:"▸";display:inline-block;width:14px;color:var(--muted);transition:transform .12s;flex:none}
details[open]>summary::before{transform:rotate(90deg)}
summary>span:first-child{flex:1}
summary:hover{background:var(--accent-bg)}
.count{font-size:11px;color:var(--muted);background:var(--code);border-radius:10px;padding:0 7px}
.tag{font-size:10px;border-radius:4px;padding:0 5px;white-space:nowrap}.tag.dep,.tag.mock{background:var(--warn-bg);color:var(--warn)}
.main{padding:28px 48px 80px;max-width:1100px;min-width:0}
.panel{display:block}.js .panel{display:none}.js .panel.active{display:block}
.crumb{font-size:13px;color:var(--muted);margin-bottom:6px}.crumb span{margin:0 4px}
h1{font-size:28px;line-height:1.2;margin:0 0 14px;overflow-wrap:anywhere}
h3{font-size:16px;margin:28px 0 8px;padding-bottom:6px;border-bottom:1px solid var(--line)}
h4{margin:0 0 6px;font-size:12px;text-transform:uppercase;letter-spacing:.05em;color:var(--muted)}
p{margin:0 0 12px}ul{margin:0 0 12px;padding-left:22px}li{margin:3px 0}
.scope{color:var(--muted)}
.tablewrap{overflow-x:auto;margin:8px 0 16px;border:1px solid var(--line);border-radius:8px}
table{border-collapse:collapse;width:100%;font-size:13.5px}
th,td{text-align:left;vertical-align:top;padding:8px 12px;border-bottom:1px solid var(--line)}
th{background:var(--side);font-size:12px;text-transform:uppercase;letter-spacing:.04em;color:var(--muted);white-space:nowrap}
tr:last-child td{border-bottom:0}
td:first-child{white-space:nowrap}
.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;margin:24px 0}
.card{display:block;border:1px solid var(--line);border-radius:10px;padding:14px 16px;color:var(--fg)}
.card:hover{border-color:var(--accent);text-decoration:none}.card strong{display:block;font-size:16px}.card span{color:var(--muted);font-size:13px}
sup.cite a{font-size:11px;padding:0 1px}
.sources{margin-top:28px;padding-top:10px;border-top:1px solid var(--line);font-size:12.5px;color:var(--muted)}
.sources ol{margin:0;padding-left:20px}.sources .path{font-family:ui-monospace,Menlo,monospace;font-size:11.5px}
.sources li.hl{background:var(--accent-bg);border-radius:4px}
.pager{display:flex;justify-content:space-between;gap:12px;margin-top:36px;padding-top:16px;border-top:1px solid var(--line)}
.pager a{border:1px solid var(--line);border-radius:8px;padding:8px 14px;max-width:48%;overflow-wrap:anywhere}
.menu-btn{display:none}
@media (max-width:860px){
.layout{grid-template-columns:1fr}
.side{position:fixed;z-index:5;inset:0 auto 0 0;width:min(86vw,340px);transform:translateX(-100%);transition:transform .15s}
.nav-open .side{transform:none;box-shadow:0 0 0 100vmax rgba(0,0,0,.35)}
.main{padding:64px 18px 60px}
.menu-btn{display:block;position:fixed;z-index:6;top:10px;left:10px;border:1px solid var(--line);background:var(--bg);color:var(--fg);border-radius:8px;padding:6px 12px;font:inherit}
}
@media print{.side,.menu-btn,.pager{display:none}.layout{display:block}.panel,.js .panel{display:block!important;page-break-after:always}}
`;

const js = String.raw`
(function(){
  var root=document.documentElement;
  var panels=[].slice.call(document.querySelectorAll('.panel'));
  var links=[].slice.call(document.querySelectorAll('.side a[data-id]'));
  var order=links.map(function(a){return a.getAttribute('data-id')});
  var ids={};panels.forEach(function(p){ids[p.id]=p});
  var pager=document.getElementById('pager');
  var side=document.querySelector('.side');
  // pure helpers (also exercised by the build-time test)
  function resolveId(hash,known){var id=decodeURIComponent((hash||'').replace(/^#/,''));return known[id]?id:'home'}
  function neighbours(order,id){var i=order.indexOf(id);return{prev:i>0?order[i-1]:null,next:i>=0&&i<order.length-1?order[i+1]:null}}
  function matches(text,q){q=q.trim().toLowerCase();return !q||text.indexOf(q)!==-1}
  function show(){
    var id=resolveId(location.hash,ids);
    panels.forEach(function(p){p.classList.toggle('active',p.id===id)});
    links.forEach(function(a){var on=a.getAttribute('data-id')===id;a.classList.toggle('current',on);if(on){a.setAttribute('aria-current','page');var d=a.parentNode;while(d&&d!==side){if(d.tagName==='DETAILS')d.open=true;d=d.parentNode}try{a.scrollIntoView({block:'nearest'})}catch(e){}}else a.removeAttribute('aria-current')});
    var n=neighbours(order,id);
    function label(x){var a=document.querySelector('.side a[data-id="'+x+'"]');return a?a.textContent.replace(/deprecated|mock only/,'').trim():x}
    pager.innerHTML=(n.prev?'<a href="#'+n.prev+'">← '+label(n.prev)+'</a>':'<span></span>')+(n.next?'<a href="#'+n.next+'">'+label(n.next)+' →</a>':'<span></span>');
    document.title=ids[id].getAttribute('data-title')+' · cms-api reference';
    document.body.classList.remove('nav-open');
    window.scrollTo(0,0);
  }
  window.addEventListener('hashchange',show);
  // citations: highlight the source entry instead of jumping
  document.addEventListener('click',function(e){
    var c=e.target.closest&&e.target.closest('a[data-src]');
    if(c){e.preventDefault();var p=c.closest('.panel');var li=p.querySelector('.sources li:nth-child('+c.getAttribute('data-src')+')');if(li){li.scrollIntoView({block:'center'});li.classList.add('hl');setTimeout(function(){li.classList.remove('hl')},1600)}}
  });
  // search
  var box=document.getElementById('nav-search');
  box.addEventListener('input',function(){
    var q=box.value;var items=[].slice.call(document.querySelectorAll('.nav-item'));
    items.forEach(function(li){li.style.display=matches(li.getAttribute('data-text'),q)?'':'none'});
    [].slice.call(document.querySelectorAll('details.group,details.section')).forEach(function(d){
      if(!q.trim()){d.style.display='';return}
      var any=[].some.call(d.querySelectorAll('.nav-item'),function(li){return li.style.display!=='none'});
      d.style.display=any?'':'none';if(any)d.open=true;
    });
  });
  document.getElementById('expand').addEventListener('click',function(){[].forEach.call(document.querySelectorAll('.side details'),function(d){d.open=true})});
  document.getElementById('collapse').addEventListener('click',function(){[].forEach.call(document.querySelectorAll('.side details'),function(d){d.open=false});show()});
  document.getElementById('menu-btn').addEventListener('click',function(){document.body.classList.toggle('nav-open')});
  if(typeof module!=='undefined')module.exports={resolveId:resolveId,neighbours:neighbours,matches:matches};
  show();
})();
`;

const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>cms-api reference</title>
<script>document.documentElement.className='js'</script>
<style>${css}</style></head>
<body>
<button class="menu-btn" id="menu-btn" aria-label="Toggle menu">Menu</button>
<div class="layout">
<nav class="side" aria-label="API reference">
<div class="brand">cms-api reference<small>Commit d4d56ee · tenant br · read path</small></div>
<input class="search" id="nav-search" type="search" placeholder="Filter queries and entities" aria-label="Filter">
<div class="tools"><button id="expand" type="button">Expand all</button><button id="collapse" type="button">Collapse all</button></div>
${nav.join('\n')}
</nav>
<main class="main">
${sections.join('\n')}
<div class="pager" id="pager"></div>
</main>
</div>
<script>${js}</script>
</body></html>`;
writeFileSync(here('../cms-api-reference.html'), html);
writeFileSync(here('./reference-script.cjs'), js);
console.log('pages', sections.length, 'queries', qCount, 'groups', groups.map(g => `${g.name}:${g.ids.length}`).join(', '), 'entities', entityIds.length, 'bytes', html.length);
