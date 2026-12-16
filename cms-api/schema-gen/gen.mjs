import { readFileSync, writeFileSync } from 'node:fs';

const here = p => new URL(p, import.meta.url);
const S = JSON.parse(readFileSync(here('./schema.json'), 'utf8'));
const A = JSON.parse(readFileSync(here('./analysis.json'), 'utf8'));
const querySrc = readFileSync('/Users/mamistry/github/sports-gsp-cms-api/v1/src/types/Query.ts', 'utf8');

const ND = 'not documented';
const STAT = {
  fields: Object.values(S.types).reduce((n, t) => n + t.fields.length, 0),
  fieldsDoc: Object.values(S.types).reduce((n, t) => n + t.fields.filter(f => f.desc).length, 0),
  args: S.queries.reduce((n, q) => n + q.args.length, 0),
  argsDoc: S.queries.reduce((n, q) => n + q.args.filter(a => a.desc).length, 0),
  inFields: Object.values(S.inputs).reduce((n, i) => n + i.fields.length, 0),
  inFieldsDoc: Object.values(S.inputs).reduce((n, i) => n + i.fields.filter(f => f.desc).length, 0),
};
const c = x => '`' + x + '`';
const base = t => t.replace(/[\[\]!]/g, '');
const kebab = s => s.replace(/([a-z0-9])([A-Z])/g, '$1-$2').replace(/([A-Z]+)([A-Z][a-z])/g, '$1-$2').toLowerCase();
const qid = n => 'q-' + kebab(n);
const eid = n => 'e-' + kebab(n);
const link = (text, id) => `[${text}](block:${id})`;
const used = new Set();
const cite = id => (used.add(id), `[](source:${id})`);
const cell = s =>
  String(s ?? '')
    .replace(/\r?\n+/g, ' ')
    .replace(/\*/g, '')
    .replace(/>=/g, '\u2265')
    .replace(/<=/g, '\u2264')
    .replace(/</g, '\u2039')
    .replace(/>/g, '\u203a')
    .replace(/\|/g, '\\|')
    .replace(/\{/g, '(')
    .replace(/\}/g, ')')
    .replace(/\s+/g, ' ')
    .trim();
const secs = n => (n === 0 ? '0 s (not stored)' : n === undefined ? ND : `${n} s`);

// ---------------- sources ----------------
const SOURCES = {
  'query-roots': ['Root queries and the arguments added to each', 'v1/src/types/Query.ts', '31:90'],
  'query-hello': ['getHelloWorld and the two deprecations', 'v1/src/types/Query.ts', '92:112'],
  'mock-mutation': ['Mock-only Mutation field', 'v1/src/types/Query.ts', '101:106'],
  'mock-resolver': ['createManyMockManualTweets resolver', 'v1/src/resolvers/mutations/mockData.ts', '102:119'],
  'mock-cap': ['Mock count cap of 25', 'v1/src/resolvers/mutations/mockData.ts', '21:24'],
  'mock-write': ['The only data write: model create', 'v1/src/resolvers/mutations/mockData.ts', '55:57'],
  'mocks-off': ['Schema mocks off in checked-in config', 'v1/.app-config.yaml', '3:3'],
  'schema-gen': ['Schema generation script', 'v1/src/scripts/GenerateSchema.ts', '6:17'],
  'pub-state': ['byPublishedState query helper', 'v1/src/lib/mongooseUtils.ts', '117:127'],
  'allow-unpub': ['allowUnpublishedEntities in checked-in config', 'v1/.app-config.yaml', '13:13'],
  tenants: ['Enabled tenants in app config', 'v1/.app-config.yaml', '56:57'],
  'idx-plugins': ['Apollo plugins, default max age and response cache keys', 'v1/src/index.ts', '113:149'],
  'idx-graphql': ['/graphql middleware and request context', 'v1/src/index.ts', '180:203'],
  'ttl-map': ['Named TTL constants', 'v1/src/lib/constants.ts', '387:403'],
  'ttl-config': ['TTL overrides in checked-in config', 'v1/.app-config.yaml', '15:22'],
  'resp-key': ['Response cache key generator', 'v1/src/lib/cache/responseCacheKey.ts', '162:179'],
  'article-key-fields': ['Root fields that get the article-id key prefix', 'v1/src/lib/cache/responseCacheKey.ts', '17:18'],
  'key-experience': ['Experience key data', 'v1/src/lib/cache/cacheUtils.ts', '18:43'],
  'key-dma': ['DMA key data', 'v1/src/lib/cache/cacheUtils.ts', '58:66'],
  'key-semantic': ['Semantic marker key data', 'v1/src/lib/cache/cacheUtils.ts', '106:123'],
  failopen: ['Redis errors become cache misses', 'v1/src/lib/cache/cacheFailOpen.ts', '37:62'],
  'redis-decode': ['Expired cache values read as a miss', 'v1/src/lib/cache/redisManager.ts', '250:270'],
  'redis-client': ['Redis client selection and DISABLE_CACHE', 'v1/src/lib/cache/redisManager.ts', '102:125'],
  'inv-service': ['Manual invalidation handlers and flag', 'v1/src/lib/cache/invalidation/cacheInvalidationService.ts', '124:135'],
  'inv-video': ['VideoV2 keys cleared', 'v1/src/lib/cache/invalidation/cacheInvalidationService.ts', '47:67'],
  'inv-article': ['Article keys cleared', 'v1/src/lib/cache/invalidation/cacheInvalidationService.ts', '104:118'],
  'change-stream': ['Change stream watch', 'v1/src/lib/cache/invalidation/baseCacheInvalidator.ts', '100:103'],
  'inv-brand-apollo': ['Brand response-cache invalidation', 'v1/src/lib/cache/invalidation/contentBrandCacheInvalidator.ts', '117:123'],
  'inv-brand-redis': ['Brand entity keys cleared', 'v1/src/lib/cache/invalidation/contentBrandCacheInvalidator.ts', '138:152'],
  'ref-article': ['Article reference resolver', 'v1/src/resolvers/referenceResolvers.ts', '80:93'],
  'ref-tag': ['TagV2 reference resolver', 'v1/src/resolvers/referenceResolvers.ts', '161:175'],
  'ref-video': ['VideoV2 reference resolver', 'v1/src/resolvers/referenceResolvers.ts', '248:263'],
  'ref-brand': ['ContentBrand reference resolver', 'v1/src/resolvers/referenceResolvers.ts', '349:362'],
  'ref-flag': ['ENABLE_REFERENCE_NOT_FOUND_ERRORS flag', 'v1/src/resolvers/referenceResolvers.ts', '31:39'],
  'ref-extend': ['Tag.menu and ScoresLeague.tagV2 field resolvers', 'v1/src/resolvers/referenceResolvers.ts', '46:78'],
  'module-meta': ['ModuleMetaData type', 'v1/src/types/ModuleMetadata.ts', '16:24'],
  'module-author': ['ModuleMetaData.author loader call', 'v1/src/types/ModuleMetadata.ts', '133:153'],
  'module-brand': ['ModuleMetaData.brand resolver', 'v1/src/types/ModuleMetadata.ts', '26:131'],
  'brand-ttl': ['ContentBrand TTL setting', 'v1/src/types/ContentBrand.ts', '17:23'],
  'brand-hint': ['ContentBrand type hint', 'v1/src/types/ContentBrand.ts', '269:269'],
  'search-atlas': ['Atlas Search aggregation in the content search resolver', 'v1/src/resolvers/query/search.ts', '88:117'],
  'search-content-hint': ['searchContentLibrary root hint', 'v1/src/resolvers/query/search.ts', '48:48'],
  'search-tag-hint': ['searchTagByMatchTermInternal root hint', 'v1/src/resolvers/query/search.ts', '308:308'],
  'search-game-hint': ['searchGamecastsByLeagueAndDateInternal root hint', 'v1/src/resolvers/query/search.ts', '384:384'],
  'sections-hint': ['validateChannelSectionsInternal root hint', 'v1/src/resolvers/query/channelSections.ts', '31:31'],
  'comp-ttl': ['getChannelComponentBySemanticId TTL setting', 'v1/src/resolvers/query/channelComponentBySemanticId.ts', '19:21'],
  'comp-ids': ['Supported semantic IDs for getChannelComponentBySemanticId', 'v1/src/resolvers/query/channelComponentBySemanticId.ts', '23:49'],
  'tags-ttl': ['tags query TTL setting', 'v1/src/types/TagV2.ts', '443:443'],
  'tags-hint': ['tags root hint', 'v1/src/types/TagV2.ts', '542:542'],
  'tagv2-nohint': ['TagV2 type hint commented out', 'v1/src/types/TagV2.ts', '140:140'],
  'live-related-hint': ['liveActivityRelatedTags root hint', 'v1/src/resolvers/query/liveActivityRelatedTags.ts', '106:106'],
  'channel-ttl': ['Channel data TTL setting', 'v1/src/types/Channel.ts', '31:33'],
  'channel-type-hint': ['Channel type hint', 'v1/src/types/Channel.ts', '46:46'],
  'channel-root-hint-a': ['getChannelByTagUUID root hint', 'v1/src/types/Channel.ts', '425:425'],
  'channel-root-hint-b': ['getChannelBySlug root hint', 'v1/src/types/Channel.ts', '517:517'],
  'article-type-hint': ['Article type hint', 'v1/src/types/Article.ts', '132:132'],
  'article-islive-hint': ['LiveBlog.isLive hint', 'v1/src/types/Article.ts', '114:114'],
  'liveblog-hint': ['liveBlog root hint', 'v1/src/types/Article.ts', '554:554'],
  'video-type-hint': ['Video type hint', 'v1/src/types/Video.ts', '71:71'],
  'videov2-hints': ['VideoV2 type and field hints', 'v1/src/types/VideoV2.ts', '72:113'],
  'page-hint': ['Page type hint', 'v1/src/types/Page.ts', '42:42'],
  'playlist-hint': ['Playlist type hint', 'v1/src/types/Playlist.ts', '18:18'],
  'menu-hint': ['Menu type hint', 'v1/src/types/Menu.ts', '30:30'],
  'taxonomy-hint': ['TaxonomyTerm type hint', 'v1/src/types/TaxonomyTerm.ts', '35:35'],
  'config-hint': ['ConfigJson type hint', 'v1/src/types/ConfigJson.ts', '17:17'],
  'sections-type-hint': ['ChannelSectionSupport type hint', 'v1/src/types/ChannelSectionSupport.ts', '29:29'],
  'watchinfo-hint': ['WatchInfo type hint and TTL setting', 'v1/src/types/WatchInfo.ts', '3:13'],
  affiliates: ['Affiliates request, cache and timeout', 'v1/src/datasources/affiliatesApi.ts', '71:81'],
  'loader-tag': ['TagV2 loader cache TTL', 'v1/src/dataloaders/batchFunctions.ts', '60:60'],
  'loader-video': ['VideoV2 by event id loader cache TTL', 'v1/src/dataloaders/batchFunctions.ts', '391:391'],
  'loader-videostate': ['VideoV2 state loader cache TTL', 'v1/src/dataloaders/batchFunctions.ts', '446:446'],
  'loader-article': ['Article loader cache TTL', 'v1/src/dataloaders/batchFunctions.ts', '490:490'],
  'loader-channel': ['Channel by tag UUID loader cache TTL', 'v1/src/dataloaders/batchFunctions.ts', '243:245'],
  'loader-author': ['Video tag data loader cache TTL', 'v1/src/dataloaders/batchFunctions.ts', '295:298'],
  'loader-logo': ['Category logo loader cache TTL', 'v1/src/dataloaders/batchFunctions.ts', '149:150'],
  'inyourarea-ttl': ['In Your Area TagGroup cache TTL', 'v1/src/types/ChannelComponent.ts', '17:21'],
  'loader-factory': ['Per-request loader factory', 'v1/src/dataloaders/index.ts', '15:39'],
  'idx-routes': ['Express routes', 'v1/src/index.ts', '65:91'],
};
const sourceLines = () =>
  Object.keys(SOURCES)
    .filter(k => used.has(k))
    .map(k => `@source ${k} title="${SOURCES[k][0]}" path=${SOURCES[k][1]} lines=${SOURCES[k][2]}`)
    .join('\n');

// ---------------- helpers over the schema ----------------
const T = n => S.types[n];
const isEnum = n => !!S.enums[n];
const isInput = n => !!S.inputs[n];
const enumNote = tn => {
  const n = base(tn);
  if (!isEnum(n)) return '';
  const v = S.enums[n].values;
  return v.length <= 12 ? ` Values: ${v.map(c).join(', ')}.` : ` ${v.length} values (${v.slice(0, 6).map(c).join(', ')} and more).`;
};
const descText = (desc, typeStr) => {
  let t = cell(desc) || ND;
  const en = enumNote(typeStr);
  if (en && !/[.!?]$/.test(t)) t += '.';
  return t + en;
};
const typeCell = (type, def) => c(type) + (def !== null && def !== undefined ? `, default ${c(def)}` : '');

function inputRows(args) {
  return args.map(a => `| ${c(a.name)} | ${typeCell(a.type, a.default)} | ${descText(a.desc, a.type)} |`);
}
function inputTable(title, rows) {
  if (!rows.length) return `**${title}**\n\nNone. This operation takes no ${title.toLowerCase().replace(' inputs', '')} inputs.\n`;
  return `**${title}**\n\n| Input | Type | Description |\n| --- | --- | --- |\n${rows.join('\n')}\n`;
}
function collectInputObjects(args) {
  const seen = new Map();
  const walk = tn => {
    const n = base(tn);
    if (!isInput(n) || seen.has(n)) return;
    seen.set(n, S.inputs[n]);
    S.inputs[n].fields.forEach(f => walk(f.type));
  };
  args.forEach(a => walk(a.type));
  return [...seen.values()];
}
function inputObjectBlocks(args) {
  return collectInputObjects(args)
    .map(io => {
      const oneOf = io.directives.some(d => d.name === 'oneOf');
      const req = io.fields.filter(f => f.nonNull && f.default === null);
      const rows = io.fields.map(
        f =>
          `| ${c(f.name)} | ${c(f.type)}${f.default !== null ? `, default ${c(f.default)}` : ''}${f.nonNull && f.default === null ? ', required' : ''} | ${descText(f.desc, f.type)} |`,
      );
      const head = oneOf
        ? `Fields of ${c(io.name)}. Send exactly one field (the input is marked ${c('@oneOf')}).`
        : `Fields of ${c(io.name)}. ${req.length ? 'Required inside this object: ' + req.map(f => c(f.name)).join(', ') + '.' : 'No field is required inside this object.'}`;
      return `${head}\n\n| Field | Type | Description |\n| --- | --- | --- |\n${rows.join('\n')}\n`;
    })
    .join('\n');
}
function fieldRows(typeName, skipMeta = false) {
  const t = T(typeName);
  return t.fields.map(f => {
    const extra = f.args.length ? ` Arguments: ${f.args.map(a => c(`${a.name}: ${a.type}`)).join(', ')}.` : '';
    return `| ${c(f.name)} | ${c(f.type)} | ${descText(f.desc, f.type)}${extra} |`;
  });
}

// ---------------- root field to resolver map ----------------
const resolverRef = {};
const rootBlock = querySrc.slice(querySrc.indexOf('const rootFields'), querySrc.indexOf('};', querySrc.indexOf('const rootFields')));
for (const m of rootBlock.matchAll(/^\s{4}(\w+): ([^,]+),/gm)) resolverRef[m[1]] = m[2].trim();
resolverRef.getHelloWorld = null;

// ---------------- query metadata (hand-written, conservative) ----------------
const GROUPS = [
  ['Articles', ['getArticleByCmsId', 'getArticleByUUID', 'getArticleByDisplayId', 'getArticleBySlug', 'getAllArticles', 'liveBlog']],
  ['Videos (Video type)', ['getAllVideos', 'getVideosByEventId', 'getVideoById', 'getVideoByCmsId', 'getVideosByTeamId']],
  ['Pages, playlists, menus, taxonomy and config', ['getPageByUri', 'getAllPlaylists', 'getPlaylistById', 'getPlaylistByCmsId', 'getPlaylistByEventId', 'getTaxonomyByIdAndType', 'getAllMenus', 'getMenuById', 'getConfigJsonByUri']],
  ['Tags', ['getTagByForeignId', 'getTagByForeignIds', 'getTagByUUID', 'getTagBySlugs', 'tags', 'tagByType', 'liveActivityRelatedTags']],
  ['Tag groups', ['getTagGroupByUUID', 'getTagGroupsBySlugs', 'findTagGroup']],
  ['Channels', ['getChannelByCmsId', 'getChannelByTagUUID', 'getChannelByUUID', 'getChannelBySlug', 'getChannelComponentBySemanticId']],
  ['VideoV2', ['getAllVideosV2', 'getVideoV2ByCmsId', 'getVideoV2ById', 'getVideoV2ByEditId', 'getVideoV2TagIdsFromEventIds']],
  ['Search and internal tools', ['searchTagByMatchTermInternal', 'searchGamecastsByLeagueAndDateInternal', 'searchContentLibrary', 'validateChannelSectionsInternal']],
  ['Content brand', ['findContentBrandBySourceUrl']],
];
const groupOf = {};
GROUPS.forEach(([g, ns]) => ns.forEach(n => (groupOf[n] = g)));

const SUMMARY = {
  getArticleByCmsId: 'Looks up one Article by its CMS id.',
  getArticleByUUID: 'Looks up one Article by its UUID.',
  getArticleByDisplayId: 'Looks up one Article by its display id. This is the only Article lookup whose key the schema requires.',
  getArticleBySlug: 'Looks up one Article by its slug.',
  getAllArticles: 'Returns a page of Articles as an ArticleConnection. Optional search parameters, sorting and four paging arguments narrow and order the page.',
  liveBlog: 'Looks up the Article behind a live blog by display id. Its root field carries its own 30 s hint, which replaces the 120 s Article type hint.',
  getAllVideos: 'Returns a list of Video documents. The optional videoFilters input narrows the list by team or event.',
  getVideosByEventId: 'Returns Video documents for one SportRadar event id.',
  getVideoById: 'Looks up one Video by id. What the id refers to is not documented in the schema.',
  getVideoByCmsId: 'Looks up a Video by its CMS id. The schema also accepts limit and skip here; their effect on a single result is not documented.',
  getVideosByTeamId: 'Returns Video documents for one SportRadar team (competitor) id.',
  getPageByUri: 'Looks up one Page by its uri. The optional componentFilters input filters the components on the page.',
  getAllPlaylists: 'Returns every Playlist visible to the tenant.',
  getPlaylistById: 'Looks up one Playlist by id.',
  getPlaylistByCmsId: 'Looks up one Playlist by its CMS id.',
  getPlaylistByEventId: 'Looks up the Playlist for one event id.',
  getTaxonomyByIdAndType: 'Looks up one TaxonomyTerm by id and taxonomy type. Both are required.',
  getAllMenus: 'Returns every Menu visible to the tenant.',
  getMenuById: 'Looks up one Menu by its text id, such as main or footer.',
  getConfigJsonByUri: 'Looks up one ConfigJson document by uri. The uri is required.',
  getTagByForeignId: 'Looks up one TagV2 by a foreign id.',
  getTagByForeignIds: 'Looks up the TagV2 documents that match a list of foreign ids.',
  getTagByUUID: 'Looks up one TagV2 by UUID.',
  getTagBySlugs: 'Looks up the TagV2 documents that match a list of slugs.',
  tags: 'Returns a TagV2Connection for a tagParams input (send exactly one of its fields), with optional pagination control.',
  tagByType: 'Returns a TagV2SearchConnection of tags of one type, with optional search parameters, sorting and paging.',
  liveActivityRelatedTags: 'Returns the teams related to a tag, for a live activity. GAMECAST returns the teams in the game; RELATED returns every team in the tag league.',
  getTagGroupByUUID: 'Looks up one TagGroup by UUID.',
  getTagGroupsBySlugs: 'Looks up the TagGroup documents that match a list of slugs.',
  findTagGroup: 'Finds a TagGroup through a findTagGroupParams input (send exactly one of its fields).',
  getChannelByCmsId: 'Looks up one Channel by its CMS id.',
  getChannelByTagUUID: 'Looks up the Channel that belongs to a TagV2, by that tag UUID. The root field has its own hint, set by MAX_CHANNEL_DATA_CACHE_TTL.',
  getChannelByUUID: 'Looks up one Channel by UUID.',
  getChannelBySlug: 'Looks up the Channel for a TagV2 slug. The root field has its own hint, set by MAX_CHANNEL_DATA_CACHE_TTL.',
  getChannelComponentBySemanticId: 'Looks up one ChannelComponent of a channel by its semantic id. Only a configured set of semantic ids is accepted.',
  getAllVideosV2: 'Returns a list of VideoV2 documents. Four optional filters narrow it: playable, contentType, videoType and tag.',
  getVideoV2ByCmsId: 'Looks up one VideoV2 by its CMS id.',
  getVideoV2ById: 'Looks up one VideoV2 by its eventId.',
  getVideoV2ByEditId: 'Looks up one VideoV2 by the editId of its Offering.',
  getVideoV2TagIdsFromEventIds: 'Resolves tag ids for a list of VideoV2 event ids. Deprecated: "No longer in use".',
  searchTagByMatchTermInternal: 'Searches tags by a match term. The code comment calls it the internal variant for programmatic tool usage.',
  searchGamecastsByLeagueAndDateInternal: 'Searches gamecast tags inside one league for a date or a date range.',
  searchContentLibrary: 'Searches the content library and returns Articles, VideoV2 documents and Tweets. The resolver runs an Atlas Search aggregation on the content search index.',
  validateChannelSectionsInternal: 'Checks, for a list of tags, whether each channel renders a given section semantic id.',
  findContentBrandBySourceUrl: 'Finds the ContentBrand that matches a source identifier, typically a base url such as si.com.',
};

const ROOT_BASIS = {
  liveBlog: ['`liveBlog` carries its own hint set from `CACHE_TTL_MAP.LIVE_BLOG_MAX_AGE`.', 'liveblog-hint'],
  tags: ['`tags` carries its own hint. `TAGS_QUERY_MAX_AGE` overrides the default of 300.', 'tags-hint'],
  liveActivityRelatedTags: ['`liveActivityRelatedTags` carries its own hint, the same `TAGS_QUERY_MAX_AGE` setting as `tags`.', 'live-related-hint'],
  getChannelByTagUUID: ['`getChannelByTagUUID` carries its own hint. `MAX_CHANNEL_DATA_CACHE_TTL` overrides the default of 30.', 'channel-root-hint-a'],
  getChannelBySlug: ['`getChannelBySlug` carries its own hint. `MAX_CHANNEL_DATA_CACHE_TTL` overrides the default of 30.', 'channel-root-hint-b'],
  getChannelComponentBySemanticId: ['`getChannelComponentBySemanticId` carries its own hint. `CHANNEL_COMPONENT_CACHE_TTL` overrides the default of 300.', 'comp-ttl'],
  searchTagByMatchTermInternal: ['The resolver sets the hint from `CACHE_TTL_MAP.TAG_SEARCH_MAX_AGE`.', 'search-tag-hint'],
  searchGamecastsByLeagueAndDateInternal: ['The resolver sets the hint from `CACHE_TTL_MAP.GAMECAST_SEARCH_MAX_AGE`.', 'search-game-hint'],
  searchContentLibrary: ['The resolver sets the hint from `CACHE_TTL_MAP.CONTENT_SEARCH_MAX_AGE`. Hints on the member types do not apply at this field.', 'search-content-hint'],
  validateChannelSectionsInternal: ['The resolver sets `maxAge: 0`, so this query is never stored in the response cache.', 'sections-hint'],
  findContentBrandBySourceUrl: ['The ContentBrand hint is `contentBrandTTL`: 86400 unless `APP_CONFIG_CACHE_TTL_MAP_CONTENT_BRAND_MAX_AGE` sets another value.', 'brand-ttl'],
};
const TYPE_BASIS = {
  Article: ['The `Article` type carries `CACHE_TTL_MAP.ARTICLE_MAX_AGE`.', 'article-type-hint'],
  Video: ['The `Video` type carries `CACHE_TTL_MAP.LEGACY_DEFAULT_TTL`.', 'video-type-hint'],
  VideoV2: ['The `VideoV2` type carries `CACHE_TTL_MAP.VIDEOV2_MAX_AGE`.', 'videov2-hints'],
  Page: ['The `Page` type carries `CACHE_TTL_MAP.LEGACY_DEFAULT_TTL`.', 'page-hint'],
  Playlist: ['The `Playlist` type carries `CACHE_TTL_MAP.LEGACY_DEFAULT_TTL`.', 'playlist-hint'],
  Menu: ['The `Menu` type carries `CACHE_TTL_MAP.LEGACY_DEFAULT_TTL`.', 'menu-hint'],
  TaxonomyTerm: ['The `TaxonomyTerm` type carries `CACHE_TTL_MAP.LEGACY_DEFAULT_TTL`.', 'taxonomy-hint'],
  ConfigJson: ['The `ConfigJson` type carries `CACHE_TTL_MAP.LEGACY_DEFAULT_TTL`.', 'config-hint'],
  Channel: ['The `Channel` type carries `CACHE_TTL_MAP.CHANNEL_MAX_AGE`.', 'channel-type-hint'],
};
const pathLabel = steps => (steps[0]?.on ? `... on ${steps[0].on} { ${steps.map(s => s.field).join('.')} }` : steps.map(s => s.field).join('.'));
// why a nested step lowers the time
function stepBasis(step) {
  const own = `${step.owner}.${step.field}`;
  const fieldHints = {
    'LiveBlog.isLive': ['field hint `CACHE_TTL_MAP.LIVE_BLOG_IS_LIVE_MAX_AGE`', 'article-islive-hint'],
    'VideoV2.videoState': ['field hint `CACHE_TTL_MAP.VIDEOV2_VIDEO_STATE`', 'videov2-hints'],
    'Offering.editId': ['field hint `CACHE_TTL_MAP.VIDEOV2_OFFERING_EDIT_ID`', 'videov2-hints'],
  };
  if (fieldHints[own]) return `${c(own)}: ${fieldHints[own][0]}.${cite(fieldHints[own][1])}`;
  const tb = TYPE_BASIS[step.ret];
  if (tb) return `${c(own)} returns ${c(step.ret)}. ${tb[0]}${cite(tb[1])}`;
  if (step.eff === 240) return `${c(own)} returns ${c(step.ret)}, which has no hint, so the 240 s default applies.`;
  return `${c(own)}.`;
}

// ---------------- cache section for a query ----------------
function cacheBlock(q) {
  const a = A.queries[q.name];
  const ret = a.ret;
  const rows = [];
  let baseWhy;
  if (a.basis === 'field' && ROOT_BASIS[q.name]) baseWhy = ROOT_BASIS[q.name][0] + cite(ROOT_BASIS[q.name][1]);
  else if (a.basis === 'type' && TYPE_BASIS[ret]) baseWhy = TYPE_BASIS[ret][0] + cite(TYPE_BASIS[ret][1]);
  else if (a.basis === 'default') baseWhy = `Neither the root field nor ${c(ret)} has a hint, so the 240 s plugin default applies.${cite('idx-plugins')}`;
  else baseWhy = ND;
  const onlyScalar = q.name === 'getHelloWorld' ? 'The root field (it returns a String)' : `Only ${c('__typename')} and scalar fields of ${c(ret)}`;
  rows.push(`| ${onlyScalar} | ${secs(a.baseMin)} | ${baseWhy} |`);
  const extraRows = [];
  if (a.clamp) extraRows.push([240, `| Any nested object field without a hint, for example ${c(a.clamp.path)} | 240 s | The field returns a type with no hint, so Apollo applies the 240 s default and the response drops to 240 s.${cite('idx-plugins')} |`]);
  for (const l of a.lower) {
    if (a.clamp && l.value === 240) continue;
    for (const e of l.examples) {
      const last = e.steps[e.steps.length - 1];
      extraRows.push([l.value, `| Selecting ${c(pathLabel(e.steps))} | ${secs(l.value)} | ${stepBasis(last)} |`]);
    }
  }
  extraRows.sort((x, y) => y[0] - x[0]).forEach(r => rows.push(r[1]));
  rows.push(`| A request that carries ${c('x-cms-auth')} | Not read from or written to the response cache | Internal requests skip the whole-response cache.${cite('idx-plugins')} |`);
  rows.push(`| A response that contains a GraphQL error | Not stored | The response cache stores only error-free responses (Apollo plugin behavior). |`);
  const keyNotes = [];
  if (q.name === 'getArticleByDisplayId' || q.name === 'liveBlog')
    keyNotes.push(`Key prefix ${c('article-id:<displayId>')} when ${c('ARTICLE_CACHE_KEYS_ENABLED')} is ${c('true')}, so every cached variant of one article can be found and cleared together.${cite('article-key-fields')}${cite('resp-key')}`);
  if (a.reachExperience.length || q.name === 'getChannelComponentBySemanticId')
    keyNotes.push(`Key data ${c('experience=<value>')} when the query text contains ${c('groupingList')}, ${c('groupings')}, ${c('components')} or ${c('getChannelComponentBySemanticId')}. Reachable here through ${[...a.reachExperience.map(c), ...(q.name === 'getChannelComponentBySemanticId' ? [c('getChannelComponentBySemanticId')] : [])].join(', ')}.${cite('key-experience')}`);
  if (a.reachTagData)
    keyNotes.push(`Key data ${c('dma=<code>')} (${c('dma=none')} without a DMA) when the query text contains ${c('tagData')}.${cite('key-dma')}`);
  if (a.reachBrand || /brand/i.test(q.name))
    keyNotes.push(`Marker ${c('contentbrand')} on the key when the query text contains ${c('contentBrand')}, ${c('brand')}, ${c('Brand')} or ${c('ModuleMetaData')}. That marker is what lets a ContentBrand change clear these responses.${cite('key-semantic')}`);
  const early = [];
  if (q.name === 'getArticleByDisplayId' || q.name === 'liveBlog')
    early.push(`Early removal: ${c('POST /cache-invalidations')} for ${c('ARTICLE')}, only with ${c('ENABLE_CACHE_INVALIDATION_API')} and ${c('ARTICLE_CACHE_KEYS_ENABLED')}.${cite('inv-article')}`);
  if (['VideoV2'].includes(ret))
    early.push(`Early removal: ${c('POST /cache-invalidations')} for ${c('VIDEO_V2')} clears the video entity key. The documented target is the entity cache; whether it also clears these whole responses is not documented.${cite('inv-video')}`);
  if (a.reachBrand || /brand/i.test(q.name))
    early.push(`Early removal: the ContentBrand change stream, only with ${c('ENABLE_CACHE_INVALIDATION')}, clears response-cache keys that end in ${c('contentbrand')}.${cite('inv-brand-apollo')}`);
  if (!early.length) early.push(`Early removal: none specific to this query. The entry expires by TTL unless a broader opt-in path applies (see ${link('Cache model', 'cache-model')}).`);
  const perEntity = `Per-entity Redis cache: whether this root resolver reads the loader caches is not verified. Entity hydration and nested loader fields use the TTLs in ${link('Cache model', 'cache-model')}.`;
  return `**Field-dependent cache time**\n\nThe response is stored for the lowest time among the fields you select. Numbers are the defaults with no environment overrides set.\n\n| If your selection includes | Whole-response cache time | Why |\n| --- | --- | --- |\n${rows.join('\n')}\n\n**Cache key and other layers**\n\n${[...keyNotes.map(x => `- ${x}`), `- ${perEntity}`, ...early.map(x => `- ${x}`)].join('\n')}\n`;
}

// ---------------- return-fields section for a query ----------------
function returnBlock(q) {
  const ret = base(q.type);
  const listed = /^\[/.test(q.type.replace(/!$/, '')) ? 'a list of ' : '';
  const isEntity = T(ret)?.directives.some(d => d.name === 'key');
  if (S.unions[ret]) {
    const members = S.unions[ret];
    const rows = members.map(m => {
      const t = T(m);
      const pg = T(m)?.directives.some(d => d.name === 'key') ? link(m, eid(m)) : m;
      return `| ${pg} | ${t.fields.length} | ${m === 'Tweet' ? `${c('id')} only in this subgraph's schema` : 'Select fields with an inline fragment; see the entity page'} |`;
    });
    return `**Return fields**\n\nReturns ${listed}${c(ret)}, a union. Select fields with an inline fragment such as ${c('... on VideoV2 { eventId }')}.\n\n| Member type | Fields | Note |\n| --- | --- | --- |\n${rows.join('\n')}\n`;
  }
  if (!T(ret)) return `**Return fields**\n\nReturns ${c(q.type)}, a scalar with no sub-fields.\n`;
  const lead = isEntity ? `Returns ${listed}${c(ret)}, a federated entity (${link(ret + ' entity page', eid(ret))}).` : `Returns ${listed}${c(ret)}.`;
  const nested = `Nested object types are listed by name only; their own fields are not expanded on this page.`;
  return `**Return fields**\n\n${lead} ${T(ret).fields.length} fields. ${nested}\n\n| Field | Type | Description |\n| --- | --- | --- |\n${fieldRows(ret).join('\n')}\n`;
}

// ---------------- query panel ----------------
function queryPanel(q) {
  const reqArgs = q.args.filter(a => a.required);
  const optArgs = q.args.filter(a => !a.required);
  const group = groupOf[q.name] || 'Other';
  const depr = q.directives.find(d => d.name === 'deprecated');
  const resolver = resolverRef[q.name] ? c(resolverRef[q.name]) : q.name === 'getHelloWorld' ? 'an inline resolver that returns a fixed string' : 'a custom resolver (see the source)';
  const notes = [];
  if (q.name === 'getChannelComponentBySemanticId')
    notes.push(`The accepted semantic ids come from ${c('CHANNEL_COMPONENT_SUPPORTED_SEMANTIC_IDS')}. If no valid id is configured, the code logs that the query rejects all requests.${cite('comp-ids')}`);
  if (q.name === 'searchContentLibrary') notes.push(`Atlas Search aggregation details are in the source.${cite('search-atlas')}`);
  const lines = [];
  lines.push(`## ${q.name} {#${qid(q.name)} span=12}`);
  lines.push('');
  lines.push(`${link('Back to the query index', 'queries-index')} · Group: ${group} · Backed by ${resolver}.${cite('query-roots')}${depr ? ` **Deprecated:** ${cell(depr.args.reason.replace(/"/g, ''))}.${cite('query-hello')}` : ''}`);
  lines.push('');
  lines.push(`${SUMMARY[q.name] ?? cell(q.desc) ?? ND}${notes.length ? ' ' + notes.join(' ') : ''}`);
  lines.push('');
  const reqRows = inputRows(reqArgs);
  const optRows = inputRows(optArgs);
  lines.push(inputTable('Required inputs', reqRows));
  lines.push(inputTable('Optional inputs', optRows));
  const io = inputObjectBlocks(q.args);
  if (io) lines.push(io);
  lines.push(returnBlock(q));
  lines.push(cacheBlock(q));
  return lines.join('\n');
}

// ---------------- entity metadata ----------------
const ENT = {
  Article: {
    what: 'An editorial article document. Federation keys are the uuid and the hash.',
    resolve: `Has an explicit ${c('__resolveReference')}. It decodes the base64 ${c('hash')} into tenant and uuid, then loads the article through the Article loader.${cite('ref-article')}`,
    redis: [['Article by UUID loader', '300 s', `${c('APP_CONFIG_CACHE_TTL_ARTICLE')} overrides 300.${cite('loader-article')}`]],
    early: `${c('POST /cache-invalidations')} for ${c('ARTICLE')} clears the per-article key set, only with ${c('ENABLE_CACHE_INVALIDATION_API')} and ${c('ARTICLE_CACHE_KEYS_ENABLED')}.${cite('inv-article')}`,
    typeHint: ['article-type-hint', `${c('CACHE_TTL_MAP.ARTICLE_MAX_AGE')}`],
  },
  TagV2: {
    what: 'A taxonomy tag. Keys are uuid, slug and hash.',
    resolve: `Has an explicit ${c('__resolveReference')} that decodes the ${c('hash')} and loads the tag.${cite('ref-tag')}`,
    redis: [['TagV2 by UUID loader', '300 s', `${c('APP_CONFIG_CACHE_TTL_MAP_TAGV_2_MAX_AGE')} overrides 300.${cite('loader-tag')}`]],
    early: 'No opt-in early-removal path targets TagV2. Entries expire by TTL.',
    typeHint: null,
    note: `The type hint is commented out in the source, so a field that returns ${c('TagV2')} gets the 240 s default.${cite('tagv2-nohint')} The ${c('watchInfo')} field calls the Affiliates API, which caches its response for 7200 s by default.${cite('affiliates')}`,
  },
  VideoV2: {
    what: 'A video with offerings and a video state. Keys are eventId and hash.',
    resolve: `Has an explicit ${c('__resolveReference')} that decodes the ${c('hash')} into tenant and eventId.${cite('ref-video')}`,
    redis: [
      ['VideoV2 by event id loader', '300 s', `${c('APP_CONFIG_CACHE_TTL_VIDEO_V2')} overrides 300.${cite('loader-video')}`],
      ['VideoV2 state loader', '10 s', `${c('APP_CONFIG_CACHE_TTL_VIDEO_VIDEOSTATE_V2')} overrides 10.${cite('loader-videostate')}`],
    ],
    early: `${c('POST /cache-invalidations')} for ${c('VIDEO_V2')} clears the entity key, and the video-state key when state changed or no changed fields were sent, only with ${c('ENABLE_CACHE_INVALIDATION_API')}.${cite('inv-video')}`,
    typeHint: ['videov2-hints', `${c('CACHE_TTL_MAP.VIDEOV2_MAX_AGE')}`],
  },
  ContentBrand: {
    what: 'The brand or source for content, primarily for External Articles (the schema description). The key is source.',
    resolve: `Has an explicit ${c('__resolveReference')} that decodes the ${c('hash')}.${cite('ref-brand')}`,
    redis: [
      ['ContentBrand entity', '86400 s', `${c('APP_CONFIG_CACHE_TTL_MAP_CONTENT_BRAND_MAX_AGE')} overrides 86400.${cite('brand-ttl')}`],
      ['Brand resolved for ModuleMetaData.brand', '300 s', `Fixed ${c('MODULE_METADATA_BRAND_CACHE_TTL')}.${cite('brand-ttl')}`],
    ],
    early: `The Mongo change stream, only with ${c('ENABLE_CACHE_INVALIDATION')}, clears brand entity keys (including ${c('modulemetadata-brand:')} keys) and response-cache keys that end in ${c('contentbrand')}.${cite('inv-brand-redis')}${cite('inv-brand-apollo')}`,
    typeHint: ['brand-hint', `${c('contentBrandTTL')}`],
  },
  ModuleMetaData: {
    what: 'Metadata for a video module, owned by another subgraph. This subgraph overrides its author field and resolves its brand. The key is hash.',
    resolve: `The repo has no ${c('__resolveReference')} for it. The ${c('brand')} resolver decodes the ${c('hash')} (tenant, source, providerName, slug) itself.${cite('module-brand')} ${c('author')} is ${c('@requires')} ${c('videoContentId')} and ${c('tenant')} and uses ${c('@override(from: "content-modules-api")')}.${cite('module-author')}`,
    redis: [
      ['ModuleMetaData.author tag data', '300 s', `${c('APP_CONFIG_CACHE_TTL_MAP_MODULE_META_DATA_AUTHOR_MAX_AGE')} overrides 300.${cite('loader-author')}`],
      ['ModuleMetaData.brand', '300 s', `Fixed ${c('MODULE_METADATA_BRAND_CACHE_TTL')}.${cite('brand-ttl')}`],
    ],
    early: `Brand changes clear ${c('modulemetadata-brand:')} keys and ${c('contentbrand')} response keys when ${c('ENABLE_CACHE_INVALIDATION')} is on.${cite('inv-brand-redis')}`,
    typeHint: null,
    note: `${c('author')} declares ${c('@cacheControl(maxAge: 300)')} (default; ${c('APP_CONFIG_CACHE_TTL_MAP_MODULE_META_DATA_AUTHOR_MAX_AGE')} overrides it) and ${c('brand')} returns ${c('ContentBrand')} (86400 s type hint). Neither is below the 240 s default of an ${c('_entities')} call, so neither lowers the response.\n\n${c('brand')} behavior in code:${cite('module-brand')}\n\n- It is null when the hash is missing, undecodable or has no source.\n- It is also null when the hash slug is not the home-tab slug and an author tag exists.\n- A source of ${c('EXTERNAL_ARTICLE_NO_SOURCE')} returns the default ContentBrand.\n- Any other source goes through a 300 s cache lookup, with the default ContentBrand as the fallback.`,
  },
  Channel: {
    what: 'A channel attached to a tag. Key is uuid.',
    resolve: `No ${c('__resolveReference')} in this repo.`,
    redis: [['Channel by tag UUID loader', '600 s', `${c('CHANNEL_SECTIONS_TTL')} overrides 600; a value of 0 or below disables it.${cite('loader-channel')}`]],
    early: 'No opt-in early-removal path targets Channel. Entries expire by TTL.',
    typeHint: ['channel-type-hint', `${c('CACHE_TTL_MAP.CHANNEL_MAX_AGE')}`],
  },
  ChannelComponent: {
    what: 'A component of a channel, found by semantic id. Key is uuid.',
    resolve: `No ${c('__resolveReference')} in this repo.`,
    redis: [['In Your Area TagGroup by DMA', '86400 s', `${c('TAGS_IN_YOUR_AREA_MAX_AGE')} overrides 86400.${cite('inyourarea-ttl')}`]],
    early: 'No opt-in early-removal path targets ChannelComponent. Entries expire by TTL.',
    typeHint: null,
    note: `Type hint is ${c('inheritMaxAge')}. The ${c('watchInfo')} field calls the Affiliates API, which caches its response for 7200 s by default.${cite('affiliates')}`,
  },
};
const ENT_DEFAULT = (name, t) => ({
  what: `Entity type with ${t.directives.filter(d => d.name === 'key').map(d => 'key ' + d.args.fields.replace(/"/g, '')).join(' and ')}.`,
  resolve: `No ${c('__resolveReference')} in this repo.`,
  redis: [],
  early: 'No opt-in early-removal path targets this type. Entries expire by TTL.',
  typeHint: null,
});
Object.assign(ENT, {
  Tag: { what: 'An entity owned by another subgraph that this subgraph extends with one field, menu. Key is id.', resolve: `The ${c('menu')} field has a resolver that finds the Menu from the tag permalink (or its root permalink); there is no ${c('__resolveReference')}.${cite('ref-extend')}`, redis: [], early: 'No opt-in early-removal path targets this type.', typeHint: null, note: `${c('menu')} returns ${c('Menu')}, whose type hint is 30 s.${cite('menu-hint')}` },
  ScoresLeague: { what: 'An entity owned by another subgraph that this subgraph extends with tagV2. Key is id.', resolve: `The ${c('tagV2')} field resolves the league TagV2 from the league slug; there is no ${c('__resolveReference')}.${cite('ref-extend')}`, redis: [], early: 'No opt-in early-removal path targets this type.', typeHint: null },
  ScoresGame: { what: 'An entity owned by another subgraph that this subgraph extends with gamecastTag. Key is id.', resolve: `No ${c('__resolveReference')} in this repo. Where ${c('gamecastTag')} is resolved is not verified here.`, redis: [], early: 'No opt-in early-removal path targets this type.', typeHint: null },
  ScoresEvent: { what: 'An entity owned by another subgraph that this subgraph extends with gamecastTag. Key is id.', resolve: `No ${c('__resolveReference')} in this repo. Where ${c('gamecastTag')} is resolved is not verified here.`, redis: [], early: 'No opt-in early-removal path targets this type.', typeHint: null },
  ExternalArticle: { what: 'An article owned by another subgraph. This subgraph adds brand, resolved from source and providerName. Key is id.', resolve: `No ${c('__resolveReference')} in this repo.`, redis: [], early: `Brand changes can clear related responses when ${c('ENABLE_CACHE_INVALIDATION')} is on.${cite('inv-brand-apollo')}`, typeHint: null, note: `${c('brand')} returns ${c('ContentBrand')} (86400 s type hint), which does not lower a 240 s response.` },
  Tweet: { what: 'A stub entity. The key is declared with resolvable: false, so this subgraph never resolves a Tweet from a key. The type appears in searchContentLibrary results and in the mock mutation.', resolve: `Not resolvable by key (${c('resolvable: false')}).`, redis: [], early: 'No opt-in early-removal path targets this type.', typeHint: null },
  Video: { what: 'A video document, distinct from VideoV2. Key is _id.', resolve: `No ${c('__resolveReference')} in this repo.`, redis: [], early: 'No opt-in early-removal path targets this type.', typeHint: ['video-type-hint', `${c('CACHE_TTL_MAP.LEGACY_DEFAULT_TTL')}`] },
  Page: { what: 'A CMS page, found by uri. Key is _id.', resolve: `No ${c('__resolveReference')} in this repo.`, redis: [], early: 'No opt-in early-removal path targets this type.', typeHint: ['page-hint', `${c('CACHE_TTL_MAP.LEGACY_DEFAULT_TTL')}`] },
  ConfigJson: { what: 'A JSON configuration document. Key is _id.', resolve: `No ${c('__resolveReference')} in this repo.`, redis: [], early: 'No opt-in early-removal path targets this type.', typeHint: ['config-hint', `${c('CACHE_TTL_MAP.LEGACY_DEFAULT_TTL')}`] },
  Content: { what: 'A content entity. Key is hash, added by the custom hashKey directive.', resolve: `No ${c('__resolveReference')} in this repo.`, redis: [], early: 'No opt-in early-removal path targets this type.', typeHint: null, note: `Type hint is ${c('inheritMaxAge')}.` },
  Component: { what: 'A component entity. Key is type.', resolve: `No ${c('__resolveReference')} in this repo.`, redis: [], early: 'No opt-in early-removal path targets this type.', typeHint: null, note: `Type hint is ${c('inheritMaxAge')}.` },
  GroupingHeader: { what: 'A grouping header used by channel component groupings. Key is id plus slug.', resolve: `No ${c('__resolveReference')} in this repo.`, redis: [], early: 'No opt-in early-removal path targets this type.', typeHint: null, note: `Type hint is ${c('inheritMaxAge')}.` },
  ChannelStreamMetaData: { what: 'A channel stream metadata entry. Key is id.', resolve: `No ${c('__resolveReference')} in this repo.`, redis: [], early: 'No opt-in early-removal path targets this type.', typeHint: null, note: `Type hint is ${c('inheritMaxAge')}.` },
  StreamMetaData: { what: 'A stream metadata entry. Key is id.', resolve: `No ${c('__resolveReference')} in this repo.`, redis: [], early: 'No opt-in early-removal path targets this type.', typeHint: null, note: `Type hint is ${c('inheritMaxAge')}.` },
  FollowingMetadata: { what: 'Following labels and category logo for a tag. Key is uuid.', resolve: `No ${c('__resolveReference')} in this repo.`, redis: [], early: 'No opt-in early-removal path targets this type.', typeHint: null },
});

const originOf = n => {
  const t = S.types[n];
  if (n === 'ModuleMetaData') return 'Shared with another subgraph; author is overridden here';
  if (t.extension || ['ScoresGame', 'ScoresEvent', 'ExternalArticle'].includes(n)) return 'Extended from another subgraph';
  return 'Defined by this subgraph';
};
const entityNames = Object.values(S.types).filter(t => t.directives.some(d => d.name === 'key')).map(t => t.name);
const returnedBy = {};
for (const q of S.queries) {
  const r = base(q.type);
  (S.unions[r] || [r]).forEach(m => (returnedBy[m] = returnedBy[m] || []).push(q.name));
}

function entityPanel(name) {
  const t = T(name);
  const m = ENT[name] || ENT_DEFAULT(name, t);
  const keys = t.directives.filter(d => d.name === 'key').map(d => {
    const extra = d.args.resolvable === 'false' ? ' (resolvable: false)' : '';
    return c(d.args.fields.replace(/"/g, '')) + extra;
  });
  const lines = [];
  lines.push(`## ${name} {#${eid(name)} span=12}`);
  lines.push('');
  lines.push(`${link('Back to the entity index', 'entities-index')} · ${originOf(name)}.`);
  lines.push('');
  lines.push(`${m.what}`);
  lines.push('');
  const rb = (returnedBy[name] || []).map(n => link(n, qid(n)));
  lines.push('| Property | Value |');
  lines.push('| --- | --- |');
  lines.push(`| Federation key${keys.length > 1 ? 's' : ''} | ${keys.join(', ')} |`);
  lines.push(`| How ${c('_entities')} resolves it | ${m.resolve} |`);
  lines.push(`| Root queries that return it | ${rb.length ? rb.join(', ') : 'None.'} |`);
  lines.push('');
  // fields
  const documented = t.fields.filter(f => f.desc);
  const ext = t.fields.filter(f => f.directives.some(d => ['external', 'requires', 'override'].includes(d.name)));
  lines.push(`**Fields (${t.fields.length})**`);
  lines.push('');
  if (t.fields.length <= 8) {
    lines.push('| Field | Type | Description |');
    lines.push('| --- | --- | --- |');
    t.fields.forEach(f => {
      const fed = f.directives.filter(d => ['external', 'requires', 'override'].includes(d.name)).map(d => '@' + d.name + (Object.keys(d.args).length ? '(' + Object.entries(d.args).map(([k, v]) => `${k}: ${v.replace(/"/g, '')}`).join(', ') + ')' : ''));
      const extra = f.args.length ? ` Arguments: ${f.args.map(a => c(`${a.name}: ${a.type}`)).join(', ')}.` : '';
      lines.push(`| ${c(f.name)} | ${c(f.type)} | ${descText(f.desc, f.type)}${extra}${fed.length ? ' Federation: ' + fed.map(c).join(', ') + '.' : ''} |`);
    });
  } else {
    lines.push(`${t.fields.map(f => c(f.name)).join(', ')}.`);
    lines.push('');
    lines.push(documented.length ? `Descriptions exist in the schema for ${documented.length} of these ${t.fields.length} fields; the rest are ${ND}.` : `The schema has no description for any of these ${t.fields.length} fields, so all are ${ND}.`);
    if (documented.length) {
      lines.push('');
      lines.push('| Documented field | Type | Description |');
      lines.push('| --- | --- | --- |');
      documented.forEach(f => lines.push(`| ${c(f.name)} | ${c(f.type)} | ${cell(f.desc)} |`));
    }
  }
  lines.push('');
  // cache
  const e = A.entities[name];
  const hintCell = m.typeHint ? `${secs(e.entityBase)}. Type hint ${m.typeHint[1]}.${cite(m.typeHint[0])}` : e.entityBase === 240 ? `240 s. No type hint, so the plugin default applies.${cite('idx-plugins')}` : secs(e.entityBase);
  const rows = [];
  rows.push(`| Resolved through ${c('_entities')}, scalar fields only | ${secs(e.entityBase)} | ${m.typeHint ? `The ${c(name)} type hint is used for the ${c('_entities')} call.` : `No ${c(name)} type hint, so the 240 s default applies.`}${cite('idx-plugins')} |`);
  [...e.lower].sort((x, y) => y.value - x.value).forEach(l => l.examples.forEach(x => rows.push(`| Selecting ${c(x.path)} | ${secs(l.value)} | ${stepBasis(x.steps[x.steps.length - 1])} |`)));
  rows.push(`| A request that carries ${c('x-cms-auth')} | Not read from or written to the response cache | Internal requests skip the whole-response cache.${cite('idx-plugins')} |`);
  lines.push('**Field-dependent cache time**');
  lines.push('');
  lines.push(`Gateway ${c('_entities')} calls are ordinary requests on ${c('/graphql')}, so the response cache and cache-control rules apply to them.${cite('idx-graphql')} The type hint applies to the ${c('_entities')} root field; the 240 s plugin default applies when the type has none. This was checked by running Apollo's plugin on the generated schema.`);
  lines.push('');
  lines.push('| If the entity selection includes | Whole-response cache time | Why |');
  lines.push('| --- | --- | --- |');
  lines.push(...rows);
  lines.push('');
  if (m.note) {
    lines.push(m.note);
    lines.push('');
  }
  lines.push('**Per-entity Redis cache and early removal**');
  lines.push('');
  if (m.redis.length) {
    lines.push('| Cached item | TTL | Setting |');
    lines.push('| --- | --- | --- |');
    m.redis.forEach(r => lines.push(`| ${r[0]} | ${r[1]} | ${r[2]} |`));
  } else {
    lines.push(`No per-entity Redis cache for this type was found in the loaders or type files. This is a search result, not a runtime check.`);
  }
  lines.push('');
  lines.push(`Early removal: ${m.early}`);
  if (e.reachExperience.length || e.reachTagData || e.reachBrand) {
    lines.push('');
    const ks = [];
    if (e.reachExperience.length) ks.push(`${c('experience=')} when the query text contains ${c('groupings')}, ${c('groupingList')} or ${c('components')}`);
    if (e.reachTagData) ks.push(`${c('dma=')} when it contains ${c('tagData')}`);
    if (e.reachBrand) ks.push(`the ${c('contentbrand')} marker when it contains brand or ModuleMetaData`);
    lines.push(`Cache key fragments that can apply: ${ks.join('; ')}.`);
  }
  return lines.join('\n');
}

// ---------------- mutation ----------------
function mutationPanel() {
  return `## createMockManualTweets {#m-create-mock-manual-tweets span=12}

${link('Back to the mutation index', 'mutations-index')} · Group: Mock data · Backed by ${c('createManyMockManualTweets')} in ${c('resolvers/mutations/mockData.ts')}.${cite('mock-resolver')}

Creates up to 25 mock Tweet documents for a tenant and returns them. It is the only mutation the code registers, and the model create behind it is the code's only data write. The field exists only when ${c('supportsSchemaMocks')} is ${c('true')}; the checked-in config sets it to ${c('false')}, so the generated schema has no Mutation type.${cite('mock-mutation')}${cite('mocks-off')}${cite('mock-write')}

**Required inputs**

| Input | Type | Description |
| --- | --- | --- |
| ${c('tenant')} | ${c('Tenant!')} | ${ND}. Values: ${S.enums.Tenant.values.map(c).join(', ')}. |

**Optional inputs**

| Input | Type | Description |
| --- | --- | --- |
| ${c('howMany')} | ${c('Int')} | ${ND}. The resolver throws "Cannot create more than 25 mocks at a time" when the value is above 25.${cite('mock-cap')} Behavior when it is omitted is not documented. |

${c('publishedOnly')} is not an input here: it is added only to root queries.${cite('query-roots')}

**Return fields**

Returns ${c('[Tweet!]!')}. In this subgraph ${c('Tweet')} exposes one field.

| Field | Type | Description |
| --- | --- | --- |
| ${c('id')} | ${c('ID!')} | ${ND}. |

**Field-dependent cache time**

| If your request is | Whole-response cache time | Why |
| --- | --- | --- |
| Any ${c('createMockManualTweets')} call | Never stored | The response cache reads and writes only ${c('query')} operations (Apollo plugin behavior). The field's own cache hint is ${ND}. |
`;
}

// ---------------- assemble ----------------
const out = [];
const queriesAll = S.queries;
const qByName = Object.fromEntries(queriesAll.map(q => [q.name, q]));

out.push(`# cms-api API reference: 45 queries, no real mutations, 22 entities {#cms-api-reference}

cms-api is a **read-only federated GraphQL subgraph**. It has **45 root queries**, **no real mutation** (one mock-only write field, off in checked-in config) and **22 entity types**. Each page shows inputs, return fields and the cache time for the fields you select.

- Queries come first: every one has required and optional inputs, return fields and a cache time that depends on the fields selected.${cite('query-roots')}
- Mutations come second: the only one is ${c('createMockManualTweets')}, present only when ${c('supportsSchemaMocks')} is true.${cite('mock-mutation')}
- Entities come third: 22 federated types, of which only Article, TagV2, VideoV2 and ContentBrand have an explicit ${c('__resolveReference')}.${cite('ref-article')}
- Cache time is the lowest hint among the selected fields. All cache numbers were checked by running Apollo's cache-control plugin on the generated schema.${cite('idx-plugins')}

@answer scope="cms-api at commit d4d56ee, tenant br, read path. Unstated facts are marked not documented."
@meta locale=en repo_url=https://github.com/warnermediacode/sports-gsp-cms-api repo_revision=d4d56ee31cf1446349a479c8fe2655251d271e71
@@SOURCES@@
`);

// reading guide
out.push(`## How to read this reference {#reading-guide span=12}

Jump to ${link('Queries', 'queries-index')}, ${link('Mutations', 'mutations-index')} or ${link('Entities', 'entities-index')}. Every operation and entity has its own panel; each panel links back to its index.

| Convention | Meaning |
| --- | --- |
| Required input | A non-null argument with no default in the generated schema. |
| Optional input | Everything else. Lookup keys such as ${c('cmsId')} are nullable in the schema; what happens when one is omitted is not documented. |
| ${c('tenant')} | Added as ${c('Tenant!')} to every root query. The enum has ${S.enums.Tenant.values.length} values; checked-in config enables only ${c('br')}.${cite('query-roots')}${cite('tenants')} |
| ${c('publishedOnly')} | Added as ${c('Boolean')}, default ${c('true')}, to every root query. With ${c('allowUnpublishedEntities')} set to ${c('false')} (checked-in) the code forces published documents regardless of the caller.${cite('pub-state')}${cite('allow-unpub')} |
| ${ND} | The generated schema has no description for that item. Only ${STAT.fieldsDoc} of ${STAT.fields} type fields, ${STAT.argsDoc} of ${STAT.args} query arguments and ${STAT.inFieldsDoc} of ${STAT.inFields} input-object fields have one. |
| Cache numbers | Defaults with no environment override set. A deployment can override several of them; deployed values are not documented here.${cite('ttl-config')} |

The schema text on these pages comes from the SDL that ${c('GenerateSchema.ts')} prints at this commit.${cite('schema-gen')} It has 46 ${c('Query')} fields: the 45 root queries plus the deprecated ${c('getHelloWorld')}.${cite('query-hello')}
`);

// cache model
out.push(`## Cache model shared by every page {#cache-model span=12}

Two Redis-backed layers sit in front of MongoDB. The field-dependent number on each page is layer 1.

**Layer 1: whole-response cache.** It stores a full GraphQL response, only for ${c('query')} operations, only when the response has no errors and a policy of more than 0 s. The stored time is the policy's max age.${cite('idx-plugins')}

| Rule | Effect |
| --- | --- |
| Root field and nested fields that return an object type | Use the field hint, else the return type's hint, else the 240 s default.${cite('idx-plugins')} |
| Scalar fields | Inherit the parent; they lower the response only when they carry their own hint (for example ${c('LiveBlog.isLive')}). |
| ${c('inheritMaxAge')} types | Take the parent's time and never lower it. |
| Whole response | The lowest max age among all selected fields. |
| Through ${c('_entities')} | The entity type's own hint applies; 240 s when it has none. |
| ${c('x-cms-auth')} header | The request is internal: it neither reads nor writes this cache.${cite('idx-plugins')} |

The cache key adds ${c('experience=')}, ${c('dma=')} and ${c('contentbrand')} fragments depending on the query text.${cite('key-experience')}${cite('key-dma')}${cite('key-semantic')} A Redis error becomes a cache miss, and ${c('DISABLE_CACHE')} turns the layer off.${cite('failopen')}${cite('redis-client')}

**Layer 2: per-entity cache.** Loaders store single documents under tenant hash-tag keys and read them back in batches. An expired value reads as a miss.${cite('redis-decode')} The TTLs found in source are:

| Cached item | TTL | Setting |
| --- | --- | --- |
| Article by UUID | 300 s | ${c('APP_CONFIG_CACHE_TTL_ARTICLE')}${cite('loader-article')} |
| TagV2 by UUID | 300 s | ${c('APP_CONFIG_CACHE_TTL_MAP_TAGV_2_MAX_AGE')}${cite('loader-tag')} |
| VideoV2 by event id | 300 s | ${c('APP_CONFIG_CACHE_TTL_VIDEO_V2')}${cite('loader-video')} |
| VideoV2 state | 10 s | ${c('APP_CONFIG_CACHE_TTL_VIDEO_VIDEOSTATE_V2')}${cite('loader-videostate')} |
| Channel by tag UUID | 600 s | ${c('CHANNEL_SECTIONS_TTL')}${cite('loader-channel')} |
| Video tag data (ModuleMetaData.author) | 300 s | ${c('APP_CONFIG_CACHE_TTL_MAP_MODULE_META_DATA_AUTHOR_MAX_AGE')}${cite('loader-author')} |
| ContentBrand | 86400 s | ${c('APP_CONFIG_CACHE_TTL_MAP_CONTENT_BRAND_MAX_AGE')}${cite('brand-ttl')} |
| Brand for ModuleMetaData.brand | 300 s | Fixed constant${cite('brand-ttl')} |
| In Your Area TagGroup by DMA | 86400 s | ${c('TAGS_IN_YOUR_AREA_MAX_AGE')}${cite('inyourarea-ttl')} |
| Category logo | 240 s | ${c('FOLLOWING_CATEGORY_LOGO_TTL')}${cite('loader-logo')} |
| Affiliates API response (watchInfo) | 7200 s | ${c('APP_CONFIG_CACHE_TTL_MAP_AFFILIATES_API_RESPONSE_MAX_AGE')}${cite('affiliates')} |

**Early removal is opt-in.** Without either path an entry ends only by TTL.

| Path | Needs | Clears |
| --- | --- | --- |
| Mongo change stream on ContentBrand | ${c('ENABLE_CACHE_INVALIDATION')} | Brand entity keys and response keys ending in ${c('contentbrand')}.${cite('change-stream')}${cite('inv-brand-apollo')}${cite('inv-brand-redis')} |
| ${c('POST /cache-invalidations')} | ${c('ENABLE_CACHE_INVALIDATION_API')} | ${c('VIDEO_V2')} keys; ${c('ARTICLE')} keys too when ${c('ARTICLE_CACHE_KEYS_ENABLED')} is true.${cite('inv-service')}${cite('inv-video')}${cite('inv-article')} |
`);

// declared hints
const hintRows = [];
const T_SET = {
  Article: ['article-type-hint', 'CACHE_TTL_MAP.ARTICLE_MAX_AGE'], Channel: ['channel-type-hint', 'CACHE_TTL_MAP.CHANNEL_MAX_AGE'], ChannelSectionSupport: ['sections-type-hint', 'literal 0'],
  ConfigJson: ['config-hint', 'CACHE_TTL_MAP.LEGACY_DEFAULT_TTL'], ContentBrand: ['brand-hint', 'contentBrandTTL'], Menu: ['menu-hint', 'CACHE_TTL_MAP.LEGACY_DEFAULT_TTL'], Page: ['page-hint', 'CACHE_TTL_MAP.LEGACY_DEFAULT_TTL'],
  Playlist: ['playlist-hint', 'CACHE_TTL_MAP.LEGACY_DEFAULT_TTL'], TaxonomyTerm: ['taxonomy-hint', 'CACHE_TTL_MAP.LEGACY_DEFAULT_TTL'], Video: ['video-type-hint', 'CACHE_TTL_MAP.LEGACY_DEFAULT_TTL'], VideoV2: ['videov2-hints', 'CACHE_TTL_MAP.VIDEOV2_MAX_AGE'],
  WatchInfo: ['watchinfo-hint', 'APP_CONFIG_CACHE_TTL_MAP_WATCH_INFO_MAX_AGE (config: 28800)'],
};
for (const [tn, [src, setting]] of Object.entries(T_SET)) {
  const h = T(tn).directives.find(d => d.name === 'cacheControl');
  hintRows.push(`| Type ${c(tn)} | ${secs(Number(h.args.maxAge))} | ${c(setting)}${cite(src)} |`);
}
hintRows.push(`| Field ${c('LiveBlog.isLive')} | 5 s | ${c('CACHE_TTL_MAP.LIVE_BLOG_IS_LIVE_MAX_AGE')}${cite('article-islive-hint')} |`);
hintRows.push(`| Field ${c('VideoV2.videoState')} | 10 s | ${c('CACHE_TTL_MAP.VIDEOV2_VIDEO_STATE')}${cite('videov2-hints')} |`);
hintRows.push(`| Field ${c('Offering.editId')} | 10 s | ${c('CACHE_TTL_MAP.VIDEOV2_OFFERING_EDIT_ID')}${cite('videov2-hints')} |`);
hintRows.push(`| Field ${c('ModuleMetaData.author')} | 300 s | ${c('APP_CONFIG_CACHE_TTL_MAP_MODULE_META_DATA_AUTHOR_MAX_AGE')}${cite('module-author')} |`);
const RF = {
  liveBlog: ['CACHE_TTL_MAP.LIVE_BLOG_MAX_AGE', 'liveblog-hint'], tags: ['TAGS_QUERY_MAX_AGE (default 300)', 'tags-hint'], liveActivityRelatedTags: ['TAGS_QUERY_MAX_AGE (default 300)', 'live-related-hint'],
  getChannelByTagUUID: ['MAX_CHANNEL_DATA_CACHE_TTL (default 30)', 'channel-root-hint-a'], getChannelBySlug: ['MAX_CHANNEL_DATA_CACHE_TTL (default 30)', 'channel-root-hint-b'], getChannelComponentBySemanticId: ['CHANNEL_COMPONENT_CACHE_TTL (default 300)', 'comp-ttl'],
  searchTagByMatchTermInternal: ['CACHE_TTL_MAP.TAG_SEARCH_MAX_AGE', 'search-tag-hint'], searchGamecastsByLeagueAndDateInternal: ['CACHE_TTL_MAP.GAMECAST_SEARCH_MAX_AGE', 'search-game-hint'], searchContentLibrary: ['CACHE_TTL_MAP.CONTENT_SEARCH_MAX_AGE', 'search-content-hint'],
  validateChannelSectionsInternal: ['literal 0', 'sections-hint'], findContentBrandBySourceUrl: ['contentBrandTTL', 'brand-ttl'],
};
for (const [qn, [setting, src]] of Object.entries(RF)) {
  const h = qByName[qn].directives.find(d => d.name === 'cacheControl');
  hintRows.push(`| Root field ${c(qn)} | ${secs(Number(h.args.maxAge))} | ${c(setting)}${cite(src)} |`);
}
out.push(`## Declared cache hints {#cache-hints span=12}

Every explicit ${c('@cacheControl')} max age in the generated schema. Types marked ${c('inheritMaxAge')} are not listed: they never lower a response. The plugin default for everything else is 240 s.${cite('ttl-map')}

| Declared on | Max age | Setting |
| --- | --- | --- |
${hintRows.join('\n')}
`);

// queries index
const idxParts = GROUPS.map(([g, ns]) => {
  const rows = ns.map(n => {
    const q = qByName[n];
    const req = q.args.filter(a => a.required && a.name !== 'tenant').map(a => c(a.name)).join(', ') || 'only tenant';
    const a = A.queries[n];
    const dep = q.directives.some(d => d.name === 'deprecated') ? ' (deprecated)' : '';
    return `| ${link(n, qid(n))}${dep} | ${c(q.type)} | ${req} | ${secs(a.baseMin)} |`;
  });
  return `**${g}** (${ns.length})\n\n| Query | Returns | Required inputs besides tenant | Cache time, root field only |\n| --- | --- | --- | --- |\n${rows.join('\n')}\n`;
});
out.push(`## Queries {#queries-index span=12}

45 root queries, grouped by the type they return. Select a name to open its page. The deprecated ${c('getHelloWorld')} is the 46th ${c('Query')} field and is listed last.${cite('query-roots')}

${idxParts.join('\n')}
**Other** (1)

| Query | Returns | Required inputs besides tenant | Cache time, root field only |
| --- | --- | --- | --- |
| ${link('getHelloWorld', qid('getHelloWorld'))} (deprecated) | ${c('String')} | none | 240 s |
`);

for (const [, ns] of GROUPS) for (const n of ns) out.push(queryPanel(qByName[n]));
SUMMARY.getHelloWorld = 'Returns the string "Hello World!". Deprecated: "No longer needed". It takes no arguments, so it has no tenant or publishedOnly input.';
groupOf.getHelloWorld = 'Other';
out.push(queryPanel(qByName.getHelloWorld));

// mutations
out.push(`## Mutations {#mutations-index span=12}

cms-api has **no real mutations**. The only write field is the mock-only ${link('createMockManualTweets', 'm-create-mock-manual-tweets')}. It is added to the schema only when ${c('supportsSchemaMocks')} is ${c('true')}; the checked-in config sets ${c('false')}, and the generated SDL has no Mutation type.${cite('mock-mutation')}${cite('mocks-off')}

| Mutation | Returns | Required inputs | Present in checked-in config |
| --- | --- | --- | --- |
| ${link('createMockManualTweets', 'm-create-mock-manual-tweets')} | ${c('[Tweet!]!')} | ${c('tenant')} | No |
`);
out.push(mutationPanel());

// entities
out.push(`## Entities {#entities-index span=12}

22 types declare a federation ${c('@key')}. Select a name to open its page. Article, TagV2, VideoV2 and ContentBrand have an explicit ${c('__resolveReference')}; the rest rely on the key representation the gateway sends, or on field resolvers on an extended type.${cite('ref-article')}

| Entity | Keys | Origin |
| --- | --- | --- |
${entityNames
  .map(n => {
    const t = T(n);
    const keys = t.directives.filter(d => d.name === 'key').map(d => c(d.args.fields.replace(/"/g, ''))).join(', ');
    return `| ${link(n, eid(n))} | ${keys} | ${originOf(n)} |`;
  })
  .join('\n')}
`);
out.push(`## How _entities resolution works {#entities-resolution span=12}

The gateway calls ${c('_entities')} with representations (a ${c('__typename')} plus key fields) to fetch entity fields from this subgraph.

| Step | What happens |
| --- | --- |
| 1 | The call arrives as an ordinary request on ${c('/graphql')} and passes the same plugins as any query.${cite('idx-graphql')} |
| 2 | For Article, TagV2, VideoV2 and ContentBrand, ${c('__resolveReference')} decodes the base64 ${c('hash')} key into tenant and id with ${c('hashToPlain')}.${cite('ref-article')}${cite('ref-tag')}${cite('ref-video')}${cite('ref-brand')} |
| 3 | A document that is not found resolves to null, or throws when ${c('ENABLE_REFERENCE_NOT_FOUND_ERRORS')} is ${c('true')}. Errors make the whole response uncacheable.${cite('ref-flag')} |
| 4 | Other entity types have no ${c('__resolveReference')} in this repo. The representation itself becomes the parent object for their field resolvers. That was observed in a test run, not read from repo code. |
| 5 | Cache time: the entity type's hint, or 240 s with none, then the lowest hint among the selected fields. |

Which other subgraphs send ${c('_entities')} calls for each type is not documented here.
`);
for (const n of entityNames) out.push(entityPanel(n));

// gaps
out.push(`## What is not documented or not verified {#gaps span=12}

- Descriptions: the generated schema lacks one for ${STAT.fields - STAT.fieldsDoc} of ${STAT.fields} type fields, ${STAT.args - STAT.argsDoc} of ${STAT.args} query arguments and ${STAT.inFields - STAT.inFieldsDoc} of ${STAT.inFields} input fields. Those cells say ${ND}.
- Nested object types are named but not expanded on query pages.
- Environment overrides: deployed TTL values are not documented. Numbers here are code and checked-in config defaults.${cite('ttl-config')}
- Whether each root resolver reads the per-entity loader caches is not verified.
- Which subgraphs send ${c('_entities')} for each type is not documented.
- The cache-time model was verified with stub resolvers, not against a running deployment.
- The Mutation type is absent in checked-in config; its schema text comes from source, not from generated SDL.
`);

let doc = out.join('\n');
doc = doc.replace('@@SOURCES@@', '@@SRC@@');
// sources must reflect every cite() made, so compute after assembly
doc = doc.replace('@@SRC@@', sourceLines());
writeFileSync(here('../candidate.archify.md'), doc);
console.log('panels', (doc.match(/^## /gm) || []).length, 'bytes', doc.length, 'sources', used.size);
