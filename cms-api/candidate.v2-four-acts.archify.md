# cms-api in four acts: a guided walkthrough for new developers and TPMs {#cms-api-overview}

cms-api is a **read-only federated GraphQL subgraph**: it answers the gateway from MongoDB for tenant `br`, and Redis sits in front so most requests skip the database.

- Act 1: The contract is 45 root queries, no real mutations and one tenant.[](source:query-roots)
- Act 2: A request flows from the gateway through Express, Apollo plugins, resolvers and batched loaders, and reaches Mongo only on a miss.[](source:loader-factory)
- Act 3: Two Redis layers cache whole responses and single entities. A Redis error becomes a miss, and entries expire by TTL.[](source:failopen)
- Act 4: Guardrails keep drafts hidden, let internal calls bypass the shared cache, and expose two small ops routes.[](source:pub-state)

@answer scope="cms-api at commit d4d56ee, tenant br, read path only. Describes what the code does, not production metrics."
@meta locale=en
@source query-roots title="Root queries and the publishedOnly argument" path=v1/src/types/Query.ts lines=31:90
@source mock-mutation title="Mock-only Mutation field" path=v1/src/types/Query.ts lines=101:106
@source mocks-off title="Schema mocks off in checked-in config" path=v1/.app-config.yaml lines=3:3
@source pub-state title="byPublishedState query helper" path=v1/src/lib/mongooseUtils.ts lines=117:127
@source allow-unpub title="allowUnpublishedEntities in checked-in config" path=v1/.app-config.yaml lines=13:13
@source tenants title="Enabled tenants in app config" path=v1/.app-config.yaml lines=56:57
@source subgraph-build title="Subgraph schema built with federation" path=v1/src/index.ts lines=103:111
@source schema-compose title="Schema composition" path=v1/src/schema.ts lines=16:66
@source idx-routes title="Express routes" path=v1/src/index.ts lines=65:91
@source idx-plugins title="Apollo plugins and response cache keys" path=v1/src/index.ts lines=113:149
@source idx-graphql title="/graphql middleware and request context" path=v1/src/index.ts lines=180:203
@source idx-errors title="Express error handlers" path=v1/src/index.ts lines=205:221
@source error-format title="GraphQL error formatter" path=v1/src/lib/errorHandler.ts lines=11:37
@source ref-article title="Article reference resolver" path=v1/src/resolvers/referenceResolvers.ts lines=80:93
@source ref-video title="VideoV2 reference resolver" path=v1/src/resolvers/referenceResolvers.ts lines=248:263
@source ref-tag title="TagV2 reference resolver" path=v1/src/resolvers/referenceResolvers.ts lines=161:175
@source ref-brand title="ContentBrand reference resolver" path=v1/src/resolvers/referenceResolvers.ts lines=349:362
@source module-meta title="ModuleMetaData type" path=v1/src/types/ModuleMetadata.ts lines=16:24
@source module-author title="ModuleMetaData.author loader call" path=v1/src/types/ModuleMetadata.ts lines=133:153
@source search-atlas title="Atlas Search aggregation in the content search resolver" path=v1/src/resolvers/query/search.ts lines=88:117
@source loader-factory title="Per-request loader factory" path=v1/src/dataloaders/index.ts lines=15:39
@source batch-videos title="Video batch function: MGET, query, write back" path=v1/src/dataloaders/batchFunctions.ts lines=382:436
@source redis-client title="Redis client selection" path=v1/src/lib/cache/redisManager.ts lines=102:125
@source redis-decode title="Expired cache values read as a miss" path=v1/src/lib/cache/redisManager.ts lines=250:270
@source redis-mset title="Pipelined cache write" path=v1/src/lib/cache/redisManager.ts lines=281:312
@source tenant-key title="Tenant cache key with hash tag" path=v1/src/lib/constants.ts lines=423:424
@source failopen title="Redis errors become cache misses" path=v1/src/lib/cache/cacheFailOpen.ts lines=37:62
@source resp-key title="Response cache key generator" path=v1/src/lib/cache/responseCacheKey.ts lines=162:179
@source key-experience title="Experience key data" path=v1/src/lib/cache/cacheUtils.ts lines=18:43
@source key-dma title="DMA key data" path=v1/src/lib/cache/cacheUtils.ts lines=58:66
@source key-semantic title="Semantic marker key data" path=v1/src/lib/cache/cacheUtils.ts lines=106:123
@source semantic-state title="Markers stored on the shared cache wrapper" path=v1/src/lib/cache/semanticCache.ts lines=53:58
@source ttl-map title="Named TTL constants" path=v1/src/lib/constants.ts lines=387:402
@source inv-service title="Manual invalidation handlers and flag" path=v1/src/lib/cache/invalidation/cacheInvalidationService.ts lines=124:135
@source inv-video title="VideoV2 keys cleared" path=v1/src/lib/cache/invalidation/cacheInvalidationService.ts lines=47:67
@source inv-article title="Article keys cleared" path=v1/src/lib/cache/invalidation/cacheInvalidationService.ts lines=104:118
@source change-stream title="Change stream watch" path=v1/src/lib/cache/invalidation/baseCacheInvalidator.ts lines=100:103
@source inv-brand-apollo title="Brand response-cache invalidation" path=v1/src/lib/cache/invalidation/contentBrandCacheInvalidator.ts lines=117:123
@source inv-brand-redis title="Brand entity keys cleared" path=v1/src/lib/cache/invalidation/contentBrandCacheInvalidator.ts lines=138:152
@source apollo-clear title="Cluster-aware response-cache clearing" path=v1/src/lib/cache/apolloCacheUtils.ts lines=149:173
@source mongo-conn title="Mongo pool, timeouts, read preference" path=v1/src/datasources/mongoDb.ts lines=27:55
@source mongo-tenants title="One Mongo connection per enabled tenant" path=v1/src/datasources/mongoDb.ts lines=181:191
@source mongo-maxtime title="Default Mongo query time limit" path=v1/src/datasources/mongoDb.ts lines=160:162
@source affiliates title="Affiliates request, cache and timeout" path=v1/src/datasources/affiliatesApi.ts lines=71:81
@source validity title="Content validity types and batch cap" path=v1/src/lib/contentValidity/contentValidityService.ts lines=4:9
@source validity-input title="Content validity input checks" path=v1/src/lib/contentValidity/validation/contentValidityRequest.ts lines=16:32
@source tag-service title="Tag lookup result shape" path=v1/src/lib/tagLookup/tagLookupService.ts lines=3:8
@source tag-input title="Tag lookup input checks and defaults" path=v1/src/lib/tagLookup/validation/tagLookupRequest.ts lines=23:61

## How should I read this page? {#reading-guide span=12}

Pick your path. Every act has a **TPM view** (scope, fallbacks, bypasses, guardrails) and a **Developer deep-dive** (loader, plugin and pipeline mechanics). The page has no toggle, so the label in each heading is the filter.

| Reader | Read in this order |
| --- | --- |
| TPM | [Act 1 TPM view](block:act1-tpm), [Act 2 TPM view](block:act2-tpm), [Act 3 TPM view](block:act3-tpm), [Act 4 TPM view](block:act4-tpm) |
| New developer | The TPM views first for context, then [Act 1](block:act1-dev), [Act 2](block:act2-dev), [batching](block:act2-batch), [Act 3](block:act3-dev), [early removal](block:act3-inval), [Act 4](block:act4-dev) |

@facts id=stage-map
| Act 1 of 4 | System contract and scope |
| Act 2 of 4 | End-to-end request flow |
| Act 3 of 4 | Two-tier caching and freshness |
| Act 4 of 4 | Operational guardrails and debugging hooks |

## Act 1 of 4 · TPM view: What is the contract of cms-api? {#act1-tpm span=12}

@callout level=note title="Takeaway · Act 1 of 4"
cms-api only reads: it serves 45 root queries from MongoDB for tenant `br` and writes no content.[](source:query-roots)

@facts id=contract
| Role | A federated GraphQL subgraph named `cms-api`, built with federation v2.[](source:subgraph-build) |
| Data | MongoDB, with one connection per enabled tenant.[](source:mongo-tenants) |
| Reads | 45 root queries.[](source:query-roots) |
| Writes | None. The only mutation field, `createMockManualTweets`, exists only when `supportsSchemaMocks` is true. The checked-in config sets it to false.[](source:mock-mutation) |
| Tenant | `br` only.[](source:tenants) |
| Entity resolution | `_entities` fills in Article, TagV2, VideoV2 and ContentBrand items from keys that other subgraphs send.[](source:ref-article) |
| Module metadata | `ModuleMetaData.author` and `.brand` extend content modules that another subgraph owns.[](source:module-meta) |
| Search | `searchContentLibrary` runs Atlas Search aggregations in Mongo.[](source:search-atlas) |
| Where to watch | `watchInfo` calls the Affiliates API.[](source:affiliates) |

@architecture id=product-context title="cms-api in the product, in plain English"
role external | Who asks
role backend | What cms-api answers
role database | Where answers come from
| clients | Graph clients | external |
| gateway | Federated gateway | external |
| content | Content questions | backend | source:query-roots
| lookups | Lookups by id | backend | source:ref-article
| search | Search | backend |
| cache | Redis answers fast | database | source:redis-client
| db | CMS database in Mongo | database | source:mongo-conn
| where | Where-to-watch data | external | source:affiliates
| clients > gateway | ask for content |
| gateway > content | queries | emphasis
| gateway > lookups | fill in items by id |
| gateway > search | search |
| content > cache | check first |
| lookups > cache | check first |
| content > db | read on miss |
| lookups > db | read on miss |
| search > db | Atlas Search |
| content > where | watch info | dashed

| Business capability | What it gives the apps | Example entry points |
| --- | --- | --- |
| Articles and live blogs | Story pages and live feeds | `getArticleBySlug`, `liveBlog` |
| Video | Clips, event video, playlists | `getVideoV2ById`, `getPlaylistById` |
| Tags and teams | Browse and follow teams, leagues, creators | `getTagByUUID`, `getTagGroupByUUID` |
| Channels and components | Channel pages built from components | `getChannelBySlug` |
| Pages, menus, config | Navigation and page definitions | `getPageByUri`, `getAllMenus` |
| Module metadata | Author and brand on modules owned by another subgraph | `ModuleMetaData.author`, `.brand` |
| Search | Content, tags and gamecasts | `searchContentLibrary` |
| Where to watch | Which providers carry a league | `watchInfo` on tags |

## Act 1 of 4 · Developer deep-dive: How is the contract built? {#act1-dev span=12}

@callout level=note title="Takeaway · Act 1 of 4"
Types come from shared Mongoose schemas, then federation turns them into a subgraph that other subgraphs reference by key.[](source:schema-compose)

The schema is composed with graphql-compose and handed to `buildSubgraphSchema`.[](source:subgraph-build) Each root query gets a required `tenant` and a `publishedOnly` argument that defaults to true.[](source:query-roots)

Another subgraph owns the module. cms-api adds two fields to it, keyed by `hash`. `author` takes the field over from `content-modules-api`.

@code id=module-meta-code source=module-meta language=ts

| Entity | Reference resolver | Key it reads |
| --- | --- | --- |
| Article | `Article.__resolveReference`[](source:ref-article) | `hash`, decoded to a tenant and a uuid |
| TagV2 | `TagV2.__resolveReference`[](source:ref-tag) | `hash`, decoded to a tenant and a uuid or slug |
| VideoV2 | `VideoV2.__resolveReference`[](source:ref-video) | `hash`, decoded to a tenant and an event id |
| ContentBrand | `ContentBrand.__resolveReference`[](source:ref-brand) | `hash`, decoded to brand lookup values |

@callout level=note title="From → To"
From Act 1, what cms-api promises, to Act 2, how one request keeps that promise.

## Act 2 of 4 · TPM view: What happens to one request, and what if a step fails? {#act2-tpm span=12}

@callout level=note title="Takeaway · Act 2 of 4"
Every request takes the same seven stages, and each stage has a safe fallback.

@list id=seven-stages ordered=true
| The gateway posts the query to `/graphql`.
| Express builds a fresh context for this request, including new DataLoaders.
| Apollo plugins check whether the call is internal, then look for a stored whole response. A hit returns at once.
| On a miss, resolvers run for each field the query asked for.
| DataLoaders group the item lookups and read Redis once per batch.
| Only missing items go to MongoDB. Where-to-watch fields call the Affiliates API, and search queries use Atlas Search.
| Results return in order, fields are filled in, and the response goes back to the gateway.

| If this happens | The service does this |
| --- | --- |
| Redis is down or slow | Logs and counts the error, treats it as a cache miss and answers from Mongo.[](source:failopen) |
| `DISABLE_CACHE` is true | Opens no Redis connection. Every read comes from the database.[](source:redis-client) |
| An item is not found | Returns null, or an error when `ENABLE_REFERENCE_NOT_FOUND_ERRORS` is true.[](source:ref-article) |
| Mongo is slow | Each query is limited to 10 s by default.[](source:mongo-maxtime) |
| Affiliates API is slow | The call aborts after 10 s.[](source:affiliates) |
| The call is internal | It skips the shared response cache.[](source:idx-plugins) |

## Act 2 of 4 · Developer deep-dive: Walk the request, step by step {#act2-dev span=12}

@callout level=note title="Takeaway · Act 2 of 4"
Step through all nine stages in order: the request enters at the gateway, descends to Mongo only on a miss, and returns through the same layers.

@sequence id=request-flow title="One /graphql request, from gateway to response"
| actor gateway | Federated gateway | external |
| actor express | Express server | backend |
| actor plugins | Apollo plugins | backend |
| actor resolvers | Resolvers | backend |
| actor loaders | DataLoaders | backend |
| actor redis | Redis or Valkey | database |
| actor mongo | MongoDB | database |
| actor affiliates | Affiliates API | external |
| phase | Arrive and build context |
| gateway | express | POST /graphql | emphasis
| express | plugins | context ready: loaders, DMA, internal flag |
| phase | Whole-response cache |
| plugins | redis | response cache lookup, skipped when internal |
| redis | plugins | miss | return
| phase | Resolve and batch |
| plugins | resolvers | run the operation |
| resolvers | loaders | load(id) for every item |
| loaders | redis | one MGET per batch |
| redis | loaders | hits, and nil for misses | return
| loaders | mongo | one query for the missing ids |
| mongo | loaders | documents | return
| resolvers | affiliates | watchInfo, when asked | dashed
| affiliates | resolvers | providers | return
| resolvers | mongo | search queries: Atlas Search aggregation | dashed
| mongo | resolvers | matches | return
| phase | Hydrate and respond |
| loaders | resolvers | results in the same order as the ids | return
| resolvers | plugins | fields filled in | return
| plugins | redis | store the response, skipped when internal | dashed
| plugins | express | GraphQL response | return
| express | gateway | JSON response | return

@steps id=request-steps
| q1 | 1. Gateway POST /graphql | The federated gateway posts a normal query or an `_entities` call to `/graphql`.[](source:idx-graphql) | request-flow | gateway |
| q2 | 2. Express context and DataLoaders | Express parses JSON, attaches the log context, then builds a fresh context with new DataLoaders, the Affiliates source, the DMA code and the `internalRequest` flag from `x-cms-auth`.[](source:idx-graphql) | request-flow | express |
| q3 | 3. Apollo plugins check the whole-response cache | The response-cache plugin builds the key and reads Redis unless the call is internal. A hit returns the stored response and skips every resolver.[](source:idx-plugins) | request-flow | plugins |
| q4 | 4. Resolver dispatch | On a miss, root queries and `_entities` lookups run. Each root query takes `tenant` and `publishedOnly`.[](source:query-roots) | request-flow | resolvers |
| q5 | 5. DataLoader batching | Ids asked for in the same tick collapse into one batch call. The loader must return results in the same order as the ids.[](source:loader-factory) | request-flow | loaders |
| q6 | 6. One Redis or Valkey MGET | One MGET answers every cached id in the batch. A Redis error counts as a miss.[](source:failopen) | request-flow | redis |
| q7 | 7. One Mongo query for the misses | Only missing ids are queried, once per batch, with a 10 s default time limit.[](source:mongo-maxtime) Search resolvers run an Atlas Search aggregation here instead.[](source:search-atlas) | request-flow | mongo |
| q8 | 8. Affiliates API for watchInfo | Used only when a query asks for `watchInfo`. The call aborts after 10 s.[](source:affiliates) | request-flow | affiliates |
| q9 | 9. Response hydration | Loader results return in key order and resolvers fill the fields. Unless the call is internal, the plugin stores the response. Express sends it to the gateway.[](source:idx-plugins) | request-flow | gateway |

@callout id=error-path level=note title="Where errors go"
The GraphQL error formatter maps an error to a status code: 400 for an invalid ObjectId, the upstream HTTP status when one exists, otherwise 500.[](source:error-format)
Errors outside GraphQL reach the Express handler: 401 for a bad token, and a metric when a payload is too large.[](source:idx-errors)

## Act 2 of 4 · Developer deep-dive: How does an _entities call become one batch? {#act2-batch span=12}

@callout level=note title="Takeaway · Act 2 of 4"
DataLoader turns many per-item lookups from one `_entities` call into one Redis read and one Mongo query.[](source:ref-article)

When another subgraph holds only an id or a `hash`, the gateway sends an `_entities` call with many representations. Each one reaches a `__resolveReference` function. Without batching, 120 items would mean 120 queries.

@sequence id=entity-hydration-flow title="One _entities call becomes one batch"
| actor gateway | Federated gateway | external |
| actor api | Express and Apollo | backend |
| actor refs | Entity resolvers | backend |
| actor loader | DataLoader | backend |
| actor redis | Redis | database |
| actor mongo | MongoDB | database |
| phase | Many ids in one call |
| gateway | api | _entities with many representations | emphasis
| api | refs | one __resolveReference each |
| refs | loader | load(id) for every item, same tick |
| phase | One batch |
| loader | redis | one MGET for all ids |
| redis | loader | hits, and nil for misses | return
| loader | mongo | one query for the misses |
| mongo | loader | documents | return
| loader | redis | write misses back, not awaited | dashed
| phase | Answer |
| loader | refs | results in the same order as the ids | return
| refs | api | entities | return
| api | gateway | JSON response | return

@steps id=hydration-steps
| h-gateway | Federated gateway | Sends one `_entities` call with every representation it needs filled in. | entity-hydration-flow | gateway |
| h-refs | Entity resolvers | Decodes each key to a tenant and an id, then asks a loader. Missing items give null, or an error when `ENABLE_REFERENCE_NOT_FOUND_ERRORS` is true.[](source:ref-video) | entity-hydration-flow | refs |
| h-loader | DataLoader | Waits one tick, then calls the batch function once with all ids. It must return results in the same order as the ids.[](source:loader-factory) | entity-hydration-flow | loader |
| h-redis | Redis | One MGET answers every cached id. The tenant sits in braces in the key, so all keys share a cluster slot.[](source:tenant-key) | entity-hydration-flow | redis |
| h-mongo | MongoDB | Only the misses are queried. Results are written back without waiting.[](source:batch-videos) | entity-hydration-flow | mongo |

@callout id=loader-args level=warning title="Batching breaks if loader arguments differ per item"
A loader is created per distinct argument set. If a per-item value such as `videoContentId` is part of the arguments, every item gets its own loader and nothing batches. `ModuleMetaData.author` now passes only the tenant and `publishedOnly`.[](source:module-author)

@code id=loader-factory-code source=loader-factory language=ts

@image id=slot-entity-hydration path=assets/animations/entity-hydration.poster.png alt="Placeholder poster for the entity hydration animation" caption="Animation slot 1 of 3: placeholder until the video is produced."

@facts id=slot-entity-hydration-facts
| Video file | `./assets/animations/entity-hydration.mp4` |
| Status | Not produced yet. This panel shows the poster only. |
| Target | 45 s, 1080p, silent, 60 fps |
| Live stand-in | Step through the sequence diagram above. |

@list id=storyboard-entity-hydration ordered=true
| Scene 1, 0 to 6 s: Gateway sends one call carrying 120 small tokens, each labelled with an id.
| Scene 2, 6 to 14 s: Each token reaches its own resolver box. A DataLoader funnel appears underneath.
| Scene 3, 14 to 24 s: All tokens drop into the funnel in the same tick and leave as one box of ids.
| Scene 4, 24 to 34 s: The box makes one trip to Redis. Hits turn green, misses stay grey.
| Scene 5, 34 to 40 s: Only the grey ids go to Mongo, in one query. Documents come back and fill Redis in the background.
| Scene 6, 40 to 45 s: Results leave the funnel in the original order and join the response.

@callout level=note title="From → To"
From Act 2, how one request is answered, to Act 3, how the two Redis layers keep those answers fast and fresh.

## Act 3 of 4 · TPM view: How fresh is the data, and what if the cache fails? {#act3-tpm span=12}

@callout level=note title="Takeaway · Act 3 of 4"
Two Redis layers keep answers fast, entries expire by TTL, and a Redis failure becomes a plain cache miss.[](source:failopen)

| Layer | What it holds | Who manages it |
| --- | --- | --- |
| 1: whole response | One full GraphQL response, keyed by the operation, audience and DMA | The Apollo response-cache plugin.[](source:idx-plugins) |
| 2: single entity | One Article, Video, Tag or similar item, keyed by tenant and id | The DataLoader batch functions.[](source:batch-videos) |

Both layers live in Redis or Valkey. They work together: layer 1 can skip every resolver, and layer 2 spares Mongo when layer 1 misses.

@list id=freshness-rules
| Entity entries are written with a TTL, and Redis drops them when it ends.[](source:redis-mset)
| A stored value that is past its own expiry time reads as a miss.[](source:redis-decode)
| Whole responses use a default max age of 240 s unless a field sets its own, as `ModuleMetaData.author` does.[](source:idx-plugins)[](source:module-author)

| Named TTL | Seconds |
| --- | --- |
| `VIDEOV2_VIDEO_STATE` | 10 |
| `CHANNEL_MAX_AGE` | 30 |
| `ARTICLE_MAX_AGE` | 120 |
| `DEFAULT_MAX_AGE` | 240 |
| `CHANNEL_SECTIONS_TTL` | 600 |
| `CONTENT_BRAND_MAX_AGE` | 86400 |

@callout id=ttl-note level=note title="How to read the TTL table"
These are the named constants in `CACHE_TTL_MAP`. This page does not trace which field uses which constant, so read them as the freshness budget, not a per-field guarantee.[](source:ttl-map)

| Early-removal path (opt-in) | Covers |
| --- | --- |
| Mongo change stream, `ENABLE_CACHE_INVALIDATION` | ContentBrand changes.[](source:change-stream) |
| `POST /cache-invalidations`, `ENABLE_CACHE_INVALIDATION_API` | `VIDEO_V2`, and `ARTICLE` when `ARTICLE_CACHE_KEYS_ENABLED` is also true.[](source:inv-service) |
| Neither flag | Nothing. Entries expire by TTL only. |

## Act 3 of 4 · Developer deep-dive: How do the two layers decide hit or miss? {#act3-dev span=12}

@callout level=note title="Takeaway · Act 3 of 4"
The cache key decides who shares an entry, and the entity layer only runs after the response layer misses.[](source:resp-key)

@workflow id=cache-read-flow title="Cache decisions for one request"
| req | Request arrives | external |
| key | Build cache key | backend |
| rc | Response cache hit? | backend |
| exec | Run resolvers | backend |
| mget | Read entity cache | database |
| mongo | Query Mongo for misses | database |
| done | Return the answer | backend |
| fill | Refill Redis | backend |
| req > key | |
| key > rc | |
| rc > done | hit | emphasis
| rc > exec | miss |
| exec > mget | one MGET per batch |
| mget > mongo | missing ids only |
| mget > done | all ids found |
| mongo > done | |
| mongo > fill | not awaited | dashed

@steps id=cache-steps
| c-req | Request arrives | The `x-cms-auth` header marks a call as internal. Internal calls neither read nor write the shared response cache, so they skip layer 1 entirely.[](source:idx-plugins) | cache-read-flow | req |
| c-key | Build cache key | A sha256 of the operation, plus extra parts that keep different audiences apart. | cache-read-flow | key |
| c-rc | Response cache hit? | A hit returns the stored response and skips every resolver. | cache-read-flow | rc |
| c-mget | Read entity cache | Loaders read one MGET per batch. Only missing ids go to Mongo. | cache-read-flow | mget |
| c-fill | Refill Redis | Misses are written with a pipelined SET and a TTL. The response does not wait for it.[](source:redis-mset) | cache-read-flow | fill |

| Key part | Added when |
| --- | --- |
| `experience=` value | The query mentions groupings, components or channel components.[](source:key-experience) |
| `dma=` value | The query mentions `tagData`. A missing DMA becomes `dma=none`.[](source:key-dma) |
| `contentbrand` marker | The query mentions brands or `ModuleMetaData`.[](source:key-semantic) |
| `article-id:` prefix | `ARTICLE_CACHE_KEYS_ENABLED` is true and the query selects one article by `displayId`.[](source:resp-key) |

@image id=slot-cache-read path=assets/animations/cache-read-path.poster.png alt="Placeholder poster for the cache read path animation" caption="Animation slot 2 of 3: placeholder until the video is produced."

@facts id=slot-cache-read-facts
| Video file | `./assets/animations/cache-read-path.mp4` |
| Status | Not produced yet. This panel shows the poster only. |
| Target | 50 s, 1080p, silent, 60 fps |
| Live stand-in | Step through the workflow diagram above. |

@list id=storyboard-cache-read ordered=true
| Scene 1, 0 to 8 s: A request token meets a gate marked with the x-cms-auth header. Internal tokens bypass layer 1.
| Scene 2, 8 to 20 s: Other tokens get a key label built piece by piece: hash, experience, dma, brand marker.
| Scene 3, 20 to 28 s: The key opens a response-cache shelf. A hit returns at once and the resolver lane stays dark.
| Scene 4, 28 to 40 s: A miss lights the resolver lane. Loaders ask the entity shelf with one MGET.
| Scene 5, 40 to 50 s: Misses reach Mongo. A dashed arrow refills both shelves while the response leaves.

## Act 3 of 4 · Developer deep-dive: How do the two early-removal paths work? {#act3-inval span=12}

@callout level=note title="Takeaway · Act 3 of 4"
By default entries only expire; two opt-in paths, each behind a flag, delete keys earlier for different content.

| Path and flag | What it triggers on | What it clears |
| --- | --- | --- |
| Change stream, `ENABLE_CACHE_INVALIDATION` | A change to a ContentBrand document in Mongo.[](source:change-stream) | Brand entity keys, including `modulemetadata-brand:` keys.[](source:inv-brand-redis) Response-cache keys ending in `contentbrand`.[](source:inv-brand-apollo) |
| REST, `ENABLE_CACHE_INVALIDATION_API` | `POST /cache-invalidations` for `VIDEO_V2`.[](source:inv-service) | The video entity key. The video-state key too when state changed or no changed fields were sent.[](source:inv-video) |
| REST plus `ARTICLE_CACHE_KEYS_ENABLED` | The same call for `ARTICLE`. | Every cached response variant of that article, found through a per-article key set.[](source:inv-article) |
| Neither flag | Nothing | Entries expire by TTL. |

@callout id=cluster-note level=note title="Clearing the response cache in a cluster"
Brand invalidation runs in the background. In cluster mode it scans each node and deletes keys one by one, with a cap on keys and time (defaults: 500 keys, 5 s).[](source:apollo-clear)

@image id=slot-invalidation path=assets/animations/cache-invalidation.poster.png alt="Placeholder poster for the cache invalidation animation" caption="Animation slot 3 of 3: placeholder until the video is produced."

@facts id=slot-invalidation-facts
| Video file | `./assets/animations/cache-invalidation.mp4` |
| Status | Not produced yet. This panel shows the poster only. |
| Target | 40 s, 1080p, silent, 60 fps |
| Live stand-in | The Invalidation view in the standalone architecture diagram. |

@list id=storyboard-invalidation ordered=true
| Scene 1, 0 to 8 s: Redis shelves hold three kinds of cards: brand, video and article responses, each with a TTL clock.
| Scene 2, 8 to 18 s: A brand document changes in Mongo. A change-stream pulse reaches the invalidator.
| Scene 3, 18 to 28 s: The invalidator deletes exact brand keys, then sweeps response keys that end in contentbrand.
| Scene 4, 28 to 34 s: A REST call arrives for one video. Its entity card and, if state changed, its state card vanish.
| Scene 5, 34 to 40 s: The next read misses, hits Mongo and refills the shelf with a fresh TTL clock.

@callout level=note title="From → To"
From Act 3, how answers stay fast and fresh, to Act 4, which guardrails and hooks keep the service safe to run and easy to debug.

## Act 4 of 4 · TPM view: What guardrails protect content and users? {#act4-tpm span=12}

@callout level=note title="Takeaway · Act 4 of 4"
Drafts stay hidden by default, internal calls bypass the shared cache, and two small routes support operations.[](source:pub-state)

@facts id=product-rules
| `publishedOnly` | Defaults to true on every root query.[](source:query-roots) |
| `allowUnpublishedEntities` | False in the checked-in config. The database layer then filters to published content whatever the caller asks.[](source:allow-unpub) |
| `x-cms-auth` header | Marks a call as internal. It skips the shared response cache, so internal answers never reach app users.[](source:idx-plugins) |
| Tenant | Only `br` is enabled in the checked-in config.[](source:tenants) |
| Writes | None. The mock-only mutation is off in the checked-in config.[](source:mocks-off) |

| Utility route | What you send | What you get back |
| --- | --- | --- |
| `POST /content-validity` | `tenant` and up to 50 `items`. Each item has a `contentType` (`ARTICLE` or `VIDEO_V2`) and an `id`.[](source:validity-input) | A status per item: `VALID`, `UNPUBLISHED`, `NOT_FOUND` or `UNSUPPORTED_CONTENT_TYPE`.[](source:validity) |
| `GET /tags` | `tenant`, a comma-separated `uuids` list of up to 15, and optional `publishedOnly`.[](source:tag-input) | `FOUND` with the tag's display name, or `NOT_FOUND`, for each uuid.[](source:tag-service) |

@callout level=note title="One default differs"
On `GET /tags`, `publishedOnly` defaults to false. The GraphQL root queries default it to true.[](source:tag-input)

## Act 4 of 4 · Developer deep-dive: Where do I look when something is wrong? {#act4-dev span=12}

@callout level=note title="Takeaway · Act 4 of 4"
Start with the health check, the `serving as a cache miss` log warning and the `x-cms-auth` header, then check the boundaries below.[](source:failopen)

@facts id=debug-hooks
| `/hc` | Health check route.[](source:idx-routes) |
| `/voyager` | Schema explorer pointed at `/graphql`.[](source:idx-routes) |
| `x-cms-auth` | Send it to compare a cached answer with an uncached one, because internal calls skip the response cache.[](source:idx-plugins) |
| Cache log warning | `CACHE: command failed - serving as a cache miss` is logged and counted for each Redis error.[](source:failopen) |
| `ENABLE_REFERENCE_NOT_FOUND_ERRORS` | Set it to true to turn a missing entity into an error instead of null.[](source:ref-article) |

@callout level=note title="Not in this repository"
There is no lock or single-flight on cache misses, so a popular key that expires can send many requests to Mongo at once. Loaders only merge calls inside one request.
There is no write path to route. Read preference is the only routing choice: `DB_READ_PREFERENCE` and region tags set it for the Mongo connection.[](source:mongo-conn)
The gateway and the other subgraphs live in other repositories.

@callout id=open-semantic level=open-question title="Possible race in response cache key markers"
The response cache plugin stores the brand marker on one shared cache wrapper before it builds the key. Two requests in flight at once could overwrite each other's marker. Read from the code only, not reproduced.[](source:semantic-state)

- [ ] Read `v1/src/index.ts` from the routes to the context factory, then open `v1/src/schema.ts`.
- [ ] Run the service with `cd v1 && yarn start:local` and send one `_entities` call with several ids.
- [ ] Watch the log for one batch call, not one per id.
- [ ] Send the same query twice, then once with `x-cms-auth` set, and compare cache behaviour.
- [ ] Set `ENABLE_CACHE_INVALIDATION_API` locally and call `POST /cache-invalidations` for a video.
- [ ] Open the standalone architecture diagram and step through each guided view.

@callout level=note title="From → To"
From Act 4, the guardrails and debugging hooks, to your first hands-on session: work through the checklist above, then keep the terms table below open.

## Reference: which terms will a new reader meet? {#terms span=12}

| Term | Meaning here |
| --- | --- |
| Subgraph | One service in the federated graph. This one is `cms-api`. |
| `_entities` | The federation call that asks a subgraph to fill in items by key. |
| DataLoader | A per-request batcher that merges many `load(id)` calls into one query. |
| Tenant | A CMS customer namespace with its own database. Only `br` is enabled. |
| TagV2 | A tag for a team, league, creator or topic. |
| ContentBrand | A brand or publisher attached to external articles and modules. |
| ModuleMetaData | Extra author and brand fields on content modules owned by another subgraph.[](source:module-meta) |
| DMA | A metro region code that changes which tags a viewer sees. |
