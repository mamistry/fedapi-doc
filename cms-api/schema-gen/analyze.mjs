// Static cache-policy model (Apollo cacheControl plugin rules) + empirical verification with the real plugin.
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire('/Users/mamistry/github/sports-gsp-cms-api/v1/package.json');
const { parse, GraphQLObjectType, isObjectType, isUnionType, getNamedType, isCompositeType, isEnumType, isListType, isNonNullType, GraphQLUnionType } =
  require('graphql');
const { ApolloServer } = require('@apollo/server');
const { ApolloServerPluginCacheControl } = require('@apollo/server/plugin/cacheControl');
const { buildSubgraphSchema } = require('@apollo/subgraph');

const here = p => new URL(p, import.meta.url);
const S = JSON.parse(readFileSync(here('./schema.json'), 'utf8'));
const sdl = readFileSync(here('./schema.graphql'), 'utf8');
const DEFAULT = 240;

const base = t => t.replace(/[\[\]!]/g, '');
const num = v => (v === undefined ? undefined : Number(v));
const hintOf = dirs => {
  const d = (dirs || []).find(x => x.name === 'cacheControl');
  if (!d) return null;
  if (d.args.inheritMaxAge === 'true') return { inherit: true };
  return { maxAge: d.args.maxAge !== undefined ? num(d.args.maxAge) : undefined };
};
const isComposite = n => !!S.types[n] || !!S.unions[n];
const membersOf = n => (S.unions[n] ? S.unions[n] : S.types[n] ? [n] : []);

// Apollo plugin rules (cacheControl/index.js willResolveField + completion)
function effective(fieldHint, retName, isRoot) {
  let maxAge, inherit = false;
  if (isComposite(retName)) {
    const th = S.types[retName] ? hintOf(S.types[retName].directives) : null;
    if (th) { maxAge = th.maxAge; inherit = !!th.inherit; }
  }
  if (fieldHint?.inherit && maxAge === undefined) inherit = true;
  else if (fieldHint && fieldHint.maxAge !== undefined) maxAge = fieldHint.maxAge;
  if (maxAge === undefined && ((isComposite(retName) && !inherit) || isRoot)) maxAge = DEFAULT;
  return maxAge; // undefined => no restriction
}

function analyzeFrom(startType, startMin, rootLabel) {
  // BFS over selections. state: type name, running min, path steps
  const rows = [];
  const seen = new Set();
  let queue = [{ type: startType, min: startMin, steps: [] }];
  while (queue.length) {
    const next = [];
    for (const st of queue) {
      for (const member of membersOf(st.type)) {
        const t = S.types[member];
        for (const f of t.fields) {
          const ret = base(f.type);
          const eff = effective(hintOf(f.directives), ret, false);
          const newMin = eff === undefined ? st.min : Math.min(st.min, eff);
          const step = { field: f.name, on: S.unions[st.type] ? member : null, owner: member, ret, eff, composite: isComposite(ret) };
          const steps = [...st.steps, step];
          rows.push({ steps, min: newMin, eff, ownerField: `${member}.${f.name}` });
          if (isComposite(ret)) {
            const key = `${ret}:${newMin}`;
            if (!seen.has(key)) { seen.add(key); next.push({ type: ret, min: newMin, steps }); }
          }
        }
      }
    }
    queue = next;
    if (queue.length && rows.length > 400000) break;
  }
  return rows;
}

const pathText = steps => steps.map(s => s.field).join('.');

function distinctLower(rows, baseMin, limit = 2) {
  // first (shortest) path(s) for each distinct min < baseMin, plus first path producing the 240 default clamp
  const byVal = new Map();
  for (const r of rows) {
    if (r.min >= baseMin) continue;
    const arr = byVal.get(r.min) || [];
    // keep different final owner fields only
    if (arr.length < limit && !arr.some(x => x.ownerField === r.ownerField) && r.eff !== undefined && r.eff === r.min) arr.push(r);
    byVal.set(r.min, arr);
  }
  return [...byVal.entries()].sort((a, b) => a[0] - b[0]).map(([v, arr]) => ({ value: v, examples: arr }));
}

// ---------- queries ----------
const out = { default: DEFAULT, queries: {}, entities: {} };
const rootOf = q => {
  const ret = base(q.type);
  const eff = effective(hintOf(q.directives), ret, true);
  const rootField = hintOf(q.directives);
  let basis;
  if (rootField && rootField.maxAge !== undefined) basis = 'field';
  else if (S.types[ret] && hintOf(S.types[ret].directives)?.maxAge !== undefined) basis = 'type';
  else basis = 'default';
  return { ret, baseMin: eff, basis, typeHint: S.types[ret] ? hintOf(S.types[ret].directives) : null };
};

const reachNames = (start, rows) => {
  const names = new Set();
  for (const r of rows) for (const s of r.steps) names.add(s.field);
  return names;
};

for (const q of S.queries) {
  const r = rootOf(q);
  const startMembers = r.ret;
  const rows = analyzeFrom(startMembers, r.baseMin, q.name);
  const lower = distinctLower(rows, r.baseMin);
  // clamp rows (only when base > default): first path reaching a default-clamped composite
  let clamp = null;
  if (r.baseMin > DEFAULT) {
    const hit = rows.find(x => x.min < r.baseMin && x.min === DEFAULT);
    if (hit) clamp = hit;
  }
  const names = reachNames(startMembers, rows);
  out.queries[q.name] = {
    ...r,
    lower: lower.map(l => ({ value: l.value, examples: l.examples.map(e => ({ path: pathText(e.steps), steps: e.steps, owner: e.ownerField })) })),
    clamp: clamp ? { path: pathText(clamp.steps), steps: clamp.steps } : null,
    reachExperience: ['groupingList', 'groupings', 'components'].filter(n => names.has(n)),
    reachTagData: names.has('tagData'),
    reachBrand: [...names].some(n => /brand/i.test(n)),
  };
}

// entities (through _entities: root returns the _Entity union => default)
const entityNames = Object.values(S.types).filter(t => t.directives.some(d => d.name === 'key')).map(t => t.name);
for (const e of entityNames) {
  const th = hintOf(S.types[e].directives);
  // via _entities the member type's own maxAge applies (verified empirically below); otherwise the 240 default
  const entityBase = th && th.maxAge !== undefined ? th.maxAge : DEFAULT;
  const rows = analyzeFrom(e, entityBase, '_entities');
  const lower = distinctLower(rows, entityBase);
  const names = reachNames(e, rows);
  // direct hints on the entity's own fields
  const ownHints = S.types[e].fields.filter(f => hintOf(f.directives)).map(f => ({ field: f.name, hint: hintOf(f.directives) }));
  out.entities[e] = {
    typeHint: th,
    lower: lower.map(l => ({ value: l.value, examples: l.examples.map(x => ({ path: pathText(x.steps), steps: x.steps })) })),
    ownHints,
    reachExperience: ['groupingList', 'groupings', 'components'].filter(n => names.has(n)),
    reachTagData: names.has('tagData'),
    reachBrand: [...names].some(n => /brand/i.test(n)),
    entityBase,
    // when a field returns the entity directly (not via _entities)
    direct: effective(null, e, false),
  };
}

// ---------- empirical verification ----------
const typeDefs = parse(sdl);
const schema = buildSubgraphSchema([{ typeDefs }]);
const pick = {};
const scalarValue = n => ({ String: 'x', ID: 'x', Int: 1, Float: 1, Boolean: true, MongoID: '507f1f77bcf86cd799439011', Date: '2026-01-01T00:00:00.000Z', JSON: {}, ComponentCursor: 'x' }[n] ?? 'x');
function universal(returnType) {
  const named = getNamedType(returnType);
  const list = (() => { let t = returnType; if (isNonNullType(t)) t = t.ofType; return isListType(t); })();
  let v;
  if (isCompositeType(named)) {
    let tn = named.name;
    if (isUnionType(named)) tn = pick[named.name] || named.getTypes()[0].name;
    v = { __typename: tn };
  } else if (isEnumType(named)) v = named.getValues()[0].value;
  else v = scalarValue(named.name);
  return list ? [v] : v;
}
for (const t of Object.values(schema.getTypeMap())) {
  if (!(t instanceof GraphQLObjectType) || t.name.startsWith('__')) continue;
  for (const f of Object.values(t.getFields())) {
    if (f.name.startsWith('_') && t.name === 'Query') continue;
    f.resolve = (_s, _a, _c, info) => universal(info.returnType);
  }
}
for (const t of Object.values(schema.getTypeMap())) if (isUnionType(t) && !t.resolveType) t.resolveType = v => v.__typename;

const server = new ApolloServer({ schema, plugins: [ApolloServerPluginCacheControl({ defaultMaxAge: DEFAULT })], introspection: true });
await server.start();

const gqlSchema = schema;
function lit(type, depth = 0) {
  const named = getNamedType(type);
  let t = type;
  if (isNonNullType(t)) t = t.ofType;
  if (isListType(t)) return `[${lit(t.ofType, depth + 1)}]`;
  if (isEnumType(named)) return named.getValues()[0].name;
  if (named.getFields) {
    const fields = Object.values(named.getFields());
    const oneOf = (named.astNode?.directives || []).some(d => d.name.value === 'oneOf');
    const chosen = oneOf ? [fields[0]] : fields.filter(f => isNonNullType(f.type) && f.defaultValue === undefined);
    return `{${chosen.map(f => `${f.name}: ${lit(f.type, depth + 1)}`).join(', ')}}`;
  }
  const n = named.name;
  if (n === 'Int' || n === 'Float') return '1';
  if (n === 'Boolean') return 'true';
  if (n === 'JSON') return '{}';
  if (n === 'MongoID') return '"507f1f77bcf86cd799439011"';
  if (n === 'Date') return '"2026-01-01T00:00:00.000Z"';
  return '"x"';
}
function selection(steps) {
  if (!steps.length) return '__typename';
  const [s, ...rest] = steps;
  const inner = rest.length ? selection(rest) : s.composite ? '__typename' : '';
  const body = inner ? ` { ${inner} }` : '';
  const fdef = gqlSchema.getType(s.owner)?.getFields?.()[s.field];
  const rq = fdef ? fdef.args.filter(a => isNonNullType(a.type) && a.defaultValue === undefined).map(a => `${a.name}: ${lit(a.type)}`).join(', ') : '';
  const f = `${s.field}${rq ? `(${rq})` : ''}${body}`;
  const nextOwner = s.owner;
  return s.on ? `... on ${s.on} { ${f} }` : f;
}
function buildQuery(qname, steps) {
  const q = S.queries.find(x => x.name === qname);
  const field = Object.values(gqlSchema.getQueryType().getFields()).find(f => f.name === qname);
  const args = field.args.filter(a => isNonNullType(a.type) && a.defaultValue === undefined).map(a => `${a.name}: ${lit(a.type)}`).join(', ');
  const retNamed = getNamedType(field.type);
  const sel = isCompositeType(retNamed) ? ` { ${selection(steps)} }` : '';
  return `query { ${qname}${args ? `(${args})` : ''}${sel} }`;
}
async function policyFor(query, picks = {}) {
  for (const k of Object.keys(pick)) delete pick[k];
  Object.assign(pick, picks);
  const res = await server.executeOperation({ query }, { contextValue: {} });
  if (res.body.kind !== 'single') throw new Error('not single');
  if (res.body.singleResult.errors) throw new Error(JSON.stringify(res.body.singleResult.errors).slice(0, 300) + ' :: ' + query);
  const cc = res.http.headers.get('cache-control');
  const m = /max-age=(\d+)/.exec(cc || '');
  return m ? Number(m[1]) : 0; // no header / no-store => not cacheable (0)
}

const failures = [];
let checks = 0;
for (const q of S.queries) {
  const A = out.queries[q.name];
  const unionPicks = {};
  const test = async (steps, expected, label) => {
    // choose union members from steps
    const picks = {};
    const retName = base(q.type);
    if (S.unions[retName] && steps[0]?.on) picks[retName] = steps[0].on;
    const query = buildQuery(q.name, steps);
    const got = await policyFor(query, picks);
    checks++;
    if (got !== expected) failures.push({ q: q.name, label, expected, got, query });
  };
  try {
    await test([], A.baseMin, 'base');
    for (const l of A.lower) for (const e of l.examples) await test(e.steps, l.value, 'lower:' + e.path);
    if (A.clamp) await test(A.clamp.steps, DEFAULT, 'clamp:' + A.clamp.path);
  } catch (err) {
    failures.push({ q: q.name, error: String(err).slice(0, 400) });
  }
}
// entities through _entities
for (const e of entityNames) {
  const A = out.entities[e];
  const t = S.types[e];
  const key = (S.types[e].directives.find(d => d.name === 'key').args.fields || '').replace(/"/g, '').split(' ')[0] || 'id';
  const run = async (steps, expected, label) => {
    const body = selection(steps.map(s => ({ ...s, on: null })));
    const query = `query { _entities(representations: [{__typename: "${e}", ${key}: "x"}]) { ... on ${e} { ${body} } } }`;
    try {
      const got = await policyFor(query, {});
      checks++;
      if (got !== expected) failures.push({ e, label, expected, got, query });
    } catch (err) { failures.push({ e, label, error: String(err).slice(0, 300), query }); }
  };
  await run([], A.entityBase, 'entity-base');
  for (const l of A.lower) for (const x of l.examples) await run(x.steps, l.value, 'entity-lower:' + x.path);
}
out.verification = { checks, failures };
writeFileSync(here('./analysis.json'), JSON.stringify(out, null, 2));
console.log('checks', checks, 'failures', failures.length);
for (const f of failures.slice(0, 25)) console.log(JSON.stringify(f).slice(0, 500));
await server.stop();
