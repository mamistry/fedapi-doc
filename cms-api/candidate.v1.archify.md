# How cms-api turns CMS data into fast federated GraphQL answers {#cms-api-overview}

cms-api is the **read-only content service** of the federated graph: it answers the gateway from MongoDB, and Redis sits in front so most requests never reach the database.

- Content comes from MongoDB per tenant. The code exposes 45 root queries and no real mutations.[](source:query-roots)
- Other subgraphs reach cms-api through `_entities`. Per-request DataLoaders batch those lookups into one Redis read and one Mongo query.[](source:loader-factory)
- Two Redis layers sit in front of Mongo: a whole-response cache and a per-entity cache. A Redis failure becomes a cache miss.[](source:failopen)
- Entries expire by TTL. Two opt-in paths remove them earlier.[](source:inv-service)

@answer scope="cms-api at commit d4d56ee, tenant br, read path only. Describes what the code does, not production metrics."
@meta locale=en
@source query-roots title="Root queries and the publishedOnly argument" path=v1/src/types/Query.ts lines=31:90
@source pub-state title="byPublishedState query helper" path=v1/src/lib/mongooseUtils.ts lines=117:127
@source tenants title="Enabled tenants in app config" path=v1/.app-config.yaml lines=56:57
@source idx-routes title="Express routes" path=v1/src/index.ts lines=65:91
@source idx-plugins title="Apollo plugins and response cache keys" path=v1/src/index.ts lines=113:149
@source idx-graphql title="/graphql middleware and request context" path=v1/src/index.ts lines=180:203
@source idx-errors title="Express error handlers" path=v1/src/index.ts lines=205:221
@source error-format title="GraphQL error formatter" path=v1/src/lib/errorHandler.ts lines=11:37
@source ref-article title="Article reference resolver" path=v1/src/resolvers/referenceResolvers.ts lines=80:93
@source ref-video title="VideoV2 reference resolver" path=v1/src/resolvers/referenceResolvers.ts lines=248:263
@source module-meta title="ModuleMetaData type" path=v1/src/types/ModuleMetadata.ts lines=16:24
@source module-author title="ModuleMetaData.author loader call" path=v1/src/types/ModuleMetadata.ts lines=133:153
@source loader-factory title="Per-request loader factory" path=v1/src/dataloaders/index.ts lines=15:39
@source batch-videos title="Video batch function: MGET, query, write back" path=v1/src/dataloaders/batchFunctions.ts lines=382:436
@source redis-client title="Redis client selection" path=v1/src/lib/cache/redisManager.ts lines=102:125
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
@source mongo-maxtime title="Default Mongo query time limit" path=v1/src/datasources/mongoDb.ts lines=160:162
@source affiliates title="Affiliates request, cache and timeout" path=v1/src/datasources/affiliatesApi.ts lines=71:81
@source mongo-conn title="Mongo pool, timeouts, read preference" path=v1/src/datasources/mongoDb.ts lines=27:55
@source validity title="Content validity types and batch cap" path=v1/src/lib/contentValidity/contentValidityService.ts lines=4:9

## What does cms-api do for the product? {#capabilities}

Content lives in MongoDB. cms-api reads it and shapes it into GraphQL. It never writes content. The only write in the code is a mock-only field.[](source:query-roots)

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

@facts id=product-rules
| Drafts stay hidden | `publishedOnly` defaults to true. With `allowUnpublishedEntities` false, as in the checked-in config, the database layer filters to published content whatever the caller asks.[](source:pub-state) |
| One tenant today | The checked-in config enables only `br`.[](source:tenants) |
| Internal callers | A request with the `x-cms-auth` header skips the shared response cache.[](source:idx-plugins) |
| Ops endpoints | `/content-validity` checks up to 50 Articles or VideoV2 ids. `/tags` looks up tag names.[](source:validity) |

## How does one request travel through the service? {#request-path}

The gateway posts to `/graphql`. The service builds a fresh context, checks the response cache, runs resolvers on a miss, and reads Redis before Mongo.

@architecture id=request-path-map title="Request path inside cms-api"
| gateway | Federated gateway | external |
| express | Express server | backend | source:idx-graphql
| ctx | Request context | backend | source:idx-graphql
| plugins | Apollo pipeline | backend | source:idx-plugins
| resolvers | Queries and entities | backend | source:query-roots
| loaders | DataLoaders | backend | source:loader-factory
| redis | Redis or Valkey | database | source:redis-client
| mongo | MongoDB | database | source:mongo-conn
| affiliates | Affiliates API | external | source:affiliates
| gateway > express | POST /graphql | emphasis
| express > ctx | build context |
| ctx > plugins | internal flag | security
| plugins > redis | response cache |
| plugins > resolvers | on miss |
| resolvers > loaders | load by id |
| resolvers > mongo | finds, search |
| resolvers > affiliates | watchInfo | dashed
| loaders > redis | MGET |
| loaders > mongo | misses only |

@steps id=request-steps
| s-express | Express server | Parses JSON, attaches the Observa log context, then hands the request to Apollo. | request-path-map | express |
| s-ctx | Request context | Creates new loaders, the Affiliates source, the viewer's DMA code and the `internalRequest` flag from `x-cms-auth`. | request-path-map | ctx |
| s-plugins | Apollo pipeline | Builds the cache key, reads the response cache unless the call is internal, and formats errors. | request-path-map | plugins |
| s-resolvers | Queries and entities | Runs root queries and `_entities` lookups. Each root query takes `tenant` and `publishedOnly`. | request-path-map | resolvers |
| s-loaders | DataLoaders | Collects ids asked for in the same tick into one batch. | request-path-map | loaders |
| s-redis | Redis or Valkey | Holds both cache layers. Errors are logged, counted and treated as misses. | request-path-map | redis |
| s-mongo | MongoDB | Answers misses. Every query has a 10 s default time limit.[](source:mongo-maxtime) | request-path-map | mongo |
| s-affiliates | Affiliates API | Called for `watchInfo` only. It aborts after 10 s. | request-path-map | affiliates |

@callout id=error-path level=note title="Where errors go"
The GraphQL error formatter maps an error to a status code: 400 for an invalid ObjectId, the upstream HTTP status when one exists, otherwise 500.[](source:error-format)
Errors outside GraphQL reach the Express handler: 401 for a bad token, and a metric when a payload is too large.[](source:idx-errors)

## What is the hardest flow: entity hydration? {#entity-hydration}

When another subgraph holds only an id or a `hash`, the gateway sends an `_entities` call with many representations. Each one reaches a `__resolveReference` function. If each called Mongo alone, 120 items would mean 120 queries. DataLoader turns them into one batch.[](source:ref-article)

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

## How do the two cache layers decide hit or miss? {#cache-read}

Layer 1 caches a whole GraphQL response. Layer 2 caches single entities inside the loaders. Both live in Redis, and a failure in either becomes a miss.[](source:failopen)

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

## How do stale entries get removed? {#invalidation}

By default entries only expire. Two opt-in paths delete keys earlier. Each is behind a flag, and each covers different content.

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

## What is not in this code, and what is still open? {#boundaries}

@callout id=not-here level=note title="Not in this repository"
There is no lock or single-flight on cache misses, so a popular key that expires can send many requests to Mongo at once. Loaders only merge calls inside one request.
There is no write path to route. Read preference is the only routing choice: `DB_READ_PREFERENCE` and region tags set it for the Mongo connection.[](source:mongo-conn)
The gateway and the other subgraphs live in other repositories.

@callout id=open-semantic level=open-question title="Possible race in response cache key markers"
The response cache plugin stores the brand marker on one shared cache wrapper before it builds the key. Two requests in flight at once could overwrite each other's marker. Read from the code only, not reproduced.[](source:semantic-state)

## Which terms will a new reader meet? {#terms}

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

## What should a new engineer check first? {#checklist}

- [ ] Read `v1/src/index.ts` from the routes to the context factory, then open `v1/src/schema.ts`.
- [ ] Run the service with `cd v1 && yarn start:local` and send one `_entities` call with several ids.
- [ ] Watch the log for one batch call, not one per id.
- [ ] Send the same query twice, then once with `x-cms-auth` set, and compare cache behaviour.
- [ ] Set `ENABLE_CACHE_INVALIDATION_API` locally and call `POST /cache-invalidations` for a video.
- [ ] Open the standalone architecture diagram and step through each guided view.
