import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire('/Users/mamistry/github/sports-gsp-cms-api/v1/package.json');
const { parse, print, Kind } = require('graphql');

const sdl = readFileSync(new URL('./schema.graphql', import.meta.url), 'utf8');
const doc = parse(sdl, { noLocation: false });

const typeStr = t => print(t);
const dirs = ds =>
  (ds || []).map(d => ({
    name: d.name.value,
    args: Object.fromEntries((d.arguments || []).map(a => [a.name.value, print(a.value)])),
  }));
const arg = a => ({
  name: a.name.value,
  type: typeStr(a.type),
  required: a.type.kind === Kind.NON_NULL_TYPE && !a.defaultValue,
  nonNull: a.type.kind === Kind.NON_NULL_TYPE,
  default: a.defaultValue ? print(a.defaultValue) : null,
  desc: a.description?.value ?? null,
});
const field = f => ({
  name: f.name.value,
  type: typeStr(f.type),
  desc: f.description?.value ?? null,
  args: (f.arguments || []).map(arg),
  directives: dirs(f.directives),
});

const out = { queries: [], mutations: [], types: {}, inputs: {}, enums: {}, unions: {}, directivesDefs: [] };
for (const d of doc.definitions) {
  if (d.kind === Kind.OBJECT_TYPE_DEFINITION || d.kind === Kind.OBJECT_TYPE_EXTENSION) {
    const name = d.name.value;
    const rec = {
      name,
      extension: d.kind === Kind.OBJECT_TYPE_EXTENSION,
      desc: d.description?.value ?? null,
      directives: dirs(d.directives),
      fields: (d.fields || []).map(field),
      startLine: d.loc.startToken.line,
    };
    if (name === 'Query') out.queries = rec.fields;
    else if (name === 'Mutation') out.mutations = rec.fields;
    else out.types[name] = rec;
  } else if (d.kind === Kind.INPUT_OBJECT_TYPE_DEFINITION) {
    out.inputs[d.name.value] = {
      name: d.name.value,
      desc: d.description?.value ?? null,
      directives: dirs(d.directives),
      fields: (d.fields || []).map(f => ({ name: f.name.value, type: typeStr(f.type), nonNull: f.type.kind === Kind.NON_NULL_TYPE, default: f.defaultValue ? print(f.defaultValue) : null, desc: f.description?.value ?? null })),
    };
  } else if (d.kind === Kind.ENUM_TYPE_DEFINITION) {
    out.enums[d.name.value] = { values: d.values.map(v => v.name.value), desc: d.description?.value ?? null };
  } else if (d.kind === Kind.UNION_TYPE_DEFINITION) {
    out.unions[d.name.value] = d.types.map(t => t.name.value);
  }
}
writeFileSync(new URL('./schema.json', import.meta.url), JSON.stringify(out, null, 2));
console.log('queries', out.queries.length, 'mutations', out.mutations.length, 'types', Object.keys(out.types).length, 'inputs', Object.keys(out.inputs).length, 'enums', Object.keys(out.enums).length);
const withDesc = out.queries.filter(q => q.desc).length;
console.log('queries with desc', withDesc);
console.log('type fields with desc', Object.values(out.types).reduce((n, t) => n + t.fields.filter(f => f.desc).length, 0), 'of', Object.values(out.types).reduce((n, t) => n + t.fields.length, 0));
console.log('query cacheControl:', out.queries.filter(q => q.directives.some(d => d.name === 'cacheControl')).length);
