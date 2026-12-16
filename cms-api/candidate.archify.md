# cms-api API reference: 45 queries, no real mutations, 22 entities {#cms-api-reference}

cms-api is a **read-only federated GraphQL subgraph**. It has **45 root queries**, **no real mutation** (one mock-only write field, off in checked-in config) and **22 entity types**. Each page shows inputs, return fields and the cache time for the fields you select.

- Queries come first: every one has required and optional inputs, return fields and a cache time that depends on the fields selected.[](source:query-roots)
- Mutations come second: the only one is `createMockManualTweets`, present only when `supportsSchemaMocks` is true.[](source:mock-mutation)
- Entities come third: 22 federated types, of which only Article, TagV2, VideoV2 and ContentBrand have an explicit `__resolveReference`.[](source:ref-article)
- Cache time is the lowest hint among the selected fields. All cache numbers were checked by running Apollo's cache-control plugin on the generated schema.[](source:idx-plugins)

@answer scope="cms-api at commit d4d56ee, tenant br, read path. Unstated facts are marked not documented."
@meta locale=en repo_url=https://github.com/warnermediacode/sports-gsp-cms-api repo_revision=d4d56ee31cf1446349a479c8fe2655251d271e71
@source query-roots title="Root queries and the arguments added to each" path=v1/src/types/Query.ts lines=31:90
@source query-hello title="getHelloWorld and the two deprecations" path=v1/src/types/Query.ts lines=92:112
@source mock-mutation title="Mock-only Mutation field" path=v1/src/types/Query.ts lines=101:106
@source mock-resolver title="createManyMockManualTweets resolver" path=v1/src/resolvers/mutations/mockData.ts lines=102:119
@source mock-cap title="Mock count cap of 25" path=v1/src/resolvers/mutations/mockData.ts lines=21:24
@source mock-write title="The only data write: model create" path=v1/src/resolvers/mutations/mockData.ts lines=55:57
@source mocks-off title="Schema mocks off in checked-in config" path=v1/.app-config.yaml lines=3:3
@source schema-gen title="Schema generation script" path=v1/src/scripts/GenerateSchema.ts lines=6:17
@source pub-state title="byPublishedState query helper" path=v1/src/lib/mongooseUtils.ts lines=117:127
@source allow-unpub title="allowUnpublishedEntities in checked-in config" path=v1/.app-config.yaml lines=13:13
@source tenants title="Enabled tenants in app config" path=v1/.app-config.yaml lines=56:57
@source idx-plugins title="Apollo plugins, default max age and response cache keys" path=v1/src/index.ts lines=113:149
@source idx-graphql title="/graphql middleware and request context" path=v1/src/index.ts lines=180:203
@source ttl-map title="Named TTL constants" path=v1/src/lib/constants.ts lines=387:403
@source ttl-config title="TTL overrides in checked-in config" path=v1/.app-config.yaml lines=15:22
@source resp-key title="Response cache key generator" path=v1/src/lib/cache/responseCacheKey.ts lines=162:179
@source article-key-fields title="Root fields that get the article-id key prefix" path=v1/src/lib/cache/responseCacheKey.ts lines=17:18
@source key-experience title="Experience key data" path=v1/src/lib/cache/cacheUtils.ts lines=18:43
@source key-dma title="DMA key data" path=v1/src/lib/cache/cacheUtils.ts lines=58:66
@source key-semantic title="Semantic marker key data" path=v1/src/lib/cache/cacheUtils.ts lines=106:123
@source failopen title="Redis errors become cache misses" path=v1/src/lib/cache/cacheFailOpen.ts lines=37:62
@source redis-decode title="Expired cache values read as a miss" path=v1/src/lib/cache/redisManager.ts lines=250:270
@source redis-client title="Redis client selection and DISABLE_CACHE" path=v1/src/lib/cache/redisManager.ts lines=102:125
@source inv-service title="Manual invalidation handlers and flag" path=v1/src/lib/cache/invalidation/cacheInvalidationService.ts lines=124:135
@source inv-video title="VideoV2 keys cleared" path=v1/src/lib/cache/invalidation/cacheInvalidationService.ts lines=47:67
@source inv-article title="Article keys cleared" path=v1/src/lib/cache/invalidation/cacheInvalidationService.ts lines=104:118
@source change-stream title="Change stream watch" path=v1/src/lib/cache/invalidation/baseCacheInvalidator.ts lines=100:103
@source inv-brand-apollo title="Brand response-cache invalidation" path=v1/src/lib/cache/invalidation/contentBrandCacheInvalidator.ts lines=117:123
@source inv-brand-redis title="Brand entity keys cleared" path=v1/src/lib/cache/invalidation/contentBrandCacheInvalidator.ts lines=138:152
@source ref-article title="Article reference resolver" path=v1/src/resolvers/referenceResolvers.ts lines=80:93
@source ref-tag title="TagV2 reference resolver" path=v1/src/resolvers/referenceResolvers.ts lines=161:175
@source ref-video title="VideoV2 reference resolver" path=v1/src/resolvers/referenceResolvers.ts lines=248:263
@source ref-brand title="ContentBrand reference resolver" path=v1/src/resolvers/referenceResolvers.ts lines=349:362
@source ref-flag title="ENABLE_REFERENCE_NOT_FOUND_ERRORS flag" path=v1/src/resolvers/referenceResolvers.ts lines=31:39
@source ref-extend title="Tag.menu and ScoresLeague.tagV2 field resolvers" path=v1/src/resolvers/referenceResolvers.ts lines=46:78
@source module-author title="ModuleMetaData.author loader call" path=v1/src/types/ModuleMetadata.ts lines=133:153
@source module-brand title="ModuleMetaData.brand resolver" path=v1/src/types/ModuleMetadata.ts lines=26:131
@source brand-ttl title="ContentBrand TTL setting" path=v1/src/types/ContentBrand.ts lines=17:23
@source brand-hint title="ContentBrand type hint" path=v1/src/types/ContentBrand.ts lines=269:269
@source search-atlas title="Atlas Search aggregation in the content search resolver" path=v1/src/resolvers/query/search.ts lines=88:117
@source search-content-hint title="searchContentLibrary root hint" path=v1/src/resolvers/query/search.ts lines=48:48
@source search-tag-hint title="searchTagByMatchTermInternal root hint" path=v1/src/resolvers/query/search.ts lines=308:308
@source search-game-hint title="searchGamecastsByLeagueAndDateInternal root hint" path=v1/src/resolvers/query/search.ts lines=384:384
@source sections-hint title="validateChannelSectionsInternal root hint" path=v1/src/resolvers/query/channelSections.ts lines=31:31
@source comp-ttl title="getChannelComponentBySemanticId TTL setting" path=v1/src/resolvers/query/channelComponentBySemanticId.ts lines=19:21
@source comp-ids title="Supported semantic IDs for getChannelComponentBySemanticId" path=v1/src/resolvers/query/channelComponentBySemanticId.ts lines=23:49
@source tags-hint title="tags root hint" path=v1/src/types/TagV2.ts lines=542:542
@source tagv2-nohint title="TagV2 type hint commented out" path=v1/src/types/TagV2.ts lines=140:140
@source live-related-hint title="liveActivityRelatedTags root hint" path=v1/src/resolvers/query/liveActivityRelatedTags.ts lines=106:106
@source channel-type-hint title="Channel type hint" path=v1/src/types/Channel.ts lines=46:46
@source channel-root-hint-a title="getChannelByTagUUID root hint" path=v1/src/types/Channel.ts lines=425:425
@source channel-root-hint-b title="getChannelBySlug root hint" path=v1/src/types/Channel.ts lines=517:517
@source article-type-hint title="Article type hint" path=v1/src/types/Article.ts lines=132:132
@source article-islive-hint title="LiveBlog.isLive hint" path=v1/src/types/Article.ts lines=114:114
@source liveblog-hint title="liveBlog root hint" path=v1/src/types/Article.ts lines=554:554
@source video-type-hint title="Video type hint" path=v1/src/types/Video.ts lines=71:71
@source videov2-hints title="VideoV2 type and field hints" path=v1/src/types/VideoV2.ts lines=72:113
@source page-hint title="Page type hint" path=v1/src/types/Page.ts lines=42:42
@source playlist-hint title="Playlist type hint" path=v1/src/types/Playlist.ts lines=18:18
@source menu-hint title="Menu type hint" path=v1/src/types/Menu.ts lines=30:30
@source taxonomy-hint title="TaxonomyTerm type hint" path=v1/src/types/TaxonomyTerm.ts lines=35:35
@source config-hint title="ConfigJson type hint" path=v1/src/types/ConfigJson.ts lines=17:17
@source sections-type-hint title="ChannelSectionSupport type hint" path=v1/src/types/ChannelSectionSupport.ts lines=29:29
@source watchinfo-hint title="WatchInfo type hint and TTL setting" path=v1/src/types/WatchInfo.ts lines=3:13
@source affiliates title="Affiliates request, cache and timeout" path=v1/src/datasources/affiliatesApi.ts lines=71:81
@source loader-tag title="TagV2 loader cache TTL" path=v1/src/dataloaders/batchFunctions.ts lines=60:60
@source loader-video title="VideoV2 by event id loader cache TTL" path=v1/src/dataloaders/batchFunctions.ts lines=391:391
@source loader-videostate title="VideoV2 state loader cache TTL" path=v1/src/dataloaders/batchFunctions.ts lines=446:446
@source loader-article title="Article loader cache TTL" path=v1/src/dataloaders/batchFunctions.ts lines=490:490
@source loader-channel title="Channel by tag UUID loader cache TTL" path=v1/src/dataloaders/batchFunctions.ts lines=243:245
@source loader-author title="Video tag data loader cache TTL" path=v1/src/dataloaders/batchFunctions.ts lines=295:298
@source loader-logo title="Category logo loader cache TTL" path=v1/src/dataloaders/batchFunctions.ts lines=149:150
@source inyourarea-ttl title="In Your Area TagGroup cache TTL" path=v1/src/types/ChannelComponent.ts lines=17:21

## How to read this reference {#reading-guide span=12}

Jump to [Queries](block:queries-index), [Mutations](block:mutations-index) or [Entities](block:entities-index). Every operation and entity has its own panel; each panel links back to its index.

| Convention | Meaning |
| --- | --- |
| Required input | A non-null argument with no default in the generated schema. |
| Optional input | Everything else. Lookup keys such as `cmsId` are nullable in the schema; what happens when one is omitted is not documented. |
| `tenant` | Added as `Tenant!` to every root query. The enum has 6 values; checked-in config enables only `br`.[](source:query-roots)[](source:tenants) |
| `publishedOnly` | Added as `Boolean`, default `true`, to every root query. With `allowUnpublishedEntities` set to `false` (checked-in) the code forces published documents regardless of the caller.[](source:pub-state)[](source:allow-unpub) |
| not documented | The generated schema has no description for that item. Only 20 of 584 type fields, 32 of 169 query arguments and 33 of 41 input-object fields have one. |
| Cache numbers | Defaults with no environment override set. A deployment can override several of them; deployed values are not documented here.[](source:ttl-config) |

The schema text on these pages comes from the SDL that `GenerateSchema.ts` prints at this commit.[](source:schema-gen) It has 46 `Query` fields: the 45 root queries plus the deprecated `getHelloWorld`.[](source:query-hello)

## Cache model shared by every page {#cache-model span=12}

Two Redis-backed layers sit in front of MongoDB. The field-dependent number on each page is layer 1.

**Layer 1: whole-response cache.** It stores a full GraphQL response, only for `query` operations, only when the response has no errors and a policy of more than 0 s. The stored time is the policy's max age.[](source:idx-plugins)

| Rule | Effect |
| --- | --- |
| Root field and nested fields that return an object type | Use the field hint, else the return type's hint, else the 240 s default.[](source:idx-plugins) |
| Scalar fields | Inherit the parent; they lower the response only when they carry their own hint (for example `LiveBlog.isLive`). |
| `inheritMaxAge` types | Take the parent's time and never lower it. |
| Whole response | The lowest max age among all selected fields. |
| Through `_entities` | The entity type's own hint applies; 240 s when it has none. |
| `x-cms-auth` header | The request is internal: it neither reads nor writes this cache.[](source:idx-plugins) |

The cache key adds `experience=`, `dma=` and `contentbrand` fragments depending on the query text.[](source:key-experience)[](source:key-dma)[](source:key-semantic) A Redis error becomes a cache miss, and `DISABLE_CACHE` turns the layer off.[](source:failopen)[](source:redis-client)

**Layer 2: per-entity cache.** Loaders store single documents under tenant hash-tag keys and read them back in batches. An expired value reads as a miss.[](source:redis-decode) The TTLs found in source are:

| Cached item | TTL | Setting |
| --- | --- | --- |
| Article by UUID | 300 s | `APP_CONFIG_CACHE_TTL_ARTICLE`[](source:loader-article) |
| TagV2 by UUID | 300 s | `APP_CONFIG_CACHE_TTL_MAP_TAGV_2_MAX_AGE`[](source:loader-tag) |
| VideoV2 by event id | 300 s | `APP_CONFIG_CACHE_TTL_VIDEO_V2`[](source:loader-video) |
| VideoV2 state | 10 s | `APP_CONFIG_CACHE_TTL_VIDEO_VIDEOSTATE_V2`[](source:loader-videostate) |
| Channel by tag UUID | 600 s | `CHANNEL_SECTIONS_TTL`[](source:loader-channel) |
| Video tag data (ModuleMetaData.author) | 300 s | `APP_CONFIG_CACHE_TTL_MAP_MODULE_META_DATA_AUTHOR_MAX_AGE`[](source:loader-author) |
| ContentBrand | 86400 s | `APP_CONFIG_CACHE_TTL_MAP_CONTENT_BRAND_MAX_AGE`[](source:brand-ttl) |
| Brand for ModuleMetaData.brand | 300 s | Fixed constant[](source:brand-ttl) |
| In Your Area TagGroup by DMA | 86400 s | `TAGS_IN_YOUR_AREA_MAX_AGE`[](source:inyourarea-ttl) |
| Category logo | 240 s | `FOLLOWING_CATEGORY_LOGO_TTL`[](source:loader-logo) |
| Affiliates API response (watchInfo) | 7200 s | `APP_CONFIG_CACHE_TTL_MAP_AFFILIATES_API_RESPONSE_MAX_AGE`[](source:affiliates) |

**Early removal is opt-in.** Without either path an entry ends only by TTL.

| Path | Needs | Clears |
| --- | --- | --- |
| Mongo change stream on ContentBrand | `ENABLE_CACHE_INVALIDATION` | Brand entity keys and response keys ending in `contentbrand`.[](source:change-stream)[](source:inv-brand-apollo)[](source:inv-brand-redis) |
| `POST /cache-invalidations` | `ENABLE_CACHE_INVALIDATION_API` | `VIDEO_V2` keys; `ARTICLE` keys too when `ARTICLE_CACHE_KEYS_ENABLED` is true.[](source:inv-service)[](source:inv-video)[](source:inv-article) |

## Declared cache hints {#cache-hints span=12}

Every explicit `@cacheControl` max age in the generated schema. Types marked `inheritMaxAge` are not listed: they never lower a response. The plugin default for everything else is 240 s.[](source:ttl-map)

| Declared on | Max age | Setting |
| --- | --- | --- |
| Type `Article` | 120 s | `CACHE_TTL_MAP.ARTICLE_MAX_AGE`[](source:article-type-hint) |
| Type `Channel` | 30 s | `CACHE_TTL_MAP.CHANNEL_MAX_AGE`[](source:channel-type-hint) |
| Type `ChannelSectionSupport` | 0 s (not stored) | `literal 0`[](source:sections-type-hint) |
| Type `ConfigJson` | 30 s | `CACHE_TTL_MAP.LEGACY_DEFAULT_TTL`[](source:config-hint) |
| Type `ContentBrand` | 86400 s | `contentBrandTTL`[](source:brand-hint) |
| Type `Menu` | 30 s | `CACHE_TTL_MAP.LEGACY_DEFAULT_TTL`[](source:menu-hint) |
| Type `Page` | 30 s | `CACHE_TTL_MAP.LEGACY_DEFAULT_TTL`[](source:page-hint) |
| Type `Playlist` | 30 s | `CACHE_TTL_MAP.LEGACY_DEFAULT_TTL`[](source:playlist-hint) |
| Type `TaxonomyTerm` | 30 s | `CACHE_TTL_MAP.LEGACY_DEFAULT_TTL`[](source:taxonomy-hint) |
| Type `Video` | 30 s | `CACHE_TTL_MAP.LEGACY_DEFAULT_TTL`[](source:video-type-hint) |
| Type `VideoV2` | 30 s | `CACHE_TTL_MAP.VIDEOV2_MAX_AGE`[](source:videov2-hints) |
| Type `WatchInfo` | 28800 s | `APP_CONFIG_CACHE_TTL_MAP_WATCH_INFO_MAX_AGE (config: 28800)`[](source:watchinfo-hint) |
| Field `LiveBlog.isLive` | 5 s | `CACHE_TTL_MAP.LIVE_BLOG_IS_LIVE_MAX_AGE`[](source:article-islive-hint) |
| Field `VideoV2.videoState` | 10 s | `CACHE_TTL_MAP.VIDEOV2_VIDEO_STATE`[](source:videov2-hints) |
| Field `Offering.editId` | 10 s | `CACHE_TTL_MAP.VIDEOV2_OFFERING_EDIT_ID`[](source:videov2-hints) |
| Field `ModuleMetaData.author` | 300 s | `APP_CONFIG_CACHE_TTL_MAP_MODULE_META_DATA_AUTHOR_MAX_AGE`[](source:module-author) |
| Root field `liveBlog` | 30 s | `CACHE_TTL_MAP.LIVE_BLOG_MAX_AGE`[](source:liveblog-hint) |
| Root field `tags` | 300 s | `TAGS_QUERY_MAX_AGE (default 300)`[](source:tags-hint) |
| Root field `liveActivityRelatedTags` | 300 s | `TAGS_QUERY_MAX_AGE (default 300)`[](source:live-related-hint) |
| Root field `getChannelByTagUUID` | 30 s | `MAX_CHANNEL_DATA_CACHE_TTL (default 30)`[](source:channel-root-hint-a) |
| Root field `getChannelBySlug` | 30 s | `MAX_CHANNEL_DATA_CACHE_TTL (default 30)`[](source:channel-root-hint-b) |
| Root field `getChannelComponentBySemanticId` | 300 s | `CHANNEL_COMPONENT_CACHE_TTL (default 300)`[](source:comp-ttl) |
| Root field `searchTagByMatchTermInternal` | 30 s | `CACHE_TTL_MAP.TAG_SEARCH_MAX_AGE`[](source:search-tag-hint) |
| Root field `searchGamecastsByLeagueAndDateInternal` | 30 s | `CACHE_TTL_MAP.GAMECAST_SEARCH_MAX_AGE`[](source:search-game-hint) |
| Root field `searchContentLibrary` | 60 s | `CACHE_TTL_MAP.CONTENT_SEARCH_MAX_AGE`[](source:search-content-hint) |
| Root field `validateChannelSectionsInternal` | 0 s (not stored) | `literal 0`[](source:sections-hint) |
| Root field `findContentBrandBySourceUrl` | 86400 s | `contentBrandTTL`[](source:brand-ttl) |

## Queries {#queries-index span=12}

45 root queries, grouped by the type they return. Select a name to open its page. The deprecated `getHelloWorld` is the 46th `Query` field and is listed last.[](source:query-roots)

**Articles** (6)

| Query | Returns | Required inputs besides tenant | Cache time, root field only |
| --- | --- | --- | --- |
| [getArticleByCmsId](block:q-get-article-by-cms-id) | `Article` | only tenant | 120 s |
| [getArticleByUUID](block:q-get-article-by-uuid) | `Article` | only tenant | 120 s |
| [getArticleByDisplayId](block:q-get-article-by-display-id) | `Article` | `displayId` | 120 s |
| [getArticleBySlug](block:q-get-article-by-slug) | `Article` | only tenant | 120 s |
| [getAllArticles](block:q-get-all-articles) | `ArticleConnection` | only tenant | 240 s |
| [liveBlog](block:q-live-blog) | `Article` | `displayId` | 30 s |

**Videos (Video type)** (5)

| Query | Returns | Required inputs besides tenant | Cache time, root field only |
| --- | --- | --- | --- |
| [getAllVideos](block:q-get-all-videos) | `[Video]` | only tenant | 30 s |
| [getVideosByEventId](block:q-get-videos-by-event-id) | `[Video]` | only tenant | 30 s |
| [getVideoById](block:q-get-video-by-id) | `Video` | only tenant | 30 s |
| [getVideoByCmsId](block:q-get-video-by-cms-id) | `Video` | only tenant | 30 s |
| [getVideosByTeamId](block:q-get-videos-by-team-id) | `[Video]` | only tenant | 30 s |

**Pages, playlists, menus, taxonomy and config** (9)

| Query | Returns | Required inputs besides tenant | Cache time, root field only |
| --- | --- | --- | --- |
| [getPageByUri](block:q-get-page-by-uri) | `Page` | `uri` | 30 s |
| [getAllPlaylists](block:q-get-all-playlists) | `[Playlist]` | only tenant | 30 s |
| [getPlaylistById](block:q-get-playlist-by-id) | `Playlist` | only tenant | 30 s |
| [getPlaylistByCmsId](block:q-get-playlist-by-cms-id) | `Playlist` | only tenant | 30 s |
| [getPlaylistByEventId](block:q-get-playlist-by-event-id) | `Playlist` | only tenant | 30 s |
| [getTaxonomyByIdAndType](block:q-get-taxonomy-by-id-and-type) | `TaxonomyTerm` | `id`, `type` | 30 s |
| [getAllMenus](block:q-get-all-menus) | `[Menu]` | only tenant | 30 s |
| [getMenuById](block:q-get-menu-by-id) | `Menu` | only tenant | 30 s |
| [getConfigJsonByUri](block:q-get-config-json-by-uri) | `ConfigJson` | `uri` | 30 s |

**Tags** (7)

| Query | Returns | Required inputs besides tenant | Cache time, root field only |
| --- | --- | --- | --- |
| [getTagByForeignId](block:q-get-tag-by-foreign-id) | `TagV2` | `foreignId` | 240 s |
| [getTagByForeignIds](block:q-get-tag-by-foreign-ids) | `[TagV2]` | `foreignIds` | 240 s |
| [getTagByUUID](block:q-get-tag-by-uuid) | `TagV2` | `uuid` | 240 s |
| [getTagBySlugs](block:q-get-tag-by-slugs) | `[TagV2]` | `slugs` | 240 s |
| [tags](block:q-tags) | `TagV2Connection` | `tagParams` | 300 s |
| [tagByType](block:q-tag-by-type) | `TagV2SearchConnection!` | `type` | 240 s |
| [liveActivityRelatedTags](block:q-live-activity-related-tags) | `LiveActivityRelatedTags!` | `tagUuid`, `scope` | 300 s |

**Tag groups** (3)

| Query | Returns | Required inputs besides tenant | Cache time, root field only |
| --- | --- | --- | --- |
| [getTagGroupByUUID](block:q-get-tag-group-by-uuid) | `TagGroup` | `uuid` | 240 s |
| [getTagGroupsBySlugs](block:q-get-tag-groups-by-slugs) | `[TagGroup]` | `slugs` | 240 s |
| [findTagGroup](block:q-find-tag-group) | `TagGroup` | `findTagGroupParams` | 240 s |

**Channels** (5)

| Query | Returns | Required inputs besides tenant | Cache time, root field only |
| --- | --- | --- | --- |
| [getChannelByCmsId](block:q-get-channel-by-cms-id) | `Channel` | only tenant | 30 s |
| [getChannelByTagUUID](block:q-get-channel-by-tag-uuid) | `Channel` | `tagUUID` | 30 s |
| [getChannelByUUID](block:q-get-channel-by-uuid) | `Channel` | `uuid` | 30 s |
| [getChannelBySlug](block:q-get-channel-by-slug) | `Channel` | `slug` | 30 s |
| [getChannelComponentBySemanticId](block:q-get-channel-component-by-semantic-id) | `ChannelComponent` | `channelUUID`, `semanticID` | 300 s |

**VideoV2** (5)

| Query | Returns | Required inputs besides tenant | Cache time, root field only |
| --- | --- | --- | --- |
| [getAllVideosV2](block:q-get-all-videos-v2) | `[VideoV2]` | only tenant | 30 s |
| [getVideoV2ByCmsId](block:q-get-video-v2-by-cms-id) | `VideoV2` | only tenant | 30 s |
| [getVideoV2ById](block:q-get-video-v2-by-id) | `VideoV2` | `eventId` | 30 s |
| [getVideoV2ByEditId](block:q-get-video-v2-by-edit-id) | `VideoV2` | `editId` | 30 s |
| [getVideoV2TagIdsFromEventIds](block:q-get-video-v2-tag-ids-from-event-ids) (deprecated) | `[VideoV2TagIds!]` | `eventIds` | 240 s |

**Search and internal tools** (4)

| Query | Returns | Required inputs besides tenant | Cache time, root field only |
| --- | --- | --- | --- |
| [searchTagByMatchTermInternal](block:q-search-tag-by-match-term-internal) | `[TagV2!]!` | only tenant | 30 s |
| [searchGamecastsByLeagueAndDateInternal](block:q-search-gamecasts-by-league-and-date-internal) | `[TagV2!]!` | `league` | 30 s |
| [searchContentLibrary](block:q-search-content-library) | `[ContentLibrarySearchResult]` | only tenant | 60 s |
| [validateChannelSectionsInternal](block:q-validate-channel-sections-internal) | `[ChannelSectionSupport!]!` | `tagUUIDs`, `semanticID` | 0 s (not stored) |

**Content brand** (1)

| Query | Returns | Required inputs besides tenant | Cache time, root field only |
| --- | --- | --- | --- |
| [findContentBrandBySourceUrl](block:q-find-content-brand-by-source-url) | `ContentBrand` | `source` | 86400 s |

**Other** (1)

| Query | Returns | Required inputs besides tenant | Cache time, root field only |
| --- | --- | --- | --- |
| [getHelloWorld](block:q-get-hello-world) (deprecated) | `String` | none | 240 s |

## getArticleByCmsId {#q-get-article-by-cms-id span=12}

[Back to the query index](block:queries-index) · Group: Articles · Backed by `ArticleTC.getResolver('findByCmsId')`.[](source:query-roots)

Looks up one Article by its CMS id.

**Required inputs**

| Input | Type | Description |
| --- | --- | --- |
| `tenant` | `Tenant!` | not documented. Values: `aewGame`, `bleacherReport`, `estadioArgentina`, `estadioBrazil`, `estadioChile`, `ncaa`. |

**Optional inputs**

| Input | Type | Description |
| --- | --- | --- |
| `cmsId` | `String` | not documented |
| `publishedOnly` | `Boolean`, default `true` | not documented |

**Return fields**

Returns `Article`, a federated entity ([Article entity page](block:e-article)). 36 fields. Nested object types are listed by name only; their own fields are not expanded on this page.

| Field | Type | Description |
| --- | --- | --- |
| `schemaVersion` | `String` | not documented |
| `uuid` | `String!` | not documented |
| `cmsId` | `String!` | not documented |
| `tenant` | `String` | not documented |
| `contentType` | `String!` | not documented |
| `contentSubtype` | `String` | not documented |
| `created` | `String` | not documented |
| `changed` | `String` | not documented |
| `publishedDateTime` | `Date` | not documented |
| `isPublished` | `Boolean!` | not documented |
| `isDeleted` | `Boolean` | not documented |
| `isAdSensitive` | `Boolean` | not documented |
| `isEvergreen` | `Boolean` | not documented |
| `isPtScheduled` | `Boolean` | not documented |
| `hideBetModule` | `Boolean` | not documented |
| `title` | `String!` | not documented |
| `language` | `String` | not documented |
| `displayId` | `Int` | not documented |
| `legacy` | `Boolean` | not documented |
| `primaryTag` | `TagV2` | not documented |
| `image` | `Image` | not documented |
| `metatags` | `[PageMetatags]` | not documented |
| `description` | `String` | not documented |
| `slug` | `String` | not documented |
| `ampUrl` | `String` | not documented |
| `tags` | `[TagV2]` | not documented |
| `betTags` | `[TagV2]` | not documented |
| `containsGeoblockedContent` | `Boolean` | not documented |
| `author` | `ArticleAuthor` | not documented |
| `slides` | `[Slide]` | not documented |
| `liveBlog` | `LiveBlog` | not documented |
| `createdAt` | `Date` | not documented |
| `updatedAt` | `Date` | not documented |
| `_id` | `MongoID!` | not documented |
| `hash` | `String` | not documented |
| `primaryTagNullable` | `TagV2` | not documented |

**Field-dependent cache time**

The response is stored for the lowest time among the fields you select. Numbers are the defaults with no environment overrides set.

| If your selection includes | Whole-response cache time | Why |
| --- | --- | --- |
| Only `__typename` and scalar fields of `Article` | 120 s | The `Article` type carries `CACHE_TTL_MAP.ARTICLE_MAX_AGE`.[](source:article-type-hint) |
| Selecting `primaryTag.menu` | 30 s | `TagV2.menu` returns `Menu`. The `Menu` type carries `CACHE_TTL_MAP.LEGACY_DEFAULT_TTL`.[](source:menu-hint) |
| Selecting `slides.featuredMedia.content.media` | 30 s | `ElementContent.media` returns `VideoV2`. The `VideoV2` type carries `CACHE_TTL_MAP.VIDEOV2_MAX_AGE`.[](source:videov2-hints) |
| Selecting `slides.featuredMedia.content.media.videoState` | 10 s | `VideoV2.videoState`: field hint `CACHE_TTL_MAP.VIDEOV2_VIDEO_STATE`.[](source:videov2-hints) |
| Selecting `slides.featuredMedia.content.media.offering.editId` | 10 s | `Offering.editId`: field hint `CACHE_TTL_MAP.VIDEOV2_OFFERING_EDIT_ID`.[](source:videov2-hints) |
| Selecting `liveBlog.isLive` | 5 s | `LiveBlog.isLive`: field hint `CACHE_TTL_MAP.LIVE_BLOG_IS_LIVE_MAX_AGE`.[](source:article-islive-hint) |
| A request that carries `x-cms-auth` | Not read from or written to the response cache | Internal requests skip the whole-response cache.[](source:idx-plugins) |
| A response that contains a GraphQL error | Not stored | The response cache stores only error-free responses (Apollo plugin behavior). |

**Cache key and other layers**

- Marker `contentbrand` on the key when the query text contains `contentBrand`, `brand`, `Brand` or `ModuleMetaData`. That marker is what lets a ContentBrand change clear these responses.[](source:key-semantic)
- Per-entity Redis cache: whether this root resolver reads the loader caches is not verified. Entity hydration and nested loader fields use the TTLs in [Cache model](block:cache-model).
- Early removal: the ContentBrand change stream, only with `ENABLE_CACHE_INVALIDATION`, clears response-cache keys that end in `contentbrand`.[](source:inv-brand-apollo)

## getArticleByUUID {#q-get-article-by-uuid span=12}

[Back to the query index](block:queries-index) · Group: Articles · Backed by `ArticleTC.getResolver('findById')`.[](source:query-roots)

Looks up one Article by its UUID.

**Required inputs**

| Input | Type | Description |
| --- | --- | --- |
| `tenant` | `Tenant!` | not documented. Values: `aewGame`, `bleacherReport`, `estadioArgentina`, `estadioBrazil`, `estadioChile`, `ncaa`. |

**Optional inputs**

| Input | Type | Description |
| --- | --- | --- |
| `uuid` | `String` | not documented |
| `publishedOnly` | `Boolean`, default `true` | not documented |

**Return fields**

Returns `Article`, a federated entity ([Article entity page](block:e-article)). 36 fields. Nested object types are listed by name only; their own fields are not expanded on this page.

| Field | Type | Description |
| --- | --- | --- |
| `schemaVersion` | `String` | not documented |
| `uuid` | `String!` | not documented |
| `cmsId` | `String!` | not documented |
| `tenant` | `String` | not documented |
| `contentType` | `String!` | not documented |
| `contentSubtype` | `String` | not documented |
| `created` | `String` | not documented |
| `changed` | `String` | not documented |
| `publishedDateTime` | `Date` | not documented |
| `isPublished` | `Boolean!` | not documented |
| `isDeleted` | `Boolean` | not documented |
| `isAdSensitive` | `Boolean` | not documented |
| `isEvergreen` | `Boolean` | not documented |
| `isPtScheduled` | `Boolean` | not documented |
| `hideBetModule` | `Boolean` | not documented |
| `title` | `String!` | not documented |
| `language` | `String` | not documented |
| `displayId` | `Int` | not documented |
| `legacy` | `Boolean` | not documented |
| `primaryTag` | `TagV2` | not documented |
| `image` | `Image` | not documented |
| `metatags` | `[PageMetatags]` | not documented |
| `description` | `String` | not documented |
| `slug` | `String` | not documented |
| `ampUrl` | `String` | not documented |
| `tags` | `[TagV2]` | not documented |
| `betTags` | `[TagV2]` | not documented |
| `containsGeoblockedContent` | `Boolean` | not documented |
| `author` | `ArticleAuthor` | not documented |
| `slides` | `[Slide]` | not documented |
| `liveBlog` | `LiveBlog` | not documented |
| `createdAt` | `Date` | not documented |
| `updatedAt` | `Date` | not documented |
| `_id` | `MongoID!` | not documented |
| `hash` | `String` | not documented |
| `primaryTagNullable` | `TagV2` | not documented |

**Field-dependent cache time**

The response is stored for the lowest time among the fields you select. Numbers are the defaults with no environment overrides set.

| If your selection includes | Whole-response cache time | Why |
| --- | --- | --- |
| Only `__typename` and scalar fields of `Article` | 120 s | The `Article` type carries `CACHE_TTL_MAP.ARTICLE_MAX_AGE`.[](source:article-type-hint) |
| Selecting `primaryTag.menu` | 30 s | `TagV2.menu` returns `Menu`. The `Menu` type carries `CACHE_TTL_MAP.LEGACY_DEFAULT_TTL`.[](source:menu-hint) |
| Selecting `slides.featuredMedia.content.media` | 30 s | `ElementContent.media` returns `VideoV2`. The `VideoV2` type carries `CACHE_TTL_MAP.VIDEOV2_MAX_AGE`.[](source:videov2-hints) |
| Selecting `slides.featuredMedia.content.media.videoState` | 10 s | `VideoV2.videoState`: field hint `CACHE_TTL_MAP.VIDEOV2_VIDEO_STATE`.[](source:videov2-hints) |
| Selecting `slides.featuredMedia.content.media.offering.editId` | 10 s | `Offering.editId`: field hint `CACHE_TTL_MAP.VIDEOV2_OFFERING_EDIT_ID`.[](source:videov2-hints) |
| Selecting `liveBlog.isLive` | 5 s | `LiveBlog.isLive`: field hint `CACHE_TTL_MAP.LIVE_BLOG_IS_LIVE_MAX_AGE`.[](source:article-islive-hint) |
| A request that carries `x-cms-auth` | Not read from or written to the response cache | Internal requests skip the whole-response cache.[](source:idx-plugins) |
| A response that contains a GraphQL error | Not stored | The response cache stores only error-free responses (Apollo plugin behavior). |

**Cache key and other layers**

- Marker `contentbrand` on the key when the query text contains `contentBrand`, `brand`, `Brand` or `ModuleMetaData`. That marker is what lets a ContentBrand change clear these responses.[](source:key-semantic)
- Per-entity Redis cache: whether this root resolver reads the loader caches is not verified. Entity hydration and nested loader fields use the TTLs in [Cache model](block:cache-model).
- Early removal: the ContentBrand change stream, only with `ENABLE_CACHE_INVALIDATION`, clears response-cache keys that end in `contentbrand`.[](source:inv-brand-apollo)

## getArticleByDisplayId {#q-get-article-by-display-id span=12}

[Back to the query index](block:queries-index) · Group: Articles · Backed by `ArticleTC.getResolver('findByDisplayId')`.[](source:query-roots)

Looks up one Article by its display id. This is the only Article lookup whose key the schema requires.

**Required inputs**

| Input | Type | Description |
| --- | --- | --- |
| `displayId` | `Int!` | The display id of the article |
| `tenant` | `Tenant!` | not documented. Values: `aewGame`, `bleacherReport`, `estadioArgentina`, `estadioBrazil`, `estadioChile`, `ncaa`. |

**Optional inputs**

| Input | Type | Description |
| --- | --- | --- |
| `publishedOnly` | `Boolean`, default `true` | not documented |

**Return fields**

Returns `Article`, a federated entity ([Article entity page](block:e-article)). 36 fields. Nested object types are listed by name only; their own fields are not expanded on this page.

| Field | Type | Description |
| --- | --- | --- |
| `schemaVersion` | `String` | not documented |
| `uuid` | `String!` | not documented |
| `cmsId` | `String!` | not documented |
| `tenant` | `String` | not documented |
| `contentType` | `String!` | not documented |
| `contentSubtype` | `String` | not documented |
| `created` | `String` | not documented |
| `changed` | `String` | not documented |
| `publishedDateTime` | `Date` | not documented |
| `isPublished` | `Boolean!` | not documented |
| `isDeleted` | `Boolean` | not documented |
| `isAdSensitive` | `Boolean` | not documented |
| `isEvergreen` | `Boolean` | not documented |
| `isPtScheduled` | `Boolean` | not documented |
| `hideBetModule` | `Boolean` | not documented |
| `title` | `String!` | not documented |
| `language` | `String` | not documented |
| `displayId` | `Int` | not documented |
| `legacy` | `Boolean` | not documented |
| `primaryTag` | `TagV2` | not documented |
| `image` | `Image` | not documented |
| `metatags` | `[PageMetatags]` | not documented |
| `description` | `String` | not documented |
| `slug` | `String` | not documented |
| `ampUrl` | `String` | not documented |
| `tags` | `[TagV2]` | not documented |
| `betTags` | `[TagV2]` | not documented |
| `containsGeoblockedContent` | `Boolean` | not documented |
| `author` | `ArticleAuthor` | not documented |
| `slides` | `[Slide]` | not documented |
| `liveBlog` | `LiveBlog` | not documented |
| `createdAt` | `Date` | not documented |
| `updatedAt` | `Date` | not documented |
| `_id` | `MongoID!` | not documented |
| `hash` | `String` | not documented |
| `primaryTagNullable` | `TagV2` | not documented |

**Field-dependent cache time**

The response is stored for the lowest time among the fields you select. Numbers are the defaults with no environment overrides set.

| If your selection includes | Whole-response cache time | Why |
| --- | --- | --- |
| Only `__typename` and scalar fields of `Article` | 120 s | The `Article` type carries `CACHE_TTL_MAP.ARTICLE_MAX_AGE`.[](source:article-type-hint) |
| Selecting `primaryTag.menu` | 30 s | `TagV2.menu` returns `Menu`. The `Menu` type carries `CACHE_TTL_MAP.LEGACY_DEFAULT_TTL`.[](source:menu-hint) |
| Selecting `slides.featuredMedia.content.media` | 30 s | `ElementContent.media` returns `VideoV2`. The `VideoV2` type carries `CACHE_TTL_MAP.VIDEOV2_MAX_AGE`.[](source:videov2-hints) |
| Selecting `slides.featuredMedia.content.media.videoState` | 10 s | `VideoV2.videoState`: field hint `CACHE_TTL_MAP.VIDEOV2_VIDEO_STATE`.[](source:videov2-hints) |
| Selecting `slides.featuredMedia.content.media.offering.editId` | 10 s | `Offering.editId`: field hint `CACHE_TTL_MAP.VIDEOV2_OFFERING_EDIT_ID`.[](source:videov2-hints) |
| Selecting `liveBlog.isLive` | 5 s | `LiveBlog.isLive`: field hint `CACHE_TTL_MAP.LIVE_BLOG_IS_LIVE_MAX_AGE`.[](source:article-islive-hint) |
| A request that carries `x-cms-auth` | Not read from or written to the response cache | Internal requests skip the whole-response cache.[](source:idx-plugins) |
| A response that contains a GraphQL error | Not stored | The response cache stores only error-free responses (Apollo plugin behavior). |

**Cache key and other layers**

- Key prefix `article-id:<displayId>` when `ARTICLE_CACHE_KEYS_ENABLED` is `true`, so every cached variant of one article can be found and cleared together.[](source:article-key-fields)[](source:resp-key)
- Marker `contentbrand` on the key when the query text contains `contentBrand`, `brand`, `Brand` or `ModuleMetaData`. That marker is what lets a ContentBrand change clear these responses.[](source:key-semantic)
- Per-entity Redis cache: whether this root resolver reads the loader caches is not verified. Entity hydration and nested loader fields use the TTLs in [Cache model](block:cache-model).
- Early removal: `POST /cache-invalidations` for `ARTICLE`, only with `ENABLE_CACHE_INVALIDATION_API` and `ARTICLE_CACHE_KEYS_ENABLED`.[](source:inv-article)
- Early removal: the ContentBrand change stream, only with `ENABLE_CACHE_INVALIDATION`, clears response-cache keys that end in `contentbrand`.[](source:inv-brand-apollo)

## getArticleBySlug {#q-get-article-by-slug span=12}

[Back to the query index](block:queries-index) · Group: Articles · Backed by `ArticleTC.getResolver('findBySlug')`.[](source:query-roots)

Looks up one Article by its slug.

**Required inputs**

| Input | Type | Description |
| --- | --- | --- |
| `tenant` | `Tenant!` | not documented. Values: `aewGame`, `bleacherReport`, `estadioArgentina`, `estadioBrazil`, `estadioChile`, `ncaa`. |

**Optional inputs**

| Input | Type | Description |
| --- | --- | --- |
| `slug` | `String` | not documented |
| `publishedOnly` | `Boolean`, default `true` | not documented |

**Return fields**

Returns `Article`, a federated entity ([Article entity page](block:e-article)). 36 fields. Nested object types are listed by name only; their own fields are not expanded on this page.

| Field | Type | Description |
| --- | --- | --- |
| `schemaVersion` | `String` | not documented |
| `uuid` | `String!` | not documented |
| `cmsId` | `String!` | not documented |
| `tenant` | `String` | not documented |
| `contentType` | `String!` | not documented |
| `contentSubtype` | `String` | not documented |
| `created` | `String` | not documented |
| `changed` | `String` | not documented |
| `publishedDateTime` | `Date` | not documented |
| `isPublished` | `Boolean!` | not documented |
| `isDeleted` | `Boolean` | not documented |
| `isAdSensitive` | `Boolean` | not documented |
| `isEvergreen` | `Boolean` | not documented |
| `isPtScheduled` | `Boolean` | not documented |
| `hideBetModule` | `Boolean` | not documented |
| `title` | `String!` | not documented |
| `language` | `String` | not documented |
| `displayId` | `Int` | not documented |
| `legacy` | `Boolean` | not documented |
| `primaryTag` | `TagV2` | not documented |
| `image` | `Image` | not documented |
| `metatags` | `[PageMetatags]` | not documented |
| `description` | `String` | not documented |
| `slug` | `String` | not documented |
| `ampUrl` | `String` | not documented |
| `tags` | `[TagV2]` | not documented |
| `betTags` | `[TagV2]` | not documented |
| `containsGeoblockedContent` | `Boolean` | not documented |
| `author` | `ArticleAuthor` | not documented |
| `slides` | `[Slide]` | not documented |
| `liveBlog` | `LiveBlog` | not documented |
| `createdAt` | `Date` | not documented |
| `updatedAt` | `Date` | not documented |
| `_id` | `MongoID!` | not documented |
| `hash` | `String` | not documented |
| `primaryTagNullable` | `TagV2` | not documented |

**Field-dependent cache time**

The response is stored for the lowest time among the fields you select. Numbers are the defaults with no environment overrides set.

| If your selection includes | Whole-response cache time | Why |
| --- | --- | --- |
| Only `__typename` and scalar fields of `Article` | 120 s | The `Article` type carries `CACHE_TTL_MAP.ARTICLE_MAX_AGE`.[](source:article-type-hint) |
| Selecting `primaryTag.menu` | 30 s | `TagV2.menu` returns `Menu`. The `Menu` type carries `CACHE_TTL_MAP.LEGACY_DEFAULT_TTL`.[](source:menu-hint) |
| Selecting `slides.featuredMedia.content.media` | 30 s | `ElementContent.media` returns `VideoV2`. The `VideoV2` type carries `CACHE_TTL_MAP.VIDEOV2_MAX_AGE`.[](source:videov2-hints) |
| Selecting `slides.featuredMedia.content.media.videoState` | 10 s | `VideoV2.videoState`: field hint `CACHE_TTL_MAP.VIDEOV2_VIDEO_STATE`.[](source:videov2-hints) |
| Selecting `slides.featuredMedia.content.media.offering.editId` | 10 s | `Offering.editId`: field hint `CACHE_TTL_MAP.VIDEOV2_OFFERING_EDIT_ID`.[](source:videov2-hints) |
| Selecting `liveBlog.isLive` | 5 s | `LiveBlog.isLive`: field hint `CACHE_TTL_MAP.LIVE_BLOG_IS_LIVE_MAX_AGE`.[](source:article-islive-hint) |
| A request that carries `x-cms-auth` | Not read from or written to the response cache | Internal requests skip the whole-response cache.[](source:idx-plugins) |
| A response that contains a GraphQL error | Not stored | The response cache stores only error-free responses (Apollo plugin behavior). |

**Cache key and other layers**

- Marker `contentbrand` on the key when the query text contains `contentBrand`, `brand`, `Brand` or `ModuleMetaData`. That marker is what lets a ContentBrand change clear these responses.[](source:key-semantic)
- Per-entity Redis cache: whether this root resolver reads the loader caches is not verified. Entity hydration and nested loader fields use the TTLs in [Cache model](block:cache-model).
- Early removal: the ContentBrand change stream, only with `ENABLE_CACHE_INVALIDATION`, clears response-cache keys that end in `contentbrand`.[](source:inv-brand-apollo)

## getAllArticles {#q-get-all-articles span=12}

[Back to the query index](block:queries-index) · Group: Articles · Backed by `ArticleTC.getResolver('findMany')`.[](source:query-roots)

Returns a page of Articles as an ArticleConnection. Optional search parameters, sorting and four paging arguments narrow and order the page.

**Required inputs**

| Input | Type | Description |
| --- | --- | --- |
| `tenant` | `Tenant!` | not documented. Values: `aewGame`, `bleacherReport`, `estadioArgentina`, `estadioBrazil`, `estadioChile`, `ncaa`. |

**Optional inputs**

| Input | Type | Description |
| --- | --- | --- |
| `publishedOnly` | `Boolean`, default `true` | not documented |
| `before` | `String` | not documented |
| `after` | `String` | not documented |
| `limit` | `Int` | not documented |
| `skip` | `Int` | not documented |
| `searchParams` | `ArticleFindManyParametersInput` | not documented |
| `sort` | `ContentLibrarySortParametersInput` | not documented |

Fields of `ArticleFindManyParametersInput`. No field is required inside this object.

| Field | Type | Description |
| --- | --- | --- |
| `query` | `String` | The term to search for. Requires a minimum of 3 characters to start getting results. Supports passing (1) "OR/AND" boolean operator in queries. (example OR: "nba OR nfl") (example AND: "coach AND LeBron") |
| `tagUUIDList` | `[String!]` | List of tag UUIDs to apply to the search. Multiple UUIDs will be treated as an OR operation |
| `authorTagUUID` | `String` | Filter search results to articles authored by the provided author tag UUID |
| `type` | `ArticleType` | Filter search results to ARTICLE or SLIDESHOW types. Values: `ARTICLE`, `SLIDESHOW`. |
| `createdDateRange` | `DateRangeFilter` | Filter search results by a date range of when the articles were created. The range is inclusive of the dates provided (ie. ≥ ≤) |
| `updatedDateRange` | `DateRangeFilter` | Filter search results by a date range of when the articles were updated. The range is inclusive of the dates provided (ie. ≥ ≤) |
| `publishedDateRange` | `DateRangeFilter` | Filter search results by a date range of when the articles were published. The range is inclusive of the dates provided (ie. ≥ ≤) |

Fields of `DateRangeFilter`. No field is required inside this object.

| Field | Type | Description |
| --- | --- | --- |
| `high` | `Date` | Upper value of the createdDateRange. Must be an ISODate. The format is YYYY-MM-DD HH:MM.SS.millis (ex. 2024-07-01T00:00:00.000Z) |
| `low` | `Date` | Lower value of the createdDateRange. Must be an ISODate. The format is YYYY-MM-DD HH:MM.SS.millis (ex. 2024-04-01T00:00:00.000Z) |

Fields of `ContentLibrarySortParametersInput`. No field is required inside this object.

| Field | Type | Description |
| --- | --- | --- |
| `created` | `ContentLibrarySortDirection` | sort by the date the content was created. (sorts on field createdAt). Values: `ASC`, `DESC`. |
| `changed` | `ContentLibrarySortDirection` | sort by the date the content was last updated. (sorts on field updatedAt). Values: `ASC`, `DESC`. |
| `title` | `ContentLibrarySortDirection` | sort by the title of content. Values: `ASC`, `DESC`. |

**Return fields**

Returns `ArticleConnection`. 4 fields. Nested object types are listed by name only; their own fields are not expanded on this page.

| Field | Type | Description |
| --- | --- | --- |
| `totalFound` | `Int!` | The total number of items found by the search |
| `totalReturned` | `Int!` | The total number of items returned by the search |
| `edges` | `[ArticleEdge!]!` | not documented |
| `pageInfo` | `PageInfo!` | not documented |

**Field-dependent cache time**

The response is stored for the lowest time among the fields you select. Numbers are the defaults with no environment overrides set.

| If your selection includes | Whole-response cache time | Why |
| --- | --- | --- |
| Only `__typename` and scalar fields of `ArticleConnection` | 240 s | Neither the root field nor `ArticleConnection` has a hint, so the 240 s plugin default applies.[](source:idx-plugins) |
| Selecting `edges.node` | 120 s | `ArticleEdge.node` returns `Article`. The `Article` type carries `CACHE_TTL_MAP.ARTICLE_MAX_AGE`.[](source:article-type-hint) |
| Selecting `edges.node.primaryTag.menu` | 30 s | `TagV2.menu` returns `Menu`. The `Menu` type carries `CACHE_TTL_MAP.LEGACY_DEFAULT_TTL`.[](source:menu-hint) |
| Selecting `edges.node.slides.featuredMedia.content.media` | 30 s | `ElementContent.media` returns `VideoV2`. The `VideoV2` type carries `CACHE_TTL_MAP.VIDEOV2_MAX_AGE`.[](source:videov2-hints) |
| Selecting `edges.node.slides.featuredMedia.content.media.videoState` | 10 s | `VideoV2.videoState`: field hint `CACHE_TTL_MAP.VIDEOV2_VIDEO_STATE`.[](source:videov2-hints) |
| Selecting `edges.node.slides.featuredMedia.content.media.offering.editId` | 10 s | `Offering.editId`: field hint `CACHE_TTL_MAP.VIDEOV2_OFFERING_EDIT_ID`.[](source:videov2-hints) |
| Selecting `edges.node.liveBlog.isLive` | 5 s | `LiveBlog.isLive`: field hint `CACHE_TTL_MAP.LIVE_BLOG_IS_LIVE_MAX_AGE`.[](source:article-islive-hint) |
| A request that carries `x-cms-auth` | Not read from or written to the response cache | Internal requests skip the whole-response cache.[](source:idx-plugins) |
| A response that contains a GraphQL error | Not stored | The response cache stores only error-free responses (Apollo plugin behavior). |

**Cache key and other layers**

- Marker `contentbrand` on the key when the query text contains `contentBrand`, `brand`, `Brand` or `ModuleMetaData`. That marker is what lets a ContentBrand change clear these responses.[](source:key-semantic)
- Per-entity Redis cache: whether this root resolver reads the loader caches is not verified. Entity hydration and nested loader fields use the TTLs in [Cache model](block:cache-model).
- Early removal: the ContentBrand change stream, only with `ENABLE_CACHE_INVALIDATION`, clears response-cache keys that end in `contentbrand`.[](source:inv-brand-apollo)

## liveBlog {#q-live-blog span=12}

[Back to the query index](block:queries-index) · Group: Articles · Backed by `ArticleTC.getResolver('findLiveBlogByDisplayId')`.[](source:query-roots)

Looks up the Article behind a live blog by display id. Its root field carries its own 30 s hint, which replaces the 120 s Article type hint.

**Required inputs**

| Input | Type | Description |
| --- | --- | --- |
| `displayId` | `Int!` | The display id of the article |
| `tenant` | `Tenant!` | not documented. Values: `aewGame`, `bleacherReport`, `estadioArgentina`, `estadioBrazil`, `estadioChile`, `ncaa`. |

**Optional inputs**

| Input | Type | Description |
| --- | --- | --- |
| `publishedOnly` | `Boolean`, default `true` | not documented |

**Return fields**

Returns `Article`, a federated entity ([Article entity page](block:e-article)). 36 fields. Nested object types are listed by name only; their own fields are not expanded on this page.

| Field | Type | Description |
| --- | --- | --- |
| `schemaVersion` | `String` | not documented |
| `uuid` | `String!` | not documented |
| `cmsId` | `String!` | not documented |
| `tenant` | `String` | not documented |
| `contentType` | `String!` | not documented |
| `contentSubtype` | `String` | not documented |
| `created` | `String` | not documented |
| `changed` | `String` | not documented |
| `publishedDateTime` | `Date` | not documented |
| `isPublished` | `Boolean!` | not documented |
| `isDeleted` | `Boolean` | not documented |
| `isAdSensitive` | `Boolean` | not documented |
| `isEvergreen` | `Boolean` | not documented |
| `isPtScheduled` | `Boolean` | not documented |
| `hideBetModule` | `Boolean` | not documented |
| `title` | `String!` | not documented |
| `language` | `String` | not documented |
| `displayId` | `Int` | not documented |
| `legacy` | `Boolean` | not documented |
| `primaryTag` | `TagV2` | not documented |
| `image` | `Image` | not documented |
| `metatags` | `[PageMetatags]` | not documented |
| `description` | `String` | not documented |
| `slug` | `String` | not documented |
| `ampUrl` | `String` | not documented |
| `tags` | `[TagV2]` | not documented |
| `betTags` | `[TagV2]` | not documented |
| `containsGeoblockedContent` | `Boolean` | not documented |
| `author` | `ArticleAuthor` | not documented |
| `slides` | `[Slide]` | not documented |
| `liveBlog` | `LiveBlog` | not documented |
| `createdAt` | `Date` | not documented |
| `updatedAt` | `Date` | not documented |
| `_id` | `MongoID!` | not documented |
| `hash` | `String` | not documented |
| `primaryTagNullable` | `TagV2` | not documented |

**Field-dependent cache time**

The response is stored for the lowest time among the fields you select. Numbers are the defaults with no environment overrides set.

| If your selection includes | Whole-response cache time | Why |
| --- | --- | --- |
| Only `__typename` and scalar fields of `Article` | 30 s | `liveBlog` carries its own hint set from `CACHE_TTL_MAP.LIVE_BLOG_MAX_AGE`.[](source:liveblog-hint) |
| Selecting `slides.featuredMedia.content.media.videoState` | 10 s | `VideoV2.videoState`: field hint `CACHE_TTL_MAP.VIDEOV2_VIDEO_STATE`.[](source:videov2-hints) |
| Selecting `slides.featuredMedia.content.media.offering.editId` | 10 s | `Offering.editId`: field hint `CACHE_TTL_MAP.VIDEOV2_OFFERING_EDIT_ID`.[](source:videov2-hints) |
| Selecting `liveBlog.isLive` | 5 s | `LiveBlog.isLive`: field hint `CACHE_TTL_MAP.LIVE_BLOG_IS_LIVE_MAX_AGE`.[](source:article-islive-hint) |
| A request that carries `x-cms-auth` | Not read from or written to the response cache | Internal requests skip the whole-response cache.[](source:idx-plugins) |
| A response that contains a GraphQL error | Not stored | The response cache stores only error-free responses (Apollo plugin behavior). |

**Cache key and other layers**

- Key prefix `article-id:<displayId>` when `ARTICLE_CACHE_KEYS_ENABLED` is `true`, so every cached variant of one article can be found and cleared together.[](source:article-key-fields)[](source:resp-key)
- Marker `contentbrand` on the key when the query text contains `contentBrand`, `brand`, `Brand` or `ModuleMetaData`. That marker is what lets a ContentBrand change clear these responses.[](source:key-semantic)
- Per-entity Redis cache: whether this root resolver reads the loader caches is not verified. Entity hydration and nested loader fields use the TTLs in [Cache model](block:cache-model).
- Early removal: `POST /cache-invalidations` for `ARTICLE`, only with `ENABLE_CACHE_INVALIDATION_API` and `ARTICLE_CACHE_KEYS_ENABLED`.[](source:inv-article)
- Early removal: the ContentBrand change stream, only with `ENABLE_CACHE_INVALIDATION`, clears response-cache keys that end in `contentbrand`.[](source:inv-brand-apollo)

## getAllVideos {#q-get-all-videos span=12}

[Back to the query index](block:queries-index) · Group: Videos (Video type) · Backed by `VideoTC.getResolver('findMany')`.[](source:query-roots)

Returns a list of Video documents. The optional videoFilters input narrows the list by team or event.

**Required inputs**

| Input | Type | Description |
| --- | --- | --- |
| `tenant` | `Tenant!` | not documented. Values: `aewGame`, `bleacherReport`, `estadioArgentina`, `estadioBrazil`, `estadioChile`, `ncaa`. |

**Optional inputs**

| Input | Type | Description |
| --- | --- | --- |
| `limit` | `Int`, default `25` | not documented |
| `order` | `String`, default `"asc"` | not documented |
| `skip` | `Int`, default `0` | not documented |
| `videoFilters` | `VideoFiltersInput` | not documented |
| `publishedOnly` | `Boolean`, default `true` | not documented |

Fields of `VideoFiltersInput`. No field is required inside this object.

| Field | Type | Description |
| --- | --- | --- |
| `team` | `String` | Provides the ability to filter video clips to a specific Team. Value passed should be the sportradar_id (ex. `sr:competitor:1234`) |
| `event` | `String` | Provides the ability to filter video clips to a specific Event. Value passed should be the sportradar_id (ex. `sr:match:1234`) |

**Return fields**

Returns a list of `Video`, a federated entity ([Video entity page](block:e-video)). 20 fields. Nested object types are listed by name only; their own fields are not expanded on this page.

| Field | Type | Description |
| --- | --- | --- |
| `schemaVersion` | `String` | not documented |
| `tenant` | `String` | not documented |
| `uuid` | `String!` | not documented |
| `cmsId` | `String!` | not documented |
| `isPublished` | `Boolean` | not documented |
| `language` | `String` | not documented |
| `thumbnail` | `String` | not documented |
| `mediaId` | `String` | not documented |
| `title` | `String` | not documented |
| `headline` | `String` | not documented |
| `subHeadline` | `String` | not documented |
| `duration` | `String` | not documented |
| `cardLabel` | `String` | not documented |
| `sortDate` | `String` | not documented |
| `collectionName` | `String` | not documented |
| `episodeNumber` | `String` | not documented |
| `tagging` | `Tagging` | not documented |
| `created` | `String` | not documented |
| `changed` | `String` | not documented |
| `_id` | `MongoID!` | not documented |

**Field-dependent cache time**

The response is stored for the lowest time among the fields you select. Numbers are the defaults with no environment overrides set.

| If your selection includes | Whole-response cache time | Why |
| --- | --- | --- |
| Only `__typename` and scalar fields of `Video` | 30 s | The `Video` type carries `CACHE_TTL_MAP.LEGACY_DEFAULT_TTL`.[](source:video-type-hint) |
| A request that carries `x-cms-auth` | Not read from or written to the response cache | Internal requests skip the whole-response cache.[](source:idx-plugins) |
| A response that contains a GraphQL error | Not stored | The response cache stores only error-free responses (Apollo plugin behavior). |

**Cache key and other layers**

- Per-entity Redis cache: whether this root resolver reads the loader caches is not verified. Entity hydration and nested loader fields use the TTLs in [Cache model](block:cache-model).
- Early removal: none specific to this query. The entry expires by TTL unless a broader opt-in path applies (see [Cache model](block:cache-model)).

## getVideosByEventId {#q-get-videos-by-event-id span=12}

[Back to the query index](block:queries-index) · Group: Videos (Video type) · Backed by `VideoTC.getResolver('findByEventId')`.[](source:query-roots)

Returns Video documents for one SportRadar event id.

**Required inputs**

| Input | Type | Description |
| --- | --- | --- |
| `tenant` | `Tenant!` | not documented. Values: `aewGame`, `bleacherReport`, `estadioArgentina`, `estadioBrazil`, `estadioChile`, `ncaa`. |

**Optional inputs**

| Input | Type | Description |
| --- | --- | --- |
| `eventId` | `String` | The expected value is the Sport Radar ID of the Event (ex. `sr:match:1234`). |
| `limit` | `Int`, default `25` | not documented |
| `order` | `String`, default `"asc"` | not documented |
| `skip` | `Int`, default `0` | not documented |
| `publishedOnly` | `Boolean`, default `true` | not documented |

**Return fields**

Returns a list of `Video`, a federated entity ([Video entity page](block:e-video)). 20 fields. Nested object types are listed by name only; their own fields are not expanded on this page.

| Field | Type | Description |
| --- | --- | --- |
| `schemaVersion` | `String` | not documented |
| `tenant` | `String` | not documented |
| `uuid` | `String!` | not documented |
| `cmsId` | `String!` | not documented |
| `isPublished` | `Boolean` | not documented |
| `language` | `String` | not documented |
| `thumbnail` | `String` | not documented |
| `mediaId` | `String` | not documented |
| `title` | `String` | not documented |
| `headline` | `String` | not documented |
| `subHeadline` | `String` | not documented |
| `duration` | `String` | not documented |
| `cardLabel` | `String` | not documented |
| `sortDate` | `String` | not documented |
| `collectionName` | `String` | not documented |
| `episodeNumber` | `String` | not documented |
| `tagging` | `Tagging` | not documented |
| `created` | `String` | not documented |
| `changed` | `String` | not documented |
| `_id` | `MongoID!` | not documented |

**Field-dependent cache time**

The response is stored for the lowest time among the fields you select. Numbers are the defaults with no environment overrides set.

| If your selection includes | Whole-response cache time | Why |
| --- | --- | --- |
| Only `__typename` and scalar fields of `Video` | 30 s | The `Video` type carries `CACHE_TTL_MAP.LEGACY_DEFAULT_TTL`.[](source:video-type-hint) |
| A request that carries `x-cms-auth` | Not read from or written to the response cache | Internal requests skip the whole-response cache.[](source:idx-plugins) |
| A response that contains a GraphQL error | Not stored | The response cache stores only error-free responses (Apollo plugin behavior). |

**Cache key and other layers**

- Per-entity Redis cache: whether this root resolver reads the loader caches is not verified. Entity hydration and nested loader fields use the TTLs in [Cache model](block:cache-model).
- Early removal: none specific to this query. The entry expires by TTL unless a broader opt-in path applies (see [Cache model](block:cache-model)).

## getVideoById {#q-get-video-by-id span=12}

[Back to the query index](block:queries-index) · Group: Videos (Video type) · Backed by `VideoTC.getResolver('findOne')`.[](source:query-roots)

Looks up one Video by id. What the id refers to is not documented in the schema.

**Required inputs**

| Input | Type | Description |
| --- | --- | --- |
| `tenant` | `Tenant!` | not documented. Values: `aewGame`, `bleacherReport`, `estadioArgentina`, `estadioBrazil`, `estadioChile`, `ncaa`. |

**Optional inputs**

| Input | Type | Description |
| --- | --- | --- |
| `id` | `String` | not documented |
| `publishedOnly` | `Boolean`, default `true` | not documented |

**Return fields**

Returns `Video`, a federated entity ([Video entity page](block:e-video)). 20 fields. Nested object types are listed by name only; their own fields are not expanded on this page.

| Field | Type | Description |
| --- | --- | --- |
| `schemaVersion` | `String` | not documented |
| `tenant` | `String` | not documented |
| `uuid` | `String!` | not documented |
| `cmsId` | `String!` | not documented |
| `isPublished` | `Boolean` | not documented |
| `language` | `String` | not documented |
| `thumbnail` | `String` | not documented |
| `mediaId` | `String` | not documented |
| `title` | `String` | not documented |
| `headline` | `String` | not documented |
| `subHeadline` | `String` | not documented |
| `duration` | `String` | not documented |
| `cardLabel` | `String` | not documented |
| `sortDate` | `String` | not documented |
| `collectionName` | `String` | not documented |
| `episodeNumber` | `String` | not documented |
| `tagging` | `Tagging` | not documented |
| `created` | `String` | not documented |
| `changed` | `String` | not documented |
| `_id` | `MongoID!` | not documented |

**Field-dependent cache time**

The response is stored for the lowest time among the fields you select. Numbers are the defaults with no environment overrides set.

| If your selection includes | Whole-response cache time | Why |
| --- | --- | --- |
| Only `__typename` and scalar fields of `Video` | 30 s | The `Video` type carries `CACHE_TTL_MAP.LEGACY_DEFAULT_TTL`.[](source:video-type-hint) |
| A request that carries `x-cms-auth` | Not read from or written to the response cache | Internal requests skip the whole-response cache.[](source:idx-plugins) |
| A response that contains a GraphQL error | Not stored | The response cache stores only error-free responses (Apollo plugin behavior). |

**Cache key and other layers**

- Per-entity Redis cache: whether this root resolver reads the loader caches is not verified. Entity hydration and nested loader fields use the TTLs in [Cache model](block:cache-model).
- Early removal: none specific to this query. The entry expires by TTL unless a broader opt-in path applies (see [Cache model](block:cache-model)).

## getVideoByCmsId {#q-get-video-by-cms-id span=12}

[Back to the query index](block:queries-index) · Group: Videos (Video type) · Backed by `VideoTC.getResolver('findByCmsId')`.[](source:query-roots)

Looks up a Video by its CMS id. The schema also accepts limit and skip here; their effect on a single result is not documented.

**Required inputs**

| Input | Type | Description |
| --- | --- | --- |
| `tenant` | `Tenant!` | not documented. Values: `aewGame`, `bleacherReport`, `estadioArgentina`, `estadioBrazil`, `estadioChile`, `ncaa`. |

**Optional inputs**

| Input | Type | Description |
| --- | --- | --- |
| `cmsId` | `String` | not documented |
| `limit` | `Int`, default `25` | not documented |
| `skip` | `Int`, default `0` | not documented |
| `publishedOnly` | `Boolean`, default `true` | not documented |

**Return fields**

Returns `Video`, a federated entity ([Video entity page](block:e-video)). 20 fields. Nested object types are listed by name only; their own fields are not expanded on this page.

| Field | Type | Description |
| --- | --- | --- |
| `schemaVersion` | `String` | not documented |
| `tenant` | `String` | not documented |
| `uuid` | `String!` | not documented |
| `cmsId` | `String!` | not documented |
| `isPublished` | `Boolean` | not documented |
| `language` | `String` | not documented |
| `thumbnail` | `String` | not documented |
| `mediaId` | `String` | not documented |
| `title` | `String` | not documented |
| `headline` | `String` | not documented |
| `subHeadline` | `String` | not documented |
| `duration` | `String` | not documented |
| `cardLabel` | `String` | not documented |
| `sortDate` | `String` | not documented |
| `collectionName` | `String` | not documented |
| `episodeNumber` | `String` | not documented |
| `tagging` | `Tagging` | not documented |
| `created` | `String` | not documented |
| `changed` | `String` | not documented |
| `_id` | `MongoID!` | not documented |

**Field-dependent cache time**

The response is stored for the lowest time among the fields you select. Numbers are the defaults with no environment overrides set.

| If your selection includes | Whole-response cache time | Why |
| --- | --- | --- |
| Only `__typename` and scalar fields of `Video` | 30 s | The `Video` type carries `CACHE_TTL_MAP.LEGACY_DEFAULT_TTL`.[](source:video-type-hint) |
| A request that carries `x-cms-auth` | Not read from or written to the response cache | Internal requests skip the whole-response cache.[](source:idx-plugins) |
| A response that contains a GraphQL error | Not stored | The response cache stores only error-free responses (Apollo plugin behavior). |

**Cache key and other layers**

- Per-entity Redis cache: whether this root resolver reads the loader caches is not verified. Entity hydration and nested loader fields use the TTLs in [Cache model](block:cache-model).
- Early removal: none specific to this query. The entry expires by TTL unless a broader opt-in path applies (see [Cache model](block:cache-model)).

## getVideosByTeamId {#q-get-videos-by-team-id span=12}

[Back to the query index](block:queries-index) · Group: Videos (Video type) · Backed by `VideoTC.getResolver('findByCompetitorId')`.[](source:query-roots)

Returns Video documents for one SportRadar team (competitor) id.

**Required inputs**

| Input | Type | Description |
| --- | --- | --- |
| `tenant` | `Tenant!` | not documented. Values: `aewGame`, `bleacherReport`, `estadioArgentina`, `estadioBrazil`, `estadioChile`, `ncaa`. |

**Optional inputs**

| Input | Type | Description |
| --- | --- | --- |
| `teamId` | `String` | The expected value is the Sport Radar ID of the Team (ex. `sr:competitor:1234`). |
| `limit` | `Int`, default `25` | not documented |
| `order` | `String`, default `"desc"` | not documented |
| `skip` | `Int`, default `0` | not documented |
| `publishedOnly` | `Boolean`, default `true` | not documented |

**Return fields**

Returns a list of `Video`, a federated entity ([Video entity page](block:e-video)). 20 fields. Nested object types are listed by name only; their own fields are not expanded on this page.

| Field | Type | Description |
| --- | --- | --- |
| `schemaVersion` | `String` | not documented |
| `tenant` | `String` | not documented |
| `uuid` | `String!` | not documented |
| `cmsId` | `String!` | not documented |
| `isPublished` | `Boolean` | not documented |
| `language` | `String` | not documented |
| `thumbnail` | `String` | not documented |
| `mediaId` | `String` | not documented |
| `title` | `String` | not documented |
| `headline` | `String` | not documented |
| `subHeadline` | `String` | not documented |
| `duration` | `String` | not documented |
| `cardLabel` | `String` | not documented |
| `sortDate` | `String` | not documented |
| `collectionName` | `String` | not documented |
| `episodeNumber` | `String` | not documented |
| `tagging` | `Tagging` | not documented |
| `created` | `String` | not documented |
| `changed` | `String` | not documented |
| `_id` | `MongoID!` | not documented |

**Field-dependent cache time**

The response is stored for the lowest time among the fields you select. Numbers are the defaults with no environment overrides set.

| If your selection includes | Whole-response cache time | Why |
| --- | --- | --- |
| Only `__typename` and scalar fields of `Video` | 30 s | The `Video` type carries `CACHE_TTL_MAP.LEGACY_DEFAULT_TTL`.[](source:video-type-hint) |
| A request that carries `x-cms-auth` | Not read from or written to the response cache | Internal requests skip the whole-response cache.[](source:idx-plugins) |
| A response that contains a GraphQL error | Not stored | The response cache stores only error-free responses (Apollo plugin behavior). |

**Cache key and other layers**

- Per-entity Redis cache: whether this root resolver reads the loader caches is not verified. Entity hydration and nested loader fields use the TTLs in [Cache model](block:cache-model).
- Early removal: none specific to this query. The entry expires by TTL unless a broader opt-in path applies (see [Cache model](block:cache-model)).

## getPageByUri {#q-get-page-by-uri span=12}

[Back to the query index](block:queries-index) · Group: Pages, playlists, menus, taxonomy and config · Backed by `PageTC.getResolver('findByUri')`.[](source:query-roots)

Looks up one Page by its uri. The optional componentFilters input filters the components on the page.

**Required inputs**

| Input | Type | Description |
| --- | --- | --- |
| `uri` | `String!` | not documented |
| `tenant` | `Tenant!` | not documented. Values: `aewGame`, `bleacherReport`, `estadioArgentina`, `estadioBrazil`, `estadioChile`, `ncaa`. |

**Optional inputs**

| Input | Type | Description |
| --- | --- | --- |
| `componentFilters` | `PageComponentFiltersInput` | not documented |
| `publishedOnly` | `Boolean`, default `true` | not documented |

Fields of `PageComponentFiltersInput`. No field is required inside this object.

| Field | Type | Description |
| --- | --- | --- |
| `team` | `String` | Filter Page Components by a User's favorite Team. Value passed should be sportradar_id (ex. `sr:competitor:1234`) |

**Return fields**

Returns `Page`, a federated entity ([Page entity page](block:e-page)). 17 fields. Nested object types are listed by name only; their own fields are not expanded on this page.

| Field | Type | Description |
| --- | --- | --- |
| `schemaVersion` | `String` | not documented |
| `tenant` | `String` | not documented |
| `uuid` | `String!` | not documented |
| `cmsId` | `String!` | not documented |
| `isPublished` | `Boolean` | not documented |
| `language` | `String` | not documented |
| `type` | `String` | not documented |
| `uri` | `String!` | not documented |
| `title` | `String` | not documented |
| `headline` | `String` | not documented |
| `body` | `PageBody` | not documented |
| `created` | `String` | not documented |
| `changed` | `String` | not documented |
| `metatags` | `[PageMetatags]` | not documented |
| `components` | `[Component]` | not documented |
| `_id` | `MongoID!` | not documented |
| `componentsConnection` | `ComponentsConnection!` | not documented Arguments: `before: ComponentCursor`, `after: ComponentCursor`, `first: Int`, `last: Int`. |

**Field-dependent cache time**

The response is stored for the lowest time among the fields you select. Numbers are the defaults with no environment overrides set.

| If your selection includes | Whole-response cache time | Why |
| --- | --- | --- |
| Only `__typename` and scalar fields of `Page` | 30 s | The `Page` type carries `CACHE_TTL_MAP.LEGACY_DEFAULT_TTL`.[](source:page-hint) |
| A request that carries `x-cms-auth` | Not read from or written to the response cache | Internal requests skip the whole-response cache.[](source:idx-plugins) |
| A response that contains a GraphQL error | Not stored | The response cache stores only error-free responses (Apollo plugin behavior). |

**Cache key and other layers**

- Key data `experience=<value>` when the query text contains `groupingList`, `groupings`, `components` or `getChannelComponentBySemanticId`. Reachable here through `components`.[](source:key-experience)
- Per-entity Redis cache: whether this root resolver reads the loader caches is not verified. Entity hydration and nested loader fields use the TTLs in [Cache model](block:cache-model).
- Early removal: none specific to this query. The entry expires by TTL unless a broader opt-in path applies (see [Cache model](block:cache-model)).

## getAllPlaylists {#q-get-all-playlists span=12}

[Back to the query index](block:queries-index) · Group: Pages, playlists, menus, taxonomy and config · Backed by `PlaylistTC.getResolver('findMany')`.[](source:query-roots)

Returns every Playlist visible to the tenant.

**Required inputs**

| Input | Type | Description |
| --- | --- | --- |
| `tenant` | `Tenant!` | not documented. Values: `aewGame`, `bleacherReport`, `estadioArgentina`, `estadioBrazil`, `estadioChile`, `ncaa`. |

**Optional inputs**

| Input | Type | Description |
| --- | --- | --- |
| `publishedOnly` | `Boolean`, default `true` | not documented |

**Return fields**

Returns a list of `Playlist`. 14 fields. Nested object types are listed by name only; their own fields are not expanded on this page.

| Field | Type | Description |
| --- | --- | --- |
| `schemaVersion` | `String` | not documented |
| `tenant` | `String` | not documented |
| `uuid` | `String!` | not documented |
| `cmsId` | `String!` | not documented |
| `isPublished` | `Boolean` | not documented |
| `language` | `String` | not documented |
| `title` | `String` | not documented |
| `headline` | `String` | not documented |
| `type` | `String` | not documented |
| `created` | `String` | not documented |
| `changed` | `String` | not documented |
| `tagging` | `Tagging` | not documented |
| `media` | `[Media]` | not documented |
| `_id` | `MongoID!` | not documented |

**Field-dependent cache time**

The response is stored for the lowest time among the fields you select. Numbers are the defaults with no environment overrides set.

| If your selection includes | Whole-response cache time | Why |
| --- | --- | --- |
| Only `__typename` and scalar fields of `Playlist` | 30 s | The `Playlist` type carries `CACHE_TTL_MAP.LEGACY_DEFAULT_TTL`.[](source:playlist-hint) |
| A request that carries `x-cms-auth` | Not read from or written to the response cache | Internal requests skip the whole-response cache.[](source:idx-plugins) |
| A response that contains a GraphQL error | Not stored | The response cache stores only error-free responses (Apollo plugin behavior). |

**Cache key and other layers**

- Per-entity Redis cache: whether this root resolver reads the loader caches is not verified. Entity hydration and nested loader fields use the TTLs in [Cache model](block:cache-model).
- Early removal: none specific to this query. The entry expires by TTL unless a broader opt-in path applies (see [Cache model](block:cache-model)).

## getPlaylistById {#q-get-playlist-by-id span=12}

[Back to the query index](block:queries-index) · Group: Pages, playlists, menus, taxonomy and config · Backed by `PlaylistTC.getResolver('findOne')`.[](source:query-roots)

Looks up one Playlist by id.

**Required inputs**

| Input | Type | Description |
| --- | --- | --- |
| `tenant` | `Tenant!` | not documented. Values: `aewGame`, `bleacherReport`, `estadioArgentina`, `estadioBrazil`, `estadioChile`, `ncaa`. |

**Optional inputs**

| Input | Type | Description |
| --- | --- | --- |
| `id` | `String` | not documented |
| `publishedOnly` | `Boolean`, default `true` | not documented |

**Return fields**

Returns `Playlist`. 14 fields. Nested object types are listed by name only; their own fields are not expanded on this page.

| Field | Type | Description |
| --- | --- | --- |
| `schemaVersion` | `String` | not documented |
| `tenant` | `String` | not documented |
| `uuid` | `String!` | not documented |
| `cmsId` | `String!` | not documented |
| `isPublished` | `Boolean` | not documented |
| `language` | `String` | not documented |
| `title` | `String` | not documented |
| `headline` | `String` | not documented |
| `type` | `String` | not documented |
| `created` | `String` | not documented |
| `changed` | `String` | not documented |
| `tagging` | `Tagging` | not documented |
| `media` | `[Media]` | not documented |
| `_id` | `MongoID!` | not documented |

**Field-dependent cache time**

The response is stored for the lowest time among the fields you select. Numbers are the defaults with no environment overrides set.

| If your selection includes | Whole-response cache time | Why |
| --- | --- | --- |
| Only `__typename` and scalar fields of `Playlist` | 30 s | The `Playlist` type carries `CACHE_TTL_MAP.LEGACY_DEFAULT_TTL`.[](source:playlist-hint) |
| A request that carries `x-cms-auth` | Not read from or written to the response cache | Internal requests skip the whole-response cache.[](source:idx-plugins) |
| A response that contains a GraphQL error | Not stored | The response cache stores only error-free responses (Apollo plugin behavior). |

**Cache key and other layers**

- Per-entity Redis cache: whether this root resolver reads the loader caches is not verified. Entity hydration and nested loader fields use the TTLs in [Cache model](block:cache-model).
- Early removal: none specific to this query. The entry expires by TTL unless a broader opt-in path applies (see [Cache model](block:cache-model)).

## getPlaylistByCmsId {#q-get-playlist-by-cms-id span=12}

[Back to the query index](block:queries-index) · Group: Pages, playlists, menus, taxonomy and config · Backed by `PlaylistTC.getResolver('findByCmsId')`.[](source:query-roots)

Looks up one Playlist by its CMS id.

**Required inputs**

| Input | Type | Description |
| --- | --- | --- |
| `tenant` | `Tenant!` | not documented. Values: `aewGame`, `bleacherReport`, `estadioArgentina`, `estadioBrazil`, `estadioChile`, `ncaa`. |

**Optional inputs**

| Input | Type | Description |
| --- | --- | --- |
| `cmsId` | `String` | not documented |
| `publishedOnly` | `Boolean`, default `true` | not documented |

**Return fields**

Returns `Playlist`. 14 fields. Nested object types are listed by name only; their own fields are not expanded on this page.

| Field | Type | Description |
| --- | --- | --- |
| `schemaVersion` | `String` | not documented |
| `tenant` | `String` | not documented |
| `uuid` | `String!` | not documented |
| `cmsId` | `String!` | not documented |
| `isPublished` | `Boolean` | not documented |
| `language` | `String` | not documented |
| `title` | `String` | not documented |
| `headline` | `String` | not documented |
| `type` | `String` | not documented |
| `created` | `String` | not documented |
| `changed` | `String` | not documented |
| `tagging` | `Tagging` | not documented |
| `media` | `[Media]` | not documented |
| `_id` | `MongoID!` | not documented |

**Field-dependent cache time**

The response is stored for the lowest time among the fields you select. Numbers are the defaults with no environment overrides set.

| If your selection includes | Whole-response cache time | Why |
| --- | --- | --- |
| Only `__typename` and scalar fields of `Playlist` | 30 s | The `Playlist` type carries `CACHE_TTL_MAP.LEGACY_DEFAULT_TTL`.[](source:playlist-hint) |
| A request that carries `x-cms-auth` | Not read from or written to the response cache | Internal requests skip the whole-response cache.[](source:idx-plugins) |
| A response that contains a GraphQL error | Not stored | The response cache stores only error-free responses (Apollo plugin behavior). |

**Cache key and other layers**

- Per-entity Redis cache: whether this root resolver reads the loader caches is not verified. Entity hydration and nested loader fields use the TTLs in [Cache model](block:cache-model).
- Early removal: none specific to this query. The entry expires by TTL unless a broader opt-in path applies (see [Cache model](block:cache-model)).

## getPlaylistByEventId {#q-get-playlist-by-event-id span=12}

[Back to the query index](block:queries-index) · Group: Pages, playlists, menus, taxonomy and config · Backed by `PlaylistTC.getResolver('findByEventId')`.[](source:query-roots)

Looks up the Playlist for one event id.

**Required inputs**

| Input | Type | Description |
| --- | --- | --- |
| `tenant` | `Tenant!` | not documented. Values: `aewGame`, `bleacherReport`, `estadioArgentina`, `estadioBrazil`, `estadioChile`, `ncaa`. |

**Optional inputs**

| Input | Type | Description |
| --- | --- | --- |
| `eventId` | `String` | The expected value is the Sport Radar ID of the Event (ex. `sr:match:123`). NOT the LET ID. |
| `publishedOnly` | `Boolean`, default `true` | not documented |

**Return fields**

Returns `Playlist`. 14 fields. Nested object types are listed by name only; their own fields are not expanded on this page.

| Field | Type | Description |
| --- | --- | --- |
| `schemaVersion` | `String` | not documented |
| `tenant` | `String` | not documented |
| `uuid` | `String!` | not documented |
| `cmsId` | `String!` | not documented |
| `isPublished` | `Boolean` | not documented |
| `language` | `String` | not documented |
| `title` | `String` | not documented |
| `headline` | `String` | not documented |
| `type` | `String` | not documented |
| `created` | `String` | not documented |
| `changed` | `String` | not documented |
| `tagging` | `Tagging` | not documented |
| `media` | `[Media]` | not documented |
| `_id` | `MongoID!` | not documented |

**Field-dependent cache time**

The response is stored for the lowest time among the fields you select. Numbers are the defaults with no environment overrides set.

| If your selection includes | Whole-response cache time | Why |
| --- | --- | --- |
| Only `__typename` and scalar fields of `Playlist` | 30 s | The `Playlist` type carries `CACHE_TTL_MAP.LEGACY_DEFAULT_TTL`.[](source:playlist-hint) |
| A request that carries `x-cms-auth` | Not read from or written to the response cache | Internal requests skip the whole-response cache.[](source:idx-plugins) |
| A response that contains a GraphQL error | Not stored | The response cache stores only error-free responses (Apollo plugin behavior). |

**Cache key and other layers**

- Per-entity Redis cache: whether this root resolver reads the loader caches is not verified. Entity hydration and nested loader fields use the TTLs in [Cache model](block:cache-model).
- Early removal: none specific to this query. The entry expires by TTL unless a broader opt-in path applies (see [Cache model](block:cache-model)).

## getTaxonomyByIdAndType {#q-get-taxonomy-by-id-and-type span=12}

[Back to the query index](block:queries-index) · Group: Pages, playlists, menus, taxonomy and config · Backed by `TaxonomyTermTC.getResolver('findByIdAndType')`.[](source:query-roots)

Looks up one TaxonomyTerm by id and taxonomy type. Both are required.

**Required inputs**

| Input | Type | Description |
| --- | --- | --- |
| `id` | `String!` | not documented |
| `type` | `TaxonomyType!` | not documented. Values: `seriesTaxonomy`, `showTaxonomy`. |
| `tenant` | `Tenant!` | not documented. Values: `aewGame`, `bleacherReport`, `estadioArgentina`, `estadioBrazil`, `estadioChile`, `ncaa`. |

**Optional inputs**

| Input | Type | Description |
| --- | --- | --- |
| `publishedOnly` | `Boolean`, default `true` | not documented |

**Return fields**

Returns `TaxonomyTerm`. 18 fields. Nested object types are listed by name only; their own fields are not expanded on this page.

| Field | Type | Description |
| --- | --- | --- |
| `schemaVersion` | `String` | not documented |
| `tenant` | `String` | not documented |
| `uuid` | `String!` | not documented |
| `cmsId` | `String!` | not documented |
| `isPublished` | `Boolean` | not documented |
| `language` | `String` | not documented |
| `type` | `String` | not documented |
| `id` | `String!` | not documented |
| `parentId` | `String` | not documented |
| `name` | `String` | not documented |
| `description` | `String` | not documented |
| `created` | `String` | not documented |
| `changed` | `String` | not documented |
| `sportsRadarId` | `String` | not documented |
| `tournamentId` | `String` | not documented |
| `year` | `String` | not documented |
| `image` | `Image` | not documented |
| `_id` | `MongoID!` | not documented |

**Field-dependent cache time**

The response is stored for the lowest time among the fields you select. Numbers are the defaults with no environment overrides set.

| If your selection includes | Whole-response cache time | Why |
| --- | --- | --- |
| Only `__typename` and scalar fields of `TaxonomyTerm` | 30 s | The `TaxonomyTerm` type carries `CACHE_TTL_MAP.LEGACY_DEFAULT_TTL`.[](source:taxonomy-hint) |
| A request that carries `x-cms-auth` | Not read from or written to the response cache | Internal requests skip the whole-response cache.[](source:idx-plugins) |
| A response that contains a GraphQL error | Not stored | The response cache stores only error-free responses (Apollo plugin behavior). |

**Cache key and other layers**

- Per-entity Redis cache: whether this root resolver reads the loader caches is not verified. Entity hydration and nested loader fields use the TTLs in [Cache model](block:cache-model).
- Early removal: none specific to this query. The entry expires by TTL unless a broader opt-in path applies (see [Cache model](block:cache-model)).

## getAllMenus {#q-get-all-menus span=12}

[Back to the query index](block:queries-index) · Group: Pages, playlists, menus, taxonomy and config · Backed by `MenuTC.getResolver('findMany')`.[](source:query-roots)

Returns every Menu visible to the tenant.

**Required inputs**

| Input | Type | Description |
| --- | --- | --- |
| `tenant` | `Tenant!` | not documented. Values: `aewGame`, `bleacherReport`, `estadioArgentina`, `estadioBrazil`, `estadioChile`, `ncaa`. |

**Optional inputs**

| Input | Type | Description |
| --- | --- | --- |
| `publishedOnly` | `Boolean`, default `true` | not documented |

**Return fields**

Returns a list of `Menu`. 10 fields. Nested object types are listed by name only; their own fields are not expanded on this page.

| Field | Type | Description |
| --- | --- | --- |
| `schemaVersion` | `String!` | not documented |
| `tenant` | `String!` | not documented |
| `uuid` | `String` | not documented |
| `cmsId` | `String` | not documented |
| `isPublished` | `Boolean` | not documented |
| `language` | `String!` | not documented |
| `id` | `String!` | not documented |
| `title` | `String!` | not documented |
| `links` | `[MenuLinks]` | not documented |
| `_id` | `MongoID!` | not documented |

**Field-dependent cache time**

The response is stored for the lowest time among the fields you select. Numbers are the defaults with no environment overrides set.

| If your selection includes | Whole-response cache time | Why |
| --- | --- | --- |
| Only `__typename` and scalar fields of `Menu` | 30 s | The `Menu` type carries `CACHE_TTL_MAP.LEGACY_DEFAULT_TTL`.[](source:menu-hint) |
| A request that carries `x-cms-auth` | Not read from or written to the response cache | Internal requests skip the whole-response cache.[](source:idx-plugins) |
| A response that contains a GraphQL error | Not stored | The response cache stores only error-free responses (Apollo plugin behavior). |

**Cache key and other layers**

- Per-entity Redis cache: whether this root resolver reads the loader caches is not verified. Entity hydration and nested loader fields use the TTLs in [Cache model](block:cache-model).
- Early removal: none specific to this query. The entry expires by TTL unless a broader opt-in path applies (see [Cache model](block:cache-model)).

## getMenuById {#q-get-menu-by-id span=12}

[Back to the query index](block:queries-index) · Group: Pages, playlists, menus, taxonomy and config · Backed by `MenuTC.getResolver('findById')`.[](source:query-roots)

Looks up one Menu by its text id, such as main or footer.

**Required inputs**

| Input | Type | Description |
| --- | --- | --- |
| `tenant` | `Tenant!` | not documented. Values: `aewGame`, `bleacherReport`, `estadioArgentina`, `estadioBrazil`, `estadioChile`, `ncaa`. |

**Optional inputs**

| Input | Type | Description |
| --- | --- | --- |
| `id` | `String` | The text ID of the Menu. This is an ID such as `main` or `footer`. |
| `publishedOnly` | `Boolean`, default `true` | not documented |

**Return fields**

Returns `Menu`. 10 fields. Nested object types are listed by name only; their own fields are not expanded on this page.

| Field | Type | Description |
| --- | --- | --- |
| `schemaVersion` | `String!` | not documented |
| `tenant` | `String!` | not documented |
| `uuid` | `String` | not documented |
| `cmsId` | `String` | not documented |
| `isPublished` | `Boolean` | not documented |
| `language` | `String!` | not documented |
| `id` | `String!` | not documented |
| `title` | `String!` | not documented |
| `links` | `[MenuLinks]` | not documented |
| `_id` | `MongoID!` | not documented |

**Field-dependent cache time**

The response is stored for the lowest time among the fields you select. Numbers are the defaults with no environment overrides set.

| If your selection includes | Whole-response cache time | Why |
| --- | --- | --- |
| Only `__typename` and scalar fields of `Menu` | 30 s | The `Menu` type carries `CACHE_TTL_MAP.LEGACY_DEFAULT_TTL`.[](source:menu-hint) |
| A request that carries `x-cms-auth` | Not read from or written to the response cache | Internal requests skip the whole-response cache.[](source:idx-plugins) |
| A response that contains a GraphQL error | Not stored | The response cache stores only error-free responses (Apollo plugin behavior). |

**Cache key and other layers**

- Per-entity Redis cache: whether this root resolver reads the loader caches is not verified. Entity hydration and nested loader fields use the TTLs in [Cache model](block:cache-model).
- Early removal: none specific to this query. The entry expires by TTL unless a broader opt-in path applies (see [Cache model](block:cache-model)).

## getConfigJsonByUri {#q-get-config-json-by-uri span=12}

[Back to the query index](block:queries-index) · Group: Pages, playlists, menus, taxonomy and config · Backed by `ConfigJsonTC.getResolver('findByUri')`.[](source:query-roots)

Looks up one ConfigJson document by uri. The uri is required.

**Required inputs**

| Input | Type | Description |
| --- | --- | --- |
| `uri` | `String!` | not documented |
| `tenant` | `Tenant!` | not documented. Values: `aewGame`, `bleacherReport`, `estadioArgentina`, `estadioBrazil`, `estadioChile`, `ncaa`. |

**Optional inputs**

| Input | Type | Description |
| --- | --- | --- |
| `publishedOnly` | `Boolean`, default `true` | not documented |

**Return fields**

Returns `ConfigJson`, a federated entity ([ConfigJson entity page](block:e-config-json)). 12 fields. Nested object types are listed by name only; their own fields are not expanded on this page.

| Field | Type | Description |
| --- | --- | --- |
| `schemaVersion` | `String` | not documented |
| `tenant` | `String` | not documented |
| `uuid` | `String!` | not documented |
| `cmsId` | `String!` | not documented |
| `isPublished` | `Boolean` | not documented |
| `language` | `String` | not documented |
| `title` | `String` | not documented |
| `created` | `String` | not documented |
| `changed` | `String` | not documented |
| `uri` | `String!` | not documented |
| `jsonBlob` | `String` | not documented |
| `_id` | `MongoID!` | not documented |

**Field-dependent cache time**

The response is stored for the lowest time among the fields you select. Numbers are the defaults with no environment overrides set.

| If your selection includes | Whole-response cache time | Why |
| --- | --- | --- |
| Only `__typename` and scalar fields of `ConfigJson` | 30 s | The `ConfigJson` type carries `CACHE_TTL_MAP.LEGACY_DEFAULT_TTL`.[](source:config-hint) |
| A request that carries `x-cms-auth` | Not read from or written to the response cache | Internal requests skip the whole-response cache.[](source:idx-plugins) |
| A response that contains a GraphQL error | Not stored | The response cache stores only error-free responses (Apollo plugin behavior). |

**Cache key and other layers**

- Per-entity Redis cache: whether this root resolver reads the loader caches is not verified. Entity hydration and nested loader fields use the TTLs in [Cache model](block:cache-model).
- Early removal: none specific to this query. The entry expires by TTL unless a broader opt-in path applies (see [Cache model](block:cache-model)).

## getTagByForeignId {#q-get-tag-by-foreign-id span=12}

[Back to the query index](block:queries-index) · Group: Tags · Backed by `TagV2TC.getResolver('findByForeignId')`.[](source:query-roots)

Looks up one TagV2 by a foreign id.

**Required inputs**

| Input | Type | Description |
| --- | --- | --- |
| `foreignId` | `String!` | The foreign ID to look up matching tags |
| `tenant` | `Tenant!` | not documented. Values: `aewGame`, `bleacherReport`, `estadioArgentina`, `estadioBrazil`, `estadioChile`, `ncaa`. |

**Optional inputs**

| Input | Type | Description |
| --- | --- | --- |
| `publishedOnly` | `Boolean`, default `true` | not documented |

**Return fields**

Returns `TagV2`, a federated entity ([TagV2 entity page](block:e-tag-v2)). 47 fields. Nested object types are listed by name only; their own fields are not expanded on this page.

| Field | Type | Description |
| --- | --- | --- |
| `schemaVersion` | `String` | not documented |
| `isDeleted` | `Boolean` | not documented |
| `tenant` | `String` | not documented |
| `uuid` | `String!` | not documented |
| `cmsId` | `String` | not documented |
| `foreignId` | `String` | not documented |
| `isPublished` | `Boolean` | not documented |
| `language` | `String` | not documented |
| `slug` | `String!` | not documented |
| `type` | `TagTypeV2` | not documented. 14 values (`Conference`, `Creator`, `Division`, `Editor`, `Editorial`, `Event` and more). |
| `displayName` | `String` | not documented |
| `description` | `String` | not documented |
| `shortName` | `String` | not documented |
| `abbreviation` | `String` | not documented |
| `eyebrow` | `String` | not documented |
| `ticketLink` | `String` | not documented |
| `isChannel` | `Boolean` | not documented |
| `isFeatured` | `Boolean` | not documented |
| `gameStatus` | `String` | not documented |
| `channelState` | `EnumTagV2ChannelState` | not documented. Values: `PreGame`, `LiveGame`, `PostGame`, `Standard`. |
| `logo` | `Image` | not documented |
| `followingMetadata` | `FollowingMetadata` | not documented |
| `startTime` | `Date` | not documented |
| `endTime` | `Date` | not documented |
| `changed` | `String` | not documented |
| `updatedAt` | `Date` | not documented |
| `root` | `TagV2` | not documented |
| `parent` | `TagV2` | not documented |
| `parents` | `[TagV2]` | not documented |
| `children` | `[TagV2]` | not documented |
| `colorPrimary` | `String` | not documented |
| `colorSecondary` | `String` | not documented |
| `isVisibleContentTool` | `Boolean` | not documented |
| `isVisibleProgrammingTool` | `Boolean` | not documented |
| `creatorTier` | `CreatorTier` | not documented. Values: `Platinum`, `Gold`, `Silver`, `Bronze`. |
| `tagline` | `String` | not documented |
| `tagline2` | `String` | not documented |
| `sortBy` | `String` | not documented |
| `excludeFromMenus` | `Boolean` | not documented |
| `gameEventId` | `String` | not documented |
| `hideFromApp` | `Boolean` | not documented |
| `_id` | `MongoID!` | not documented |
| `hash` | `String` | not documented |
| `watchInfo` | `[WatchInfo]` | not documented Arguments: `providerName: String`. |
| `menu` | `Menu` | not documented |
| `locationRelatedTags` | `[TagV2]` | not documented |
| `supportedSemanticIDs` | `[SemanticID!]` | Section IDs the tag's channel supports (top-level + nested grouping components). Null = lookup failed (treat as allow); empty = no channel/sections. 90 values (`StatsGamecast`, `StatsScoreboard`, `StatsScorecard`, `StatsBetting`, `StatsVenue`, `StatsInjuryReport` and more). |

**Field-dependent cache time**

The response is stored for the lowest time among the fields you select. Numbers are the defaults with no environment overrides set.

| If your selection includes | Whole-response cache time | Why |
| --- | --- | --- |
| Only `__typename` and scalar fields of `TagV2` | 240 s | Neither the root field nor `TagV2` has a hint, so the 240 s plugin default applies.[](source:idx-plugins) |
| Selecting `menu` | 30 s | `TagV2.menu` returns `Menu`. The `Menu` type carries `CACHE_TTL_MAP.LEGACY_DEFAULT_TTL`.[](source:menu-hint) |
| A request that carries `x-cms-auth` | Not read from or written to the response cache | Internal requests skip the whole-response cache.[](source:idx-plugins) |
| A response that contains a GraphQL error | Not stored | The response cache stores only error-free responses (Apollo plugin behavior). |

**Cache key and other layers**

- Per-entity Redis cache: whether this root resolver reads the loader caches is not verified. Entity hydration and nested loader fields use the TTLs in [Cache model](block:cache-model).
- Early removal: none specific to this query. The entry expires by TTL unless a broader opt-in path applies (see [Cache model](block:cache-model)).

## getTagByForeignIds {#q-get-tag-by-foreign-ids span=12}

[Back to the query index](block:queries-index) · Group: Tags · Backed by `TagV2TC.getResolver('findByForeignIds')`.[](source:query-roots)

Looks up the TagV2 documents that match a list of foreign ids.

**Required inputs**

| Input | Type | Description |
| --- | --- | --- |
| `foreignIds` | `[String!]!` | A list of foreign IDs to look up matching tags |
| `tenant` | `Tenant!` | not documented. Values: `aewGame`, `bleacherReport`, `estadioArgentina`, `estadioBrazil`, `estadioChile`, `ncaa`. |

**Optional inputs**

| Input | Type | Description |
| --- | --- | --- |
| `publishedOnly` | `Boolean`, default `true` | not documented |

**Return fields**

Returns a list of `TagV2`, a federated entity ([TagV2 entity page](block:e-tag-v2)). 47 fields. Nested object types are listed by name only; their own fields are not expanded on this page.

| Field | Type | Description |
| --- | --- | --- |
| `schemaVersion` | `String` | not documented |
| `isDeleted` | `Boolean` | not documented |
| `tenant` | `String` | not documented |
| `uuid` | `String!` | not documented |
| `cmsId` | `String` | not documented |
| `foreignId` | `String` | not documented |
| `isPublished` | `Boolean` | not documented |
| `language` | `String` | not documented |
| `slug` | `String!` | not documented |
| `type` | `TagTypeV2` | not documented. 14 values (`Conference`, `Creator`, `Division`, `Editor`, `Editorial`, `Event` and more). |
| `displayName` | `String` | not documented |
| `description` | `String` | not documented |
| `shortName` | `String` | not documented |
| `abbreviation` | `String` | not documented |
| `eyebrow` | `String` | not documented |
| `ticketLink` | `String` | not documented |
| `isChannel` | `Boolean` | not documented |
| `isFeatured` | `Boolean` | not documented |
| `gameStatus` | `String` | not documented |
| `channelState` | `EnumTagV2ChannelState` | not documented. Values: `PreGame`, `LiveGame`, `PostGame`, `Standard`. |
| `logo` | `Image` | not documented |
| `followingMetadata` | `FollowingMetadata` | not documented |
| `startTime` | `Date` | not documented |
| `endTime` | `Date` | not documented |
| `changed` | `String` | not documented |
| `updatedAt` | `Date` | not documented |
| `root` | `TagV2` | not documented |
| `parent` | `TagV2` | not documented |
| `parents` | `[TagV2]` | not documented |
| `children` | `[TagV2]` | not documented |
| `colorPrimary` | `String` | not documented |
| `colorSecondary` | `String` | not documented |
| `isVisibleContentTool` | `Boolean` | not documented |
| `isVisibleProgrammingTool` | `Boolean` | not documented |
| `creatorTier` | `CreatorTier` | not documented. Values: `Platinum`, `Gold`, `Silver`, `Bronze`. |
| `tagline` | `String` | not documented |
| `tagline2` | `String` | not documented |
| `sortBy` | `String` | not documented |
| `excludeFromMenus` | `Boolean` | not documented |
| `gameEventId` | `String` | not documented |
| `hideFromApp` | `Boolean` | not documented |
| `_id` | `MongoID!` | not documented |
| `hash` | `String` | not documented |
| `watchInfo` | `[WatchInfo]` | not documented Arguments: `providerName: String`. |
| `menu` | `Menu` | not documented |
| `locationRelatedTags` | `[TagV2]` | not documented |
| `supportedSemanticIDs` | `[SemanticID!]` | Section IDs the tag's channel supports (top-level + nested grouping components). Null = lookup failed (treat as allow); empty = no channel/sections. 90 values (`StatsGamecast`, `StatsScoreboard`, `StatsScorecard`, `StatsBetting`, `StatsVenue`, `StatsInjuryReport` and more). |

**Field-dependent cache time**

The response is stored for the lowest time among the fields you select. Numbers are the defaults with no environment overrides set.

| If your selection includes | Whole-response cache time | Why |
| --- | --- | --- |
| Only `__typename` and scalar fields of `TagV2` | 240 s | Neither the root field nor `TagV2` has a hint, so the 240 s plugin default applies.[](source:idx-plugins) |
| Selecting `menu` | 30 s | `TagV2.menu` returns `Menu`. The `Menu` type carries `CACHE_TTL_MAP.LEGACY_DEFAULT_TTL`.[](source:menu-hint) |
| A request that carries `x-cms-auth` | Not read from or written to the response cache | Internal requests skip the whole-response cache.[](source:idx-plugins) |
| A response that contains a GraphQL error | Not stored | The response cache stores only error-free responses (Apollo plugin behavior). |

**Cache key and other layers**

- Per-entity Redis cache: whether this root resolver reads the loader caches is not verified. Entity hydration and nested loader fields use the TTLs in [Cache model](block:cache-model).
- Early removal: none specific to this query. The entry expires by TTL unless a broader opt-in path applies (see [Cache model](block:cache-model)).

## getTagByUUID {#q-get-tag-by-uuid span=12}

[Back to the query index](block:queries-index) · Group: Tags · Backed by `TagV2TC.getResolver('findByUUID')`.[](source:query-roots)

Looks up one TagV2 by UUID.

**Required inputs**

| Input | Type | Description |
| --- | --- | --- |
| `uuid` | `String!` | The UUID of the Tag |
| `tenant` | `Tenant!` | not documented. Values: `aewGame`, `bleacherReport`, `estadioArgentina`, `estadioBrazil`, `estadioChile`, `ncaa`. |

**Optional inputs**

| Input | Type | Description |
| --- | --- | --- |
| `publishedOnly` | `Boolean`, default `true` | not documented |

**Return fields**

Returns `TagV2`, a federated entity ([TagV2 entity page](block:e-tag-v2)). 47 fields. Nested object types are listed by name only; their own fields are not expanded on this page.

| Field | Type | Description |
| --- | --- | --- |
| `schemaVersion` | `String` | not documented |
| `isDeleted` | `Boolean` | not documented |
| `tenant` | `String` | not documented |
| `uuid` | `String!` | not documented |
| `cmsId` | `String` | not documented |
| `foreignId` | `String` | not documented |
| `isPublished` | `Boolean` | not documented |
| `language` | `String` | not documented |
| `slug` | `String!` | not documented |
| `type` | `TagTypeV2` | not documented. 14 values (`Conference`, `Creator`, `Division`, `Editor`, `Editorial`, `Event` and more). |
| `displayName` | `String` | not documented |
| `description` | `String` | not documented |
| `shortName` | `String` | not documented |
| `abbreviation` | `String` | not documented |
| `eyebrow` | `String` | not documented |
| `ticketLink` | `String` | not documented |
| `isChannel` | `Boolean` | not documented |
| `isFeatured` | `Boolean` | not documented |
| `gameStatus` | `String` | not documented |
| `channelState` | `EnumTagV2ChannelState` | not documented. Values: `PreGame`, `LiveGame`, `PostGame`, `Standard`. |
| `logo` | `Image` | not documented |
| `followingMetadata` | `FollowingMetadata` | not documented |
| `startTime` | `Date` | not documented |
| `endTime` | `Date` | not documented |
| `changed` | `String` | not documented |
| `updatedAt` | `Date` | not documented |
| `root` | `TagV2` | not documented |
| `parent` | `TagV2` | not documented |
| `parents` | `[TagV2]` | not documented |
| `children` | `[TagV2]` | not documented |
| `colorPrimary` | `String` | not documented |
| `colorSecondary` | `String` | not documented |
| `isVisibleContentTool` | `Boolean` | not documented |
| `isVisibleProgrammingTool` | `Boolean` | not documented |
| `creatorTier` | `CreatorTier` | not documented. Values: `Platinum`, `Gold`, `Silver`, `Bronze`. |
| `tagline` | `String` | not documented |
| `tagline2` | `String` | not documented |
| `sortBy` | `String` | not documented |
| `excludeFromMenus` | `Boolean` | not documented |
| `gameEventId` | `String` | not documented |
| `hideFromApp` | `Boolean` | not documented |
| `_id` | `MongoID!` | not documented |
| `hash` | `String` | not documented |
| `watchInfo` | `[WatchInfo]` | not documented Arguments: `providerName: String`. |
| `menu` | `Menu` | not documented |
| `locationRelatedTags` | `[TagV2]` | not documented |
| `supportedSemanticIDs` | `[SemanticID!]` | Section IDs the tag's channel supports (top-level + nested grouping components). Null = lookup failed (treat as allow); empty = no channel/sections. 90 values (`StatsGamecast`, `StatsScoreboard`, `StatsScorecard`, `StatsBetting`, `StatsVenue`, `StatsInjuryReport` and more). |

**Field-dependent cache time**

The response is stored for the lowest time among the fields you select. Numbers are the defaults with no environment overrides set.

| If your selection includes | Whole-response cache time | Why |
| --- | --- | --- |
| Only `__typename` and scalar fields of `TagV2` | 240 s | Neither the root field nor `TagV2` has a hint, so the 240 s plugin default applies.[](source:idx-plugins) |
| Selecting `menu` | 30 s | `TagV2.menu` returns `Menu`. The `Menu` type carries `CACHE_TTL_MAP.LEGACY_DEFAULT_TTL`.[](source:menu-hint) |
| A request that carries `x-cms-auth` | Not read from or written to the response cache | Internal requests skip the whole-response cache.[](source:idx-plugins) |
| A response that contains a GraphQL error | Not stored | The response cache stores only error-free responses (Apollo plugin behavior). |

**Cache key and other layers**

- Per-entity Redis cache: whether this root resolver reads the loader caches is not verified. Entity hydration and nested loader fields use the TTLs in [Cache model](block:cache-model).
- Early removal: none specific to this query. The entry expires by TTL unless a broader opt-in path applies (see [Cache model](block:cache-model)).

## getTagBySlugs {#q-get-tag-by-slugs span=12}

[Back to the query index](block:queries-index) · Group: Tags · Backed by `TagV2TC.getResolver('findManyBySlugs')`.[](source:query-roots)

Looks up the TagV2 documents that match a list of slugs.

**Required inputs**

| Input | Type | Description |
| --- | --- | --- |
| `slugs` | `[String!]!` | A list of slugs to lookup matching tags |
| `tenant` | `Tenant!` | not documented. Values: `aewGame`, `bleacherReport`, `estadioArgentina`, `estadioBrazil`, `estadioChile`, `ncaa`. |

**Optional inputs**

| Input | Type | Description |
| --- | --- | --- |
| `publishedOnly` | `Boolean`, default `true` | not documented |

**Return fields**

Returns a list of `TagV2`, a federated entity ([TagV2 entity page](block:e-tag-v2)). 47 fields. Nested object types are listed by name only; their own fields are not expanded on this page.

| Field | Type | Description |
| --- | --- | --- |
| `schemaVersion` | `String` | not documented |
| `isDeleted` | `Boolean` | not documented |
| `tenant` | `String` | not documented |
| `uuid` | `String!` | not documented |
| `cmsId` | `String` | not documented |
| `foreignId` | `String` | not documented |
| `isPublished` | `Boolean` | not documented |
| `language` | `String` | not documented |
| `slug` | `String!` | not documented |
| `type` | `TagTypeV2` | not documented. 14 values (`Conference`, `Creator`, `Division`, `Editor`, `Editorial`, `Event` and more). |
| `displayName` | `String` | not documented |
| `description` | `String` | not documented |
| `shortName` | `String` | not documented |
| `abbreviation` | `String` | not documented |
| `eyebrow` | `String` | not documented |
| `ticketLink` | `String` | not documented |
| `isChannel` | `Boolean` | not documented |
| `isFeatured` | `Boolean` | not documented |
| `gameStatus` | `String` | not documented |
| `channelState` | `EnumTagV2ChannelState` | not documented. Values: `PreGame`, `LiveGame`, `PostGame`, `Standard`. |
| `logo` | `Image` | not documented |
| `followingMetadata` | `FollowingMetadata` | not documented |
| `startTime` | `Date` | not documented |
| `endTime` | `Date` | not documented |
| `changed` | `String` | not documented |
| `updatedAt` | `Date` | not documented |
| `root` | `TagV2` | not documented |
| `parent` | `TagV2` | not documented |
| `parents` | `[TagV2]` | not documented |
| `children` | `[TagV2]` | not documented |
| `colorPrimary` | `String` | not documented |
| `colorSecondary` | `String` | not documented |
| `isVisibleContentTool` | `Boolean` | not documented |
| `isVisibleProgrammingTool` | `Boolean` | not documented |
| `creatorTier` | `CreatorTier` | not documented. Values: `Platinum`, `Gold`, `Silver`, `Bronze`. |
| `tagline` | `String` | not documented |
| `tagline2` | `String` | not documented |
| `sortBy` | `String` | not documented |
| `excludeFromMenus` | `Boolean` | not documented |
| `gameEventId` | `String` | not documented |
| `hideFromApp` | `Boolean` | not documented |
| `_id` | `MongoID!` | not documented |
| `hash` | `String` | not documented |
| `watchInfo` | `[WatchInfo]` | not documented Arguments: `providerName: String`. |
| `menu` | `Menu` | not documented |
| `locationRelatedTags` | `[TagV2]` | not documented |
| `supportedSemanticIDs` | `[SemanticID!]` | Section IDs the tag's channel supports (top-level + nested grouping components). Null = lookup failed (treat as allow); empty = no channel/sections. 90 values (`StatsGamecast`, `StatsScoreboard`, `StatsScorecard`, `StatsBetting`, `StatsVenue`, `StatsInjuryReport` and more). |

**Field-dependent cache time**

The response is stored for the lowest time among the fields you select. Numbers are the defaults with no environment overrides set.

| If your selection includes | Whole-response cache time | Why |
| --- | --- | --- |
| Only `__typename` and scalar fields of `TagV2` | 240 s | Neither the root field nor `TagV2` has a hint, so the 240 s plugin default applies.[](source:idx-plugins) |
| Selecting `menu` | 30 s | `TagV2.menu` returns `Menu`. The `Menu` type carries `CACHE_TTL_MAP.LEGACY_DEFAULT_TTL`.[](source:menu-hint) |
| A request that carries `x-cms-auth` | Not read from or written to the response cache | Internal requests skip the whole-response cache.[](source:idx-plugins) |
| A response that contains a GraphQL error | Not stored | The response cache stores only error-free responses (Apollo plugin behavior). |

**Cache key and other layers**

- Per-entity Redis cache: whether this root resolver reads the loader caches is not verified. Entity hydration and nested loader fields use the TTLs in [Cache model](block:cache-model).
- Early removal: none specific to this query. The entry expires by TTL unless a broader opt-in path applies (see [Cache model](block:cache-model)).

## tags {#q-tags span=12}

[Back to the query index](block:queries-index) · Group: Tags · Backed by `TagV2TC.getResolver('tags')`.[](source:query-roots)

Returns a TagV2Connection for a tagParams input (send exactly one of its fields), with optional pagination control.

**Required inputs**

| Input | Type | Description |
| --- | --- | --- |
| `tagParams` | `TagsQueryInput!` | not documented |
| `tenant` | `Tenant!` | not documented. Values: `aewGame`, `bleacherReport`, `estadioArgentina`, `estadioBrazil`, `estadioChile`, `ncaa`. |

**Optional inputs**

| Input | Type | Description |
| --- | --- | --- |
| `paginationControl` | `PaginationControlInput` | not documented |
| `publishedOnly` | `Boolean`, default `true` | not documented |

Fields of `TagsQueryInput`. Send exactly one field (the input is marked `@oneOf`).

| Field | Type | Description |
| --- | --- | --- |
| `uuids` | `[String!]` | not documented |
| `slugs` | `[String!]` | not documented |

Fields of `PaginationControlInput`. No field is required inside this object.

| Field | Type | Description |
| --- | --- | --- |
| `after` | `ComponentCursor` | not documented |
| `before` | `ComponentCursor` | not documented |
| `first` | `Int` | not documented |
| `last` | `Int` | not documented |

**Return fields**

Returns `TagV2Connection`. 3 fields. Nested object types are listed by name only; their own fields are not expanded on this page.

| Field | Type | Description |
| --- | --- | --- |
| `totalCount` | `Int!` | not documented |
| `edges` | `[TagV2Edge!]!` | not documented |
| `pageInfo` | `PageInfo!` | not documented |

**Field-dependent cache time**

The response is stored for the lowest time among the fields you select. Numbers are the defaults with no environment overrides set.

| If your selection includes | Whole-response cache time | Why |
| --- | --- | --- |
| Only `__typename` and scalar fields of `TagV2Connection` | 300 s | `tags` carries its own hint. `TAGS_QUERY_MAX_AGE` overrides the default of 300.[](source:tags-hint) |
| Any nested object field without a hint, for example `edges.node` | 240 s | The field returns a type with no hint, so Apollo applies the 240 s default and the response drops to 240 s.[](source:idx-plugins) |
| Selecting `edges.node.menu` | 30 s | `TagV2.menu` returns `Menu`. The `Menu` type carries `CACHE_TTL_MAP.LEGACY_DEFAULT_TTL`.[](source:menu-hint) |
| A request that carries `x-cms-auth` | Not read from or written to the response cache | Internal requests skip the whole-response cache.[](source:idx-plugins) |
| A response that contains a GraphQL error | Not stored | The response cache stores only error-free responses (Apollo plugin behavior). |

**Cache key and other layers**

- Per-entity Redis cache: whether this root resolver reads the loader caches is not verified. Entity hydration and nested loader fields use the TTLs in [Cache model](block:cache-model).
- Early removal: none specific to this query. The entry expires by TTL unless a broader opt-in path applies (see [Cache model](block:cache-model)).

## tagByType {#q-tag-by-type span=12}

[Back to the query index](block:queries-index) · Group: Tags · Backed by `TagV2TC.getResolver('tagByType')`.[](source:query-roots)

Returns a TagV2SearchConnection of tags of one type, with optional search parameters, sorting and paging.

**Required inputs**

| Input | Type | Description |
| --- | --- | --- |
| `type` | `TagTypeV2!` | Filter tags by their type field. 14 values (`Conference`, `Creator`, `Division`, `Editor`, `Editorial`, `Event` and more). |
| `tenant` | `Tenant!` | not documented. Values: `aewGame`, `bleacherReport`, `estadioArgentina`, `estadioBrazil`, `estadioChile`, `ncaa`. |

**Optional inputs**

| Input | Type | Description |
| --- | --- | --- |
| `searchParams` | `TagByTypeSearchParamsInput` | not documented |
| `sort` | `TagByTypeSortParamsInput` | not documented |
| `after` | `String` | not documented |
| `before` | `String` | not documented |
| `limit` | `Int` | not documented |
| `publishedOnly` | `Boolean`, default `true` | not documented |

Fields of `TagByTypeSearchParamsInput`. No field is required inside this object.

| Field | Type | Description |
| --- | --- | --- |
| `from` | `String` | Lower bound (inclusive) for filtering by the sortBy field |
| `to` | `String` | Upper bound (inclusive) for filtering by the sortBy field |

Fields of `TagByTypeSortParamsInput`. No field is required inside this object.

| Field | Type | Description |
| --- | --- | --- |
| `sortBy` | `ContentLibrarySortDirection` | Sort by the sortBy field. Values: `ASC`, `DESC`. |
| `displayName` | `ContentLibrarySortDirection` | Sort by tag displayName. Values: `ASC`, `DESC`. |
| `created` | `ContentLibrarySortDirection` | Sort by createdAt. Values: `ASC`, `DESC`. |
| `changed` | `ContentLibrarySortDirection` | Sort by updatedAt. Values: `ASC`, `DESC`. |

**Return fields**

Returns `TagV2SearchConnection`. 4 fields. Nested object types are listed by name only; their own fields are not expanded on this page.

| Field | Type | Description |
| --- | --- | --- |
| `totalFound` | `Int!` | Total number of items found by the search |
| `totalReturned` | `Int!` | Total number of items returned in this page |
| `edges` | `[TagV2SearchEdge!]!` | not documented |
| `pageInfo` | `PageInfo!` | not documented |

**Field-dependent cache time**

The response is stored for the lowest time among the fields you select. Numbers are the defaults with no environment overrides set.

| If your selection includes | Whole-response cache time | Why |
| --- | --- | --- |
| Only `__typename` and scalar fields of `TagV2SearchConnection` | 240 s | Neither the root field nor `TagV2SearchConnection` has a hint, so the 240 s plugin default applies.[](source:idx-plugins) |
| Selecting `edges.node.menu` | 30 s | `TagV2.menu` returns `Menu`. The `Menu` type carries `CACHE_TTL_MAP.LEGACY_DEFAULT_TTL`.[](source:menu-hint) |
| A request that carries `x-cms-auth` | Not read from or written to the response cache | Internal requests skip the whole-response cache.[](source:idx-plugins) |
| A response that contains a GraphQL error | Not stored | The response cache stores only error-free responses (Apollo plugin behavior). |

**Cache key and other layers**

- Per-entity Redis cache: whether this root resolver reads the loader caches is not verified. Entity hydration and nested loader fields use the TTLs in [Cache model](block:cache-model).
- Early removal: none specific to this query. The entry expires by TTL unless a broader opt-in path applies (see [Cache model](block:cache-model)).

## liveActivityRelatedTags {#q-live-activity-related-tags span=12}

[Back to the query index](block:queries-index) · Group: Tags · Backed by `liveActivityRelatedTagsResolver`.[](source:query-roots)

Returns the teams related to a tag, for a live activity. GAMECAST returns the teams in the game; RELATED returns every team in the tag league.

**Required inputs**

| Input | Type | Description |
| --- | --- | --- |
| `tagUuid` | `ID!` | GAMECAST: the GameCast tag UUID. RELATED: a Team, Conference, Division or League tag UUID. |
| `scope` | `LiveActivityRelatedTagsScope!` | GAMECAST returns the teams in the game; RELATED returns every team in the league of the tag. Values: `GAMECAST`, `RELATED`. |
| `tenant` | `Tenant!` | not documented. Values: `aewGame`, `bleacherReport`, `estadioArgentina`, `estadioBrazil`, `estadioChile`, `ncaa`. |

**Optional inputs**

| Input | Type | Description |
| --- | --- | --- |
| `publishedOnly` | `Boolean`, default `true` | not documented |

**Return fields**

Returns `LiveActivityRelatedTags`. 1 fields. Nested object types are listed by name only; their own fields are not expanded on this page.

| Field | Type | Description |
| --- | --- | --- |
| `tags` | `[TagV2!]!` | not documented |

**Field-dependent cache time**

The response is stored for the lowest time among the fields you select. Numbers are the defaults with no environment overrides set.

| If your selection includes | Whole-response cache time | Why |
| --- | --- | --- |
| Only `__typename` and scalar fields of `LiveActivityRelatedTags` | 300 s | `liveActivityRelatedTags` carries its own hint, the same `TAGS_QUERY_MAX_AGE` setting as `tags`.[](source:live-related-hint) |
| Any nested object field without a hint, for example `tags.followingMetadata` | 240 s | The field returns a type with no hint, so Apollo applies the 240 s default and the response drops to 240 s.[](source:idx-plugins) |
| Selecting `tags.menu` | 30 s | `TagV2.menu` returns `Menu`. The `Menu` type carries `CACHE_TTL_MAP.LEGACY_DEFAULT_TTL`.[](source:menu-hint) |
| A request that carries `x-cms-auth` | Not read from or written to the response cache | Internal requests skip the whole-response cache.[](source:idx-plugins) |
| A response that contains a GraphQL error | Not stored | The response cache stores only error-free responses (Apollo plugin behavior). |

**Cache key and other layers**

- Per-entity Redis cache: whether this root resolver reads the loader caches is not verified. Entity hydration and nested loader fields use the TTLs in [Cache model](block:cache-model).
- Early removal: none specific to this query. The entry expires by TTL unless a broader opt-in path applies (see [Cache model](block:cache-model)).

## getTagGroupByUUID {#q-get-tag-group-by-uuid span=12}

[Back to the query index](block:queries-index) · Group: Tag groups · Backed by `TagGroupTC.getResolver('findByUUID')`.[](source:query-roots)

Looks up one TagGroup by UUID.

**Required inputs**

| Input | Type | Description |
| --- | --- | --- |
| `uuid` | `String!` | The UUID of the Tag Group |
| `tenant` | `Tenant!` | not documented. Values: `aewGame`, `bleacherReport`, `estadioArgentina`, `estadioBrazil`, `estadioChile`, `ncaa`. |

**Optional inputs**

| Input | Type | Description |
| --- | --- | --- |
| `publishedOnly` | `Boolean`, default `true` | not documented |

**Return fields**

Returns `TagGroup`. 12 fields. Nested object types are listed by name only; their own fields are not expanded on this page.

| Field | Type | Description |
| --- | --- | --- |
| `schemaVersion` | `String` | not documented |
| `isDeleted` | `Boolean` | not documented |
| `tenant` | `String` | not documented |
| `uuid` | `String!` | not documented |
| `cmsId` | `String` | not documented |
| `isPublished` | `Boolean` | not documented |
| `language` | `String` | not documented |
| `slug` | `String!` | not documented |
| `displayName` | `String` | not documented |
| `children` | `[TagV2]` | not documented |
| `type` | `EnumTagGroupType!` | not documented. Values: `Suggested`, `Location`, `Programming`, `League`. |
| `_id` | `MongoID!` | not documented |

**Field-dependent cache time**

The response is stored for the lowest time among the fields you select. Numbers are the defaults with no environment overrides set.

| If your selection includes | Whole-response cache time | Why |
| --- | --- | --- |
| Only `__typename` and scalar fields of `TagGroup` | 240 s | Neither the root field nor `TagGroup` has a hint, so the 240 s plugin default applies.[](source:idx-plugins) |
| Selecting `children.menu` | 30 s | `TagV2.menu` returns `Menu`. The `Menu` type carries `CACHE_TTL_MAP.LEGACY_DEFAULT_TTL`.[](source:menu-hint) |
| A request that carries `x-cms-auth` | Not read from or written to the response cache | Internal requests skip the whole-response cache.[](source:idx-plugins) |
| A response that contains a GraphQL error | Not stored | The response cache stores only error-free responses (Apollo plugin behavior). |

**Cache key and other layers**

- Per-entity Redis cache: whether this root resolver reads the loader caches is not verified. Entity hydration and nested loader fields use the TTLs in [Cache model](block:cache-model).
- Early removal: none specific to this query. The entry expires by TTL unless a broader opt-in path applies (see [Cache model](block:cache-model)).

## getTagGroupsBySlugs {#q-get-tag-groups-by-slugs span=12}

[Back to the query index](block:queries-index) · Group: Tag groups · Backed by `TagGroupTC.getResolver('findManyBySlugs')`.[](source:query-roots)

Looks up the TagGroup documents that match a list of slugs.

**Required inputs**

| Input | Type | Description |
| --- | --- | --- |
| `slugs` | `[String!]!` | A list of slugs to lookup matching tag groups |
| `tenant` | `Tenant!` | not documented. Values: `aewGame`, `bleacherReport`, `estadioArgentina`, `estadioBrazil`, `estadioChile`, `ncaa`. |

**Optional inputs**

| Input | Type | Description |
| --- | --- | --- |
| `publishedOnly` | `Boolean`, default `true` | not documented |

**Return fields**

Returns a list of `TagGroup`. 12 fields. Nested object types are listed by name only; their own fields are not expanded on this page.

| Field | Type | Description |
| --- | --- | --- |
| `schemaVersion` | `String` | not documented |
| `isDeleted` | `Boolean` | not documented |
| `tenant` | `String` | not documented |
| `uuid` | `String!` | not documented |
| `cmsId` | `String` | not documented |
| `isPublished` | `Boolean` | not documented |
| `language` | `String` | not documented |
| `slug` | `String!` | not documented |
| `displayName` | `String` | not documented |
| `children` | `[TagV2]` | not documented |
| `type` | `EnumTagGroupType!` | not documented. Values: `Suggested`, `Location`, `Programming`, `League`. |
| `_id` | `MongoID!` | not documented |

**Field-dependent cache time**

The response is stored for the lowest time among the fields you select. Numbers are the defaults with no environment overrides set.

| If your selection includes | Whole-response cache time | Why |
| --- | --- | --- |
| Only `__typename` and scalar fields of `TagGroup` | 240 s | Neither the root field nor `TagGroup` has a hint, so the 240 s plugin default applies.[](source:idx-plugins) |
| Selecting `children.menu` | 30 s | `TagV2.menu` returns `Menu`. The `Menu` type carries `CACHE_TTL_MAP.LEGACY_DEFAULT_TTL`.[](source:menu-hint) |
| A request that carries `x-cms-auth` | Not read from or written to the response cache | Internal requests skip the whole-response cache.[](source:idx-plugins) |
| A response that contains a GraphQL error | Not stored | The response cache stores only error-free responses (Apollo plugin behavior). |

**Cache key and other layers**

- Per-entity Redis cache: whether this root resolver reads the loader caches is not verified. Entity hydration and nested loader fields use the TTLs in [Cache model](block:cache-model).
- Early removal: none specific to this query. The entry expires by TTL unless a broader opt-in path applies (see [Cache model](block:cache-model)).

## findTagGroup {#q-find-tag-group span=12}

[Back to the query index](block:queries-index) · Group: Tag groups · Backed by `TagGroupTC.getResolver('findTagGroup')`.[](source:query-roots)

Finds a TagGroup through a findTagGroupParams input (send exactly one of its fields).

**Required inputs**

| Input | Type | Description |
| --- | --- | --- |
| `findTagGroupParams` | `FindTagGroupInput!` | not documented |
| `tenant` | `Tenant!` | not documented. Values: `aewGame`, `bleacherReport`, `estadioArgentina`, `estadioBrazil`, `estadioChile`, `ncaa`. |

**Optional inputs**

| Input | Type | Description |
| --- | --- | --- |
| `publishedOnly` | `Boolean`, default `true` | not documented |

Fields of `FindTagGroupInput`. Send exactly one field (the input is marked `@oneOf`).

| Field | Type | Description |
| --- | --- | --- |
| `uuid` | `String` | not documented |
| `slug` | `String` | not documented |

**Return fields**

Returns `TagGroup`. 12 fields. Nested object types are listed by name only; their own fields are not expanded on this page.

| Field | Type | Description |
| --- | --- | --- |
| `schemaVersion` | `String` | not documented |
| `isDeleted` | `Boolean` | not documented |
| `tenant` | `String` | not documented |
| `uuid` | `String!` | not documented |
| `cmsId` | `String` | not documented |
| `isPublished` | `Boolean` | not documented |
| `language` | `String` | not documented |
| `slug` | `String!` | not documented |
| `displayName` | `String` | not documented |
| `children` | `[TagV2]` | not documented |
| `type` | `EnumTagGroupType!` | not documented. Values: `Suggested`, `Location`, `Programming`, `League`. |
| `_id` | `MongoID!` | not documented |

**Field-dependent cache time**

The response is stored for the lowest time among the fields you select. Numbers are the defaults with no environment overrides set.

| If your selection includes | Whole-response cache time | Why |
| --- | --- | --- |
| Only `__typename` and scalar fields of `TagGroup` | 240 s | Neither the root field nor `TagGroup` has a hint, so the 240 s plugin default applies.[](source:idx-plugins) |
| Selecting `children.menu` | 30 s | `TagV2.menu` returns `Menu`. The `Menu` type carries `CACHE_TTL_MAP.LEGACY_DEFAULT_TTL`.[](source:menu-hint) |
| A request that carries `x-cms-auth` | Not read from or written to the response cache | Internal requests skip the whole-response cache.[](source:idx-plugins) |
| A response that contains a GraphQL error | Not stored | The response cache stores only error-free responses (Apollo plugin behavior). |

**Cache key and other layers**

- Per-entity Redis cache: whether this root resolver reads the loader caches is not verified. Entity hydration and nested loader fields use the TTLs in [Cache model](block:cache-model).
- Early removal: none specific to this query. The entry expires by TTL unless a broader opt-in path applies (see [Cache model](block:cache-model)).

## getChannelByCmsId {#q-get-channel-by-cms-id span=12}

[Back to the query index](block:queries-index) · Group: Channels · Backed by `ChannelTC.getResolver('findByCmsId')`.[](source:query-roots)

Looks up one Channel by its CMS id.

**Required inputs**

| Input | Type | Description |
| --- | --- | --- |
| `tenant` | `Tenant!` | not documented. Values: `aewGame`, `bleacherReport`, `estadioArgentina`, `estadioBrazil`, `estadioChile`, `ncaa`. |

**Optional inputs**

| Input | Type | Description |
| --- | --- | --- |
| `cmsId` | `String` | not documented |
| `publishedOnly` | `Boolean`, default `true` | not documented |

**Return fields**

Returns `Channel`, a federated entity ([Channel entity page](block:e-channel)). 23 fields. Nested object types are listed by name only; their own fields are not expanded on this page.

| Field | Type | Description |
| --- | --- | --- |
| `schemaVersion` | `String` | not documented |
| `isDeleted` | `Boolean` | not documented |
| `tenant` | `String` | not documented |
| `uuid` | `String!` | not documented |
| `cmsId` | `String!` | not documented |
| `isPublished` | `Boolean` | not documented |
| `language` | `String` | not documented |
| `title` | `String` | not documented |
| `headline` | `String` | not documented |
| `type` | `ChannelType` | not documented. 16 values (`League`, `SmallTeam`, `PopularTeam`, `Interest`, `GameCast`, `Home` and more). |
| `tag` | `TagV2!` | not documented |
| `isTemplate` | `Boolean` | not documented |
| `created` | `String` | not documented |
| `changed` | `String` | not documented |
| `createdAt` | `Date` | not documented |
| `updatedAt` | `Date` | not documented |
| `metatags` | `[PageMetatags]` | not documented |
| `gameState` | `GameState` | not documented. Values: `PreGame`, `LiveGame`, `PostGame`, `Standard`. |
| `components` | `[ChannelComponent]!` | not documented |
| `groupings` | `[Grouping]` | not documented Arguments: `filter: String`. |
| `groupingList` | `[GroupingHeader]` | not documented |
| `programmingConfiguration` | `ChannelProgrammingConfiguration` | not documented |
| `_id` | `MongoID!` | not documented |

**Field-dependent cache time**

The response is stored for the lowest time among the fields you select. Numbers are the defaults with no environment overrides set.

| If your selection includes | Whole-response cache time | Why |
| --- | --- | --- |
| Only `__typename` and scalar fields of `Channel` | 30 s | The `Channel` type carries `CACHE_TTL_MAP.CHANNEL_MAX_AGE`.[](source:channel-type-hint) |
| A request that carries `x-cms-auth` | Not read from or written to the response cache | Internal requests skip the whole-response cache.[](source:idx-plugins) |
| A response that contains a GraphQL error | Not stored | The response cache stores only error-free responses (Apollo plugin behavior). |

**Cache key and other layers**

- Key data `experience=<value>` when the query text contains `groupingList`, `groupings`, `components` or `getChannelComponentBySemanticId`. Reachable here through `groupingList`, `groupings`, `components`.[](source:key-experience)
- Key data `dma=<code>` (`dma=none` without a DMA) when the query text contains `tagData`.[](source:key-dma)
- Per-entity Redis cache: whether this root resolver reads the loader caches is not verified. Entity hydration and nested loader fields use the TTLs in [Cache model](block:cache-model).
- Early removal: none specific to this query. The entry expires by TTL unless a broader opt-in path applies (see [Cache model](block:cache-model)).

## getChannelByTagUUID {#q-get-channel-by-tag-uuid span=12}

[Back to the query index](block:queries-index) · Group: Channels · Backed by `ChannelTC.getResolver('findByTagUUID')`.[](source:query-roots)

Looks up the Channel that belongs to a TagV2, by that tag UUID. The root field has its own hint, set by MAX_CHANNEL_DATA_CACHE_TTL.

**Required inputs**

| Input | Type | Description |
| --- | --- | --- |
| `tagUUID` | `String!` | The UUID of the Tag (TagV2) of the Channel |
| `tenant` | `Tenant!` | not documented. Values: `aewGame`, `bleacherReport`, `estadioArgentina`, `estadioBrazil`, `estadioChile`, `ncaa`. |

**Optional inputs**

| Input | Type | Description |
| --- | --- | --- |
| `publishedOnly` | `Boolean`, default `true` | not documented |

**Return fields**

Returns `Channel`, a federated entity ([Channel entity page](block:e-channel)). 23 fields. Nested object types are listed by name only; their own fields are not expanded on this page.

| Field | Type | Description |
| --- | --- | --- |
| `schemaVersion` | `String` | not documented |
| `isDeleted` | `Boolean` | not documented |
| `tenant` | `String` | not documented |
| `uuid` | `String!` | not documented |
| `cmsId` | `String!` | not documented |
| `isPublished` | `Boolean` | not documented |
| `language` | `String` | not documented |
| `title` | `String` | not documented |
| `headline` | `String` | not documented |
| `type` | `ChannelType` | not documented. 16 values (`League`, `SmallTeam`, `PopularTeam`, `Interest`, `GameCast`, `Home` and more). |
| `tag` | `TagV2!` | not documented |
| `isTemplate` | `Boolean` | not documented |
| `created` | `String` | not documented |
| `changed` | `String` | not documented |
| `createdAt` | `Date` | not documented |
| `updatedAt` | `Date` | not documented |
| `metatags` | `[PageMetatags]` | not documented |
| `gameState` | `GameState` | not documented. Values: `PreGame`, `LiveGame`, `PostGame`, `Standard`. |
| `components` | `[ChannelComponent]!` | not documented |
| `groupings` | `[Grouping]` | not documented Arguments: `filter: String`. |
| `groupingList` | `[GroupingHeader]` | not documented |
| `programmingConfiguration` | `ChannelProgrammingConfiguration` | not documented |
| `_id` | `MongoID!` | not documented |

**Field-dependent cache time**

The response is stored for the lowest time among the fields you select. Numbers are the defaults with no environment overrides set.

| If your selection includes | Whole-response cache time | Why |
| --- | --- | --- |
| Only `__typename` and scalar fields of `Channel` | 30 s | `getChannelByTagUUID` carries its own hint. `MAX_CHANNEL_DATA_CACHE_TTL` overrides the default of 30.[](source:channel-root-hint-a) |
| A request that carries `x-cms-auth` | Not read from or written to the response cache | Internal requests skip the whole-response cache.[](source:idx-plugins) |
| A response that contains a GraphQL error | Not stored | The response cache stores only error-free responses (Apollo plugin behavior). |

**Cache key and other layers**

- Key data `experience=<value>` when the query text contains `groupingList`, `groupings`, `components` or `getChannelComponentBySemanticId`. Reachable here through `groupingList`, `groupings`, `components`.[](source:key-experience)
- Key data `dma=<code>` (`dma=none` without a DMA) when the query text contains `tagData`.[](source:key-dma)
- Per-entity Redis cache: whether this root resolver reads the loader caches is not verified. Entity hydration and nested loader fields use the TTLs in [Cache model](block:cache-model).
- Early removal: none specific to this query. The entry expires by TTL unless a broader opt-in path applies (see [Cache model](block:cache-model)).

## getChannelByUUID {#q-get-channel-by-uuid span=12}

[Back to the query index](block:queries-index) · Group: Channels · Backed by `ChannelTC.getResolver('findByUUID')`.[](source:query-roots)

Looks up one Channel by UUID.

**Required inputs**

| Input | Type | Description |
| --- | --- | --- |
| `uuid` | `String!` | The UUID of the Channel |
| `tenant` | `Tenant!` | not documented. Values: `aewGame`, `bleacherReport`, `estadioArgentina`, `estadioBrazil`, `estadioChile`, `ncaa`. |

**Optional inputs**

| Input | Type | Description |
| --- | --- | --- |
| `publishedOnly` | `Boolean`, default `true` | not documented |

**Return fields**

Returns `Channel`, a federated entity ([Channel entity page](block:e-channel)). 23 fields. Nested object types are listed by name only; their own fields are not expanded on this page.

| Field | Type | Description |
| --- | --- | --- |
| `schemaVersion` | `String` | not documented |
| `isDeleted` | `Boolean` | not documented |
| `tenant` | `String` | not documented |
| `uuid` | `String!` | not documented |
| `cmsId` | `String!` | not documented |
| `isPublished` | `Boolean` | not documented |
| `language` | `String` | not documented |
| `title` | `String` | not documented |
| `headline` | `String` | not documented |
| `type` | `ChannelType` | not documented. 16 values (`League`, `SmallTeam`, `PopularTeam`, `Interest`, `GameCast`, `Home` and more). |
| `tag` | `TagV2!` | not documented |
| `isTemplate` | `Boolean` | not documented |
| `created` | `String` | not documented |
| `changed` | `String` | not documented |
| `createdAt` | `Date` | not documented |
| `updatedAt` | `Date` | not documented |
| `metatags` | `[PageMetatags]` | not documented |
| `gameState` | `GameState` | not documented. Values: `PreGame`, `LiveGame`, `PostGame`, `Standard`. |
| `components` | `[ChannelComponent]!` | not documented |
| `groupings` | `[Grouping]` | not documented Arguments: `filter: String`. |
| `groupingList` | `[GroupingHeader]` | not documented |
| `programmingConfiguration` | `ChannelProgrammingConfiguration` | not documented |
| `_id` | `MongoID!` | not documented |

**Field-dependent cache time**

The response is stored for the lowest time among the fields you select. Numbers are the defaults with no environment overrides set.

| If your selection includes | Whole-response cache time | Why |
| --- | --- | --- |
| Only `__typename` and scalar fields of `Channel` | 30 s | The `Channel` type carries `CACHE_TTL_MAP.CHANNEL_MAX_AGE`.[](source:channel-type-hint) |
| A request that carries `x-cms-auth` | Not read from or written to the response cache | Internal requests skip the whole-response cache.[](source:idx-plugins) |
| A response that contains a GraphQL error | Not stored | The response cache stores only error-free responses (Apollo plugin behavior). |

**Cache key and other layers**

- Key data `experience=<value>` when the query text contains `groupingList`, `groupings`, `components` or `getChannelComponentBySemanticId`. Reachable here through `groupingList`, `groupings`, `components`.[](source:key-experience)
- Key data `dma=<code>` (`dma=none` without a DMA) when the query text contains `tagData`.[](source:key-dma)
- Per-entity Redis cache: whether this root resolver reads the loader caches is not verified. Entity hydration and nested loader fields use the TTLs in [Cache model](block:cache-model).
- Early removal: none specific to this query. The entry expires by TTL unless a broader opt-in path applies (see [Cache model](block:cache-model)).

## getChannelBySlug {#q-get-channel-by-slug span=12}

[Back to the query index](block:queries-index) · Group: Channels · Backed by `ChannelTC.getResolver('findBySlug')`.[](source:query-roots)

Looks up the Channel for a TagV2 slug. The root field has its own hint, set by MAX_CHANNEL_DATA_CACHE_TTL.

**Required inputs**

| Input | Type | Description |
| --- | --- | --- |
| `slug` | `String!` | The slug of the Tag (TagV2) of the Channel |
| `tenant` | `Tenant!` | not documented. Values: `aewGame`, `bleacherReport`, `estadioArgentina`, `estadioBrazil`, `estadioChile`, `ncaa`. |

**Optional inputs**

| Input | Type | Description |
| --- | --- | --- |
| `publishedOnly` | `Boolean`, default `true` | not documented |

**Return fields**

Returns `Channel`, a federated entity ([Channel entity page](block:e-channel)). 23 fields. Nested object types are listed by name only; their own fields are not expanded on this page.

| Field | Type | Description |
| --- | --- | --- |
| `schemaVersion` | `String` | not documented |
| `isDeleted` | `Boolean` | not documented |
| `tenant` | `String` | not documented |
| `uuid` | `String!` | not documented |
| `cmsId` | `String!` | not documented |
| `isPublished` | `Boolean` | not documented |
| `language` | `String` | not documented |
| `title` | `String` | not documented |
| `headline` | `String` | not documented |
| `type` | `ChannelType` | not documented. 16 values (`League`, `SmallTeam`, `PopularTeam`, `Interest`, `GameCast`, `Home` and more). |
| `tag` | `TagV2!` | not documented |
| `isTemplate` | `Boolean` | not documented |
| `created` | `String` | not documented |
| `changed` | `String` | not documented |
| `createdAt` | `Date` | not documented |
| `updatedAt` | `Date` | not documented |
| `metatags` | `[PageMetatags]` | not documented |
| `gameState` | `GameState` | not documented. Values: `PreGame`, `LiveGame`, `PostGame`, `Standard`. |
| `components` | `[ChannelComponent]!` | not documented |
| `groupings` | `[Grouping]` | not documented Arguments: `filter: String`. |
| `groupingList` | `[GroupingHeader]` | not documented |
| `programmingConfiguration` | `ChannelProgrammingConfiguration` | not documented |
| `_id` | `MongoID!` | not documented |

**Field-dependent cache time**

The response is stored for the lowest time among the fields you select. Numbers are the defaults with no environment overrides set.

| If your selection includes | Whole-response cache time | Why |
| --- | --- | --- |
| Only `__typename` and scalar fields of `Channel` | 30 s | `getChannelBySlug` carries its own hint. `MAX_CHANNEL_DATA_CACHE_TTL` overrides the default of 30.[](source:channel-root-hint-b) |
| A request that carries `x-cms-auth` | Not read from or written to the response cache | Internal requests skip the whole-response cache.[](source:idx-plugins) |
| A response that contains a GraphQL error | Not stored | The response cache stores only error-free responses (Apollo plugin behavior). |

**Cache key and other layers**

- Key data `experience=<value>` when the query text contains `groupingList`, `groupings`, `components` or `getChannelComponentBySemanticId`. Reachable here through `groupingList`, `groupings`, `components`.[](source:key-experience)
- Key data `dma=<code>` (`dma=none` without a DMA) when the query text contains `tagData`.[](source:key-dma)
- Per-entity Redis cache: whether this root resolver reads the loader caches is not verified. Entity hydration and nested loader fields use the TTLs in [Cache model](block:cache-model).
- Early removal: none specific to this query. The entry expires by TTL unless a broader opt-in path applies (see [Cache model](block:cache-model)).

## getChannelComponentBySemanticId {#q-get-channel-component-by-semantic-id span=12}

[Back to the query index](block:queries-index) · Group: Channels · Backed by `getChannelComponentBySemanticIdResolver`.[](source:query-roots)

Looks up one ChannelComponent of a channel by its semantic id. Only a configured set of semantic ids is accepted. The accepted semantic ids come from `CHANNEL_COMPONENT_SUPPORTED_SEMANTIC_IDS`. If no valid id is configured, the code logs that the query rejects all requests.[](source:comp-ids)

**Required inputs**

| Input | Type | Description |
| --- | --- | --- |
| `channelUUID` | `String!` | The UUID of the Channel |
| `semanticID` | `SemanticID!` | The semantic ID of the ChannelComponent. Only a configured set of semantic IDs is supported; other values return a BAD_USER_INPUT error that lists the supported values. 90 values (`StatsGamecast`, `StatsScoreboard`, `StatsScorecard`, `StatsBetting`, `StatsVenue`, `StatsInjuryReport` and more). |
| `tenant` | `Tenant!` | not documented. Values: `aewGame`, `bleacherReport`, `estadioArgentina`, `estadioBrazil`, `estadioChile`, `ncaa`. |

**Optional inputs**

| Input | Type | Description |
| --- | --- | --- |
| `filter` | `String` | The groupHeader id string of the grouping to search. If omitted or unmatched, the default grouping is searched. Top level components are searched only when no grouping resolves, so a resolved grouping without the semanticID returns null |
| `publishedOnly` | `Boolean`, default `true` | not documented |

**Return fields**

Returns `ChannelComponent`, a federated entity ([ChannelComponent entity page](block:e-channel-component)). 18 fields. Nested object types are listed by name only; their own fields are not expanded on this page.

| Field | Type | Description |
| --- | --- | --- |
| `tagUUID` | `String` | not documented |
| `tagSlug` | `String` | not documented |
| `tagType` | `String` | not documented |
| `semanticID` | `SemanticID` | not documented. 90 values (`StatsGamecast`, `StatsScoreboard`, `StatsScorecard`, `StatsBetting`, `StatsVenue`, `StatsInjuryReport` and more). |
| `semanticType` | `SemanticType` | not documented. Values: `AdsData`, `ContentModuleData`, `StatsData`, `SocialData`, `StatsPlaceholder`, `TagData`, `UserData`, `AlertData`, `Default`, `RecommendationData`. |
| `isDomesticOnly` | `Boolean` | not documented |
| `weight` | `Int` | not documented |
| `headline` | `String` | not documented |
| `subheadline` | `String` | not documented |
| `description` | `String` | not documented |
| `uuid` | `String!` | not documented |
| `link` | `Link` | not documented |
| `images` | `[ImageWithStyle]` | not documented |
| `interlacingInterval` | `Int` | not documented |
| `displayTitle` | `String` | Used to display a component title such as "In Your Area" or "Recommended Sports & Leagues" |
| `tagData` | `[TagV2]` | not documented |
| `regionCacheKey` | `String` | The DMA (metro) code used to resolve region-specific data on this component, or null when no DMA code is available. Informational only: the response cache is partitioned by DMA for any query selecting tagData, whether or not this field is requested. Useful for confirming which market a cached response was built for. |
| `watchInfo` | `[WatchInfo]` | not documented Arguments: `providerName: String`. |

**Field-dependent cache time**

The response is stored for the lowest time among the fields you select. Numbers are the defaults with no environment overrides set.

| If your selection includes | Whole-response cache time | Why |
| --- | --- | --- |
| Only `__typename` and scalar fields of `ChannelComponent` | 300 s | `getChannelComponentBySemanticId` carries its own hint. `CHANNEL_COMPONENT_CACHE_TTL` overrides the default of 300.[](source:comp-ttl) |
| Any nested object field without a hint, for example `link` | 240 s | The field returns a type with no hint, so Apollo applies the 240 s default and the response drops to 240 s.[](source:idx-plugins) |
| Selecting `tagData.menu` | 30 s | `TagV2.menu` returns `Menu`. The `Menu` type carries `CACHE_TTL_MAP.LEGACY_DEFAULT_TTL`.[](source:menu-hint) |
| A request that carries `x-cms-auth` | Not read from or written to the response cache | Internal requests skip the whole-response cache.[](source:idx-plugins) |
| A response that contains a GraphQL error | Not stored | The response cache stores only error-free responses (Apollo plugin behavior). |

**Cache key and other layers**

- Key data `experience=<value>` when the query text contains `groupingList`, `groupings`, `components` or `getChannelComponentBySemanticId`. Reachable here through `getChannelComponentBySemanticId`.[](source:key-experience)
- Key data `dma=<code>` (`dma=none` without a DMA) when the query text contains `tagData`.[](source:key-dma)
- Per-entity Redis cache: whether this root resolver reads the loader caches is not verified. Entity hydration and nested loader fields use the TTLs in [Cache model](block:cache-model).
- Early removal: none specific to this query. The entry expires by TTL unless a broader opt-in path applies (see [Cache model](block:cache-model)).

## getAllVideosV2 {#q-get-all-videos-v2 span=12}

[Back to the query index](block:queries-index) · Group: VideoV2 · Backed by `VideoV2TC.getResolver('findMany')`.[](source:query-roots)

Returns a list of VideoV2 documents. Four optional filters narrow it: playable, contentType, videoType and tag.

**Required inputs**

| Input | Type | Description |
| --- | --- | --- |
| `tenant` | `Tenant!` | not documented. Values: `aewGame`, `bleacherReport`, `estadioArgentina`, `estadioBrazil`, `estadioChile`, `ncaa`. |

**Optional inputs**

| Input | Type | Description |
| --- | --- | --- |
| `playable` | `Boolean` | not documented |
| `contentType` | `VideoContentType` | not documented. Values: `CONTENT_TYPE_UNSPECIFIED`, `CONTENT_TYPE_VOD`, `CONTENT_TYPE_LIVE`, `CONTENT_TYPE_FULL_EVENT_REPLAY`, `CONTENT_TYPE_START_OVER`, `CONTENT_TYPE_ADVERTISEMENT`, `CONTENT_TYPE_CLIP`, `CONTENT_TYPE_QUICKVOD`. |
| `videoType` | `VideoType` | not documented. Values: `VIDEO_TYPE_CLIP`, `VIDEO_TYPE_EPISODE`, `VIDEO_TYPE_LIVE`, `VIDEO_TYPE_MOVIE`, `VIDEO_TYPE_PROMO`, `VIDEO_TYPE_STANDALONE`, `VIDEO_TYPE_STANDALONE_EVENT`, `VIDEO_TYPE_TRAILER`, `VIDEO_TYPE_UNSPECIFIED`. |
| `tag` | `String` | not documented |
| `publishedOnly` | `Boolean`, default `true` | not documented |

**Return fields**

Returns a list of `VideoV2`, a federated entity ([VideoV2 entity page](block:e-video-v2)). 32 fields. Nested object types are listed by name only; their own fields are not expanded on this page.

| Field | Type | Description |
| --- | --- | --- |
| `schemaVersion` | `String` | not documented |
| `isDeleted` | `Boolean` | not documented |
| `tenant` | `String` | not documented |
| `cmsId` | `String` | not documented |
| `uuid` | `String` | not documented |
| `eventId` | `String!` | not documented |
| `title` | `String` | not documented |
| `description` | `String` | not documented |
| `headline` | `String` | not documented |
| `subHeadline` | `String` | not documented |
| `isPublished` | `Boolean` | not documented |
| `playable` | `Boolean` | not documented |
| `durationSeconds` | `Float` | not documented |
| `height` | `Int` | not documented |
| `width` | `Int` | not documented |
| `contentType` | `VideoContentType` | not documented. Values: `CONTENT_TYPE_UNSPECIFIED`, `CONTENT_TYPE_VOD`, `CONTENT_TYPE_LIVE`, `CONTENT_TYPE_FULL_EVENT_REPLAY`, `CONTENT_TYPE_START_OVER`, `CONTENT_TYPE_ADVERTISEMENT`, `CONTENT_TYPE_CLIP`, `CONTENT_TYPE_QUICKVOD`. |
| `videoSource` | `String` | not documented |
| `videoType` | `VideoType` | not documented. Values: `VIDEO_TYPE_CLIP`, `VIDEO_TYPE_EPISODE`, `VIDEO_TYPE_LIVE`, `VIDEO_TYPE_MOVIE`, `VIDEO_TYPE_PROMO`, `VIDEO_TYPE_STANDALONE`, `VIDEO_TYPE_STANDALONE_EVENT`, `VIDEO_TYPE_TRAILER`, `VIDEO_TYPE_UNSPECIFIED`. |
| `videoState` | `VideoState` | not documented. Values: `UPCOMING`, `LIVE`, `ENDED`, `VOD`. |
| `isPtScheduled` | `Boolean` | not documented |
| `program` | `Program` | not documented |
| `offering` | `Offering` | not documented |
| `deliverableImage` | `Image` | not documented |
| `tags` | `[TagV2]` | not documented |
| `createdDateTime` | `String` | not documented |
| `lastModifiedDateTime` | `String` | not documented |
| `created` | `String` | not documented |
| `changed` | `String` | not documented |
| `createdAt` | `Date` | not documented |
| `updatedAt` | `Date` | not documented |
| `_id` | `MongoID!` | not documented |
| `hash` | `String` | not documented |

**Field-dependent cache time**

The response is stored for the lowest time among the fields you select. Numbers are the defaults with no environment overrides set.

| If your selection includes | Whole-response cache time | Why |
| --- | --- | --- |
| Only `__typename` and scalar fields of `VideoV2` | 30 s | The `VideoV2` type carries `CACHE_TTL_MAP.VIDEOV2_MAX_AGE`.[](source:videov2-hints) |
| Selecting `videoState` | 10 s | `VideoV2.videoState`: field hint `CACHE_TTL_MAP.VIDEOV2_VIDEO_STATE`.[](source:videov2-hints) |
| Selecting `offering.editId` | 10 s | `Offering.editId`: field hint `CACHE_TTL_MAP.VIDEOV2_OFFERING_EDIT_ID`.[](source:videov2-hints) |
| A request that carries `x-cms-auth` | Not read from or written to the response cache | Internal requests skip the whole-response cache.[](source:idx-plugins) |
| A response that contains a GraphQL error | Not stored | The response cache stores only error-free responses (Apollo plugin behavior). |

**Cache key and other layers**

- Marker `contentbrand` on the key when the query text contains `contentBrand`, `brand`, `Brand` or `ModuleMetaData`. That marker is what lets a ContentBrand change clear these responses.[](source:key-semantic)
- Per-entity Redis cache: whether this root resolver reads the loader caches is not verified. Entity hydration and nested loader fields use the TTLs in [Cache model](block:cache-model).
- Early removal: `POST /cache-invalidations` for `VIDEO_V2` clears the video entity key. The documented target is the entity cache; whether it also clears these whole responses is not documented.[](source:inv-video)
- Early removal: the ContentBrand change stream, only with `ENABLE_CACHE_INVALIDATION`, clears response-cache keys that end in `contentbrand`.[](source:inv-brand-apollo)

## getVideoV2ByCmsId {#q-get-video-v2-by-cms-id span=12}

[Back to the query index](block:queries-index) · Group: VideoV2 · Backed by `VideoV2TC.getResolver('findByCmsId')`.[](source:query-roots)

Looks up one VideoV2 by its CMS id.

**Required inputs**

| Input | Type | Description |
| --- | --- | --- |
| `tenant` | `Tenant!` | not documented. Values: `aewGame`, `bleacherReport`, `estadioArgentina`, `estadioBrazil`, `estadioChile`, `ncaa`. |

**Optional inputs**

| Input | Type | Description |
| --- | --- | --- |
| `cmsId` | `String` | not documented |
| `publishedOnly` | `Boolean`, default `true` | not documented |

**Return fields**

Returns `VideoV2`, a federated entity ([VideoV2 entity page](block:e-video-v2)). 32 fields. Nested object types are listed by name only; their own fields are not expanded on this page.

| Field | Type | Description |
| --- | --- | --- |
| `schemaVersion` | `String` | not documented |
| `isDeleted` | `Boolean` | not documented |
| `tenant` | `String` | not documented |
| `cmsId` | `String` | not documented |
| `uuid` | `String` | not documented |
| `eventId` | `String!` | not documented |
| `title` | `String` | not documented |
| `description` | `String` | not documented |
| `headline` | `String` | not documented |
| `subHeadline` | `String` | not documented |
| `isPublished` | `Boolean` | not documented |
| `playable` | `Boolean` | not documented |
| `durationSeconds` | `Float` | not documented |
| `height` | `Int` | not documented |
| `width` | `Int` | not documented |
| `contentType` | `VideoContentType` | not documented. Values: `CONTENT_TYPE_UNSPECIFIED`, `CONTENT_TYPE_VOD`, `CONTENT_TYPE_LIVE`, `CONTENT_TYPE_FULL_EVENT_REPLAY`, `CONTENT_TYPE_START_OVER`, `CONTENT_TYPE_ADVERTISEMENT`, `CONTENT_TYPE_CLIP`, `CONTENT_TYPE_QUICKVOD`. |
| `videoSource` | `String` | not documented |
| `videoType` | `VideoType` | not documented. Values: `VIDEO_TYPE_CLIP`, `VIDEO_TYPE_EPISODE`, `VIDEO_TYPE_LIVE`, `VIDEO_TYPE_MOVIE`, `VIDEO_TYPE_PROMO`, `VIDEO_TYPE_STANDALONE`, `VIDEO_TYPE_STANDALONE_EVENT`, `VIDEO_TYPE_TRAILER`, `VIDEO_TYPE_UNSPECIFIED`. |
| `videoState` | `VideoState` | not documented. Values: `UPCOMING`, `LIVE`, `ENDED`, `VOD`. |
| `isPtScheduled` | `Boolean` | not documented |
| `program` | `Program` | not documented |
| `offering` | `Offering` | not documented |
| `deliverableImage` | `Image` | not documented |
| `tags` | `[TagV2]` | not documented |
| `createdDateTime` | `String` | not documented |
| `lastModifiedDateTime` | `String` | not documented |
| `created` | `String` | not documented |
| `changed` | `String` | not documented |
| `createdAt` | `Date` | not documented |
| `updatedAt` | `Date` | not documented |
| `_id` | `MongoID!` | not documented |
| `hash` | `String` | not documented |

**Field-dependent cache time**

The response is stored for the lowest time among the fields you select. Numbers are the defaults with no environment overrides set.

| If your selection includes | Whole-response cache time | Why |
| --- | --- | --- |
| Only `__typename` and scalar fields of `VideoV2` | 30 s | The `VideoV2` type carries `CACHE_TTL_MAP.VIDEOV2_MAX_AGE`.[](source:videov2-hints) |
| Selecting `videoState` | 10 s | `VideoV2.videoState`: field hint `CACHE_TTL_MAP.VIDEOV2_VIDEO_STATE`.[](source:videov2-hints) |
| Selecting `offering.editId` | 10 s | `Offering.editId`: field hint `CACHE_TTL_MAP.VIDEOV2_OFFERING_EDIT_ID`.[](source:videov2-hints) |
| A request that carries `x-cms-auth` | Not read from or written to the response cache | Internal requests skip the whole-response cache.[](source:idx-plugins) |
| A response that contains a GraphQL error | Not stored | The response cache stores only error-free responses (Apollo plugin behavior). |

**Cache key and other layers**

- Marker `contentbrand` on the key when the query text contains `contentBrand`, `brand`, `Brand` or `ModuleMetaData`. That marker is what lets a ContentBrand change clear these responses.[](source:key-semantic)
- Per-entity Redis cache: whether this root resolver reads the loader caches is not verified. Entity hydration and nested loader fields use the TTLs in [Cache model](block:cache-model).
- Early removal: `POST /cache-invalidations` for `VIDEO_V2` clears the video entity key. The documented target is the entity cache; whether it also clears these whole responses is not documented.[](source:inv-video)
- Early removal: the ContentBrand change stream, only with `ENABLE_CACHE_INVALIDATION`, clears response-cache keys that end in `contentbrand`.[](source:inv-brand-apollo)

## getVideoV2ById {#q-get-video-v2-by-id span=12}

[Back to the query index](block:queries-index) · Group: VideoV2 · Backed by `VideoV2TC.getResolver('findOneByEventId')`.[](source:query-roots)

Looks up one VideoV2 by its eventId.

**Required inputs**

| Input | Type | Description |
| --- | --- | --- |
| `eventId` | `String!` | Search by eventId |
| `tenant` | `Tenant!` | not documented. Values: `aewGame`, `bleacherReport`, `estadioArgentina`, `estadioBrazil`, `estadioChile`, `ncaa`. |

**Optional inputs**

| Input | Type | Description |
| --- | --- | --- |
| `publishedOnly` | `Boolean`, default `true` | not documented |

**Return fields**

Returns `VideoV2`, a federated entity ([VideoV2 entity page](block:e-video-v2)). 32 fields. Nested object types are listed by name only; their own fields are not expanded on this page.

| Field | Type | Description |
| --- | --- | --- |
| `schemaVersion` | `String` | not documented |
| `isDeleted` | `Boolean` | not documented |
| `tenant` | `String` | not documented |
| `cmsId` | `String` | not documented |
| `uuid` | `String` | not documented |
| `eventId` | `String!` | not documented |
| `title` | `String` | not documented |
| `description` | `String` | not documented |
| `headline` | `String` | not documented |
| `subHeadline` | `String` | not documented |
| `isPublished` | `Boolean` | not documented |
| `playable` | `Boolean` | not documented |
| `durationSeconds` | `Float` | not documented |
| `height` | `Int` | not documented |
| `width` | `Int` | not documented |
| `contentType` | `VideoContentType` | not documented. Values: `CONTENT_TYPE_UNSPECIFIED`, `CONTENT_TYPE_VOD`, `CONTENT_TYPE_LIVE`, `CONTENT_TYPE_FULL_EVENT_REPLAY`, `CONTENT_TYPE_START_OVER`, `CONTENT_TYPE_ADVERTISEMENT`, `CONTENT_TYPE_CLIP`, `CONTENT_TYPE_QUICKVOD`. |
| `videoSource` | `String` | not documented |
| `videoType` | `VideoType` | not documented. Values: `VIDEO_TYPE_CLIP`, `VIDEO_TYPE_EPISODE`, `VIDEO_TYPE_LIVE`, `VIDEO_TYPE_MOVIE`, `VIDEO_TYPE_PROMO`, `VIDEO_TYPE_STANDALONE`, `VIDEO_TYPE_STANDALONE_EVENT`, `VIDEO_TYPE_TRAILER`, `VIDEO_TYPE_UNSPECIFIED`. |
| `videoState` | `VideoState` | not documented. Values: `UPCOMING`, `LIVE`, `ENDED`, `VOD`. |
| `isPtScheduled` | `Boolean` | not documented |
| `program` | `Program` | not documented |
| `offering` | `Offering` | not documented |
| `deliverableImage` | `Image` | not documented |
| `tags` | `[TagV2]` | not documented |
| `createdDateTime` | `String` | not documented |
| `lastModifiedDateTime` | `String` | not documented |
| `created` | `String` | not documented |
| `changed` | `String` | not documented |
| `createdAt` | `Date` | not documented |
| `updatedAt` | `Date` | not documented |
| `_id` | `MongoID!` | not documented |
| `hash` | `String` | not documented |

**Field-dependent cache time**

The response is stored for the lowest time among the fields you select. Numbers are the defaults with no environment overrides set.

| If your selection includes | Whole-response cache time | Why |
| --- | --- | --- |
| Only `__typename` and scalar fields of `VideoV2` | 30 s | The `VideoV2` type carries `CACHE_TTL_MAP.VIDEOV2_MAX_AGE`.[](source:videov2-hints) |
| Selecting `videoState` | 10 s | `VideoV2.videoState`: field hint `CACHE_TTL_MAP.VIDEOV2_VIDEO_STATE`.[](source:videov2-hints) |
| Selecting `offering.editId` | 10 s | `Offering.editId`: field hint `CACHE_TTL_MAP.VIDEOV2_OFFERING_EDIT_ID`.[](source:videov2-hints) |
| A request that carries `x-cms-auth` | Not read from or written to the response cache | Internal requests skip the whole-response cache.[](source:idx-plugins) |
| A response that contains a GraphQL error | Not stored | The response cache stores only error-free responses (Apollo plugin behavior). |

**Cache key and other layers**

- Marker `contentbrand` on the key when the query text contains `contentBrand`, `brand`, `Brand` or `ModuleMetaData`. That marker is what lets a ContentBrand change clear these responses.[](source:key-semantic)
- Per-entity Redis cache: whether this root resolver reads the loader caches is not verified. Entity hydration and nested loader fields use the TTLs in [Cache model](block:cache-model).
- Early removal: `POST /cache-invalidations` for `VIDEO_V2` clears the video entity key. The documented target is the entity cache; whether it also clears these whole responses is not documented.[](source:inv-video)
- Early removal: the ContentBrand change stream, only with `ENABLE_CACHE_INVALIDATION`, clears response-cache keys that end in `contentbrand`.[](source:inv-brand-apollo)

## getVideoV2ByEditId {#q-get-video-v2-by-edit-id span=12}

[Back to the query index](block:queries-index) · Group: VideoV2 · Backed by `VideoV2TC.getResolver('findOneByEditId')`.[](source:query-roots)

Looks up one VideoV2 by the editId of its Offering.

**Required inputs**

| Input | Type | Description |
| --- | --- | --- |
| `editId` | `String!` | search by Offering.editId |
| `tenant` | `Tenant!` | not documented. Values: `aewGame`, `bleacherReport`, `estadioArgentina`, `estadioBrazil`, `estadioChile`, `ncaa`. |

**Optional inputs**

| Input | Type | Description |
| --- | --- | --- |
| `publishedOnly` | `Boolean`, default `true` | not documented |

**Return fields**

Returns `VideoV2`, a federated entity ([VideoV2 entity page](block:e-video-v2)). 32 fields. Nested object types are listed by name only; their own fields are not expanded on this page.

| Field | Type | Description |
| --- | --- | --- |
| `schemaVersion` | `String` | not documented |
| `isDeleted` | `Boolean` | not documented |
| `tenant` | `String` | not documented |
| `cmsId` | `String` | not documented |
| `uuid` | `String` | not documented |
| `eventId` | `String!` | not documented |
| `title` | `String` | not documented |
| `description` | `String` | not documented |
| `headline` | `String` | not documented |
| `subHeadline` | `String` | not documented |
| `isPublished` | `Boolean` | not documented |
| `playable` | `Boolean` | not documented |
| `durationSeconds` | `Float` | not documented |
| `height` | `Int` | not documented |
| `width` | `Int` | not documented |
| `contentType` | `VideoContentType` | not documented. Values: `CONTENT_TYPE_UNSPECIFIED`, `CONTENT_TYPE_VOD`, `CONTENT_TYPE_LIVE`, `CONTENT_TYPE_FULL_EVENT_REPLAY`, `CONTENT_TYPE_START_OVER`, `CONTENT_TYPE_ADVERTISEMENT`, `CONTENT_TYPE_CLIP`, `CONTENT_TYPE_QUICKVOD`. |
| `videoSource` | `String` | not documented |
| `videoType` | `VideoType` | not documented. Values: `VIDEO_TYPE_CLIP`, `VIDEO_TYPE_EPISODE`, `VIDEO_TYPE_LIVE`, `VIDEO_TYPE_MOVIE`, `VIDEO_TYPE_PROMO`, `VIDEO_TYPE_STANDALONE`, `VIDEO_TYPE_STANDALONE_EVENT`, `VIDEO_TYPE_TRAILER`, `VIDEO_TYPE_UNSPECIFIED`. |
| `videoState` | `VideoState` | not documented. Values: `UPCOMING`, `LIVE`, `ENDED`, `VOD`. |
| `isPtScheduled` | `Boolean` | not documented |
| `program` | `Program` | not documented |
| `offering` | `Offering` | not documented |
| `deliverableImage` | `Image` | not documented |
| `tags` | `[TagV2]` | not documented |
| `createdDateTime` | `String` | not documented |
| `lastModifiedDateTime` | `String` | not documented |
| `created` | `String` | not documented |
| `changed` | `String` | not documented |
| `createdAt` | `Date` | not documented |
| `updatedAt` | `Date` | not documented |
| `_id` | `MongoID!` | not documented |
| `hash` | `String` | not documented |

**Field-dependent cache time**

The response is stored for the lowest time among the fields you select. Numbers are the defaults with no environment overrides set.

| If your selection includes | Whole-response cache time | Why |
| --- | --- | --- |
| Only `__typename` and scalar fields of `VideoV2` | 30 s | The `VideoV2` type carries `CACHE_TTL_MAP.VIDEOV2_MAX_AGE`.[](source:videov2-hints) |
| Selecting `videoState` | 10 s | `VideoV2.videoState`: field hint `CACHE_TTL_MAP.VIDEOV2_VIDEO_STATE`.[](source:videov2-hints) |
| Selecting `offering.editId` | 10 s | `Offering.editId`: field hint `CACHE_TTL_MAP.VIDEOV2_OFFERING_EDIT_ID`.[](source:videov2-hints) |
| A request that carries `x-cms-auth` | Not read from or written to the response cache | Internal requests skip the whole-response cache.[](source:idx-plugins) |
| A response that contains a GraphQL error | Not stored | The response cache stores only error-free responses (Apollo plugin behavior). |

**Cache key and other layers**

- Marker `contentbrand` on the key when the query text contains `contentBrand`, `brand`, `Brand` or `ModuleMetaData`. That marker is what lets a ContentBrand change clear these responses.[](source:key-semantic)
- Per-entity Redis cache: whether this root resolver reads the loader caches is not verified. Entity hydration and nested loader fields use the TTLs in [Cache model](block:cache-model).
- Early removal: `POST /cache-invalidations` for `VIDEO_V2` clears the video entity key. The documented target is the entity cache; whether it also clears these whole responses is not documented.[](source:inv-video)
- Early removal: the ContentBrand change stream, only with `ENABLE_CACHE_INVALIDATION`, clears response-cache keys that end in `contentbrand`.[](source:inv-brand-apollo)

## getVideoV2TagIdsFromEventIds {#q-get-video-v2-tag-ids-from-event-ids span=12}

[Back to the query index](block:queries-index) · Group: VideoV2 · Backed by `VideoV2TC.getResolver('getTagIdsFromEventIds')`.[](source:query-roots) **Deprecated:** No longer in use.[](source:query-hello)

Resolves tag ids for a list of VideoV2 event ids. Deprecated: "No longer in use".

**Required inputs**

| Input | Type | Description |
| --- | --- | --- |
| `eventIds` | `[String!]!` | List of VideoV2 eventIds to resolve tag ids for |
| `tenant` | `Tenant!` | not documented. Values: `aewGame`, `bleacherReport`, `estadioArgentina`, `estadioBrazil`, `estadioChile`, `ncaa`. |

**Optional inputs**

| Input | Type | Description |
| --- | --- | --- |
| `publishedOnly` | `Boolean`, default `true` | not documented |

**Return fields**

Returns a list of `VideoV2TagIds`. 2 fields. Nested object types are listed by name only; their own fields are not expanded on this page.

| Field | Type | Description |
| --- | --- | --- |
| `eventId` | `String!` | VideoV2 eventId |
| `tagData` | `[VideoV2TagData]` | Ordered list of tag UUIDs associated with the video |

**Field-dependent cache time**

The response is stored for the lowest time among the fields you select. Numbers are the defaults with no environment overrides set.

| If your selection includes | Whole-response cache time | Why |
| --- | --- | --- |
| Only `__typename` and scalar fields of `VideoV2TagIds` | 240 s | Neither the root field nor `VideoV2TagIds` has a hint, so the 240 s plugin default applies.[](source:idx-plugins) |
| A request that carries `x-cms-auth` | Not read from or written to the response cache | Internal requests skip the whole-response cache.[](source:idx-plugins) |
| A response that contains a GraphQL error | Not stored | The response cache stores only error-free responses (Apollo plugin behavior). |

**Cache key and other layers**

- Key data `dma=<code>` (`dma=none` without a DMA) when the query text contains `tagData`.[](source:key-dma)
- Per-entity Redis cache: whether this root resolver reads the loader caches is not verified. Entity hydration and nested loader fields use the TTLs in [Cache model](block:cache-model).
- Early removal: none specific to this query. The entry expires by TTL unless a broader opt-in path applies (see [Cache model](block:cache-model)).

## searchTagByMatchTermInternal {#q-search-tag-by-match-term-internal span=12}

[Back to the query index](block:queries-index) · Group: Search and internal tools · Backed by `searchTagsInternalResolver`.[](source:query-roots)

Searches tags by a match term. The code comment calls it the internal variant for programmatic tool usage.

**Required inputs**

| Input | Type | Description |
| --- | --- | --- |
| `tenant` | `Tenant!` | not documented. Values: `aewGame`, `bleacherReport`, `estadioArgentina`, `estadioBrazil`, `estadioChile`, `ncaa`. |

**Optional inputs**

| Input | Type | Description |
| --- | --- | --- |
| `searchParams` | `TagSearchParamsInput` | not documented |
| `publishedOnly` | `Boolean`, default `true` | not documented |

Fields of `TagSearchParamsInput`. Required inside this object: `term`.

| Field | Type | Description |
| --- | --- | --- |
| `term` | `String!`, required | Term or characters to search for. Requires a minimum of 2 characters to start getting results. |
| `isVisibleInContentTool` | `Boolean` | Whether or not the tag should be visible in the Content Tool |
| `isVisibleInProgrammingTool` | `Boolean` | Whether or not the tag should be visible in the Programming Tool |
| `isChannel` | `Boolean` | Filter search results to only Tags that have a Channel |

**Return fields**

Returns a list of `TagV2`, a federated entity ([TagV2 entity page](block:e-tag-v2)). 47 fields. Nested object types are listed by name only; their own fields are not expanded on this page.

| Field | Type | Description |
| --- | --- | --- |
| `schemaVersion` | `String` | not documented |
| `isDeleted` | `Boolean` | not documented |
| `tenant` | `String` | not documented |
| `uuid` | `String!` | not documented |
| `cmsId` | `String` | not documented |
| `foreignId` | `String` | not documented |
| `isPublished` | `Boolean` | not documented |
| `language` | `String` | not documented |
| `slug` | `String!` | not documented |
| `type` | `TagTypeV2` | not documented. 14 values (`Conference`, `Creator`, `Division`, `Editor`, `Editorial`, `Event` and more). |
| `displayName` | `String` | not documented |
| `description` | `String` | not documented |
| `shortName` | `String` | not documented |
| `abbreviation` | `String` | not documented |
| `eyebrow` | `String` | not documented |
| `ticketLink` | `String` | not documented |
| `isChannel` | `Boolean` | not documented |
| `isFeatured` | `Boolean` | not documented |
| `gameStatus` | `String` | not documented |
| `channelState` | `EnumTagV2ChannelState` | not documented. Values: `PreGame`, `LiveGame`, `PostGame`, `Standard`. |
| `logo` | `Image` | not documented |
| `followingMetadata` | `FollowingMetadata` | not documented |
| `startTime` | `Date` | not documented |
| `endTime` | `Date` | not documented |
| `changed` | `String` | not documented |
| `updatedAt` | `Date` | not documented |
| `root` | `TagV2` | not documented |
| `parent` | `TagV2` | not documented |
| `parents` | `[TagV2]` | not documented |
| `children` | `[TagV2]` | not documented |
| `colorPrimary` | `String` | not documented |
| `colorSecondary` | `String` | not documented |
| `isVisibleContentTool` | `Boolean` | not documented |
| `isVisibleProgrammingTool` | `Boolean` | not documented |
| `creatorTier` | `CreatorTier` | not documented. Values: `Platinum`, `Gold`, `Silver`, `Bronze`. |
| `tagline` | `String` | not documented |
| `tagline2` | `String` | not documented |
| `sortBy` | `String` | not documented |
| `excludeFromMenus` | `Boolean` | not documented |
| `gameEventId` | `String` | not documented |
| `hideFromApp` | `Boolean` | not documented |
| `_id` | `MongoID!` | not documented |
| `hash` | `String` | not documented |
| `watchInfo` | `[WatchInfo]` | not documented Arguments: `providerName: String`. |
| `menu` | `Menu` | not documented |
| `locationRelatedTags` | `[TagV2]` | not documented |
| `supportedSemanticIDs` | `[SemanticID!]` | Section IDs the tag's channel supports (top-level + nested grouping components). Null = lookup failed (treat as allow); empty = no channel/sections. 90 values (`StatsGamecast`, `StatsScoreboard`, `StatsScorecard`, `StatsBetting`, `StatsVenue`, `StatsInjuryReport` and more). |

**Field-dependent cache time**

The response is stored for the lowest time among the fields you select. Numbers are the defaults with no environment overrides set.

| If your selection includes | Whole-response cache time | Why |
| --- | --- | --- |
| Only `__typename` and scalar fields of `TagV2` | 30 s | The resolver sets the hint from `CACHE_TTL_MAP.TAG_SEARCH_MAX_AGE`.[](source:search-tag-hint) |
| A request that carries `x-cms-auth` | Not read from or written to the response cache | Internal requests skip the whole-response cache.[](source:idx-plugins) |
| A response that contains a GraphQL error | Not stored | The response cache stores only error-free responses (Apollo plugin behavior). |

**Cache key and other layers**

- Per-entity Redis cache: whether this root resolver reads the loader caches is not verified. Entity hydration and nested loader fields use the TTLs in [Cache model](block:cache-model).
- Early removal: none specific to this query. The entry expires by TTL unless a broader opt-in path applies (see [Cache model](block:cache-model)).

## searchGamecastsByLeagueAndDateInternal {#q-search-gamecasts-by-league-and-date-internal span=12}

[Back to the query index](block:queries-index) · Group: Search and internal tools · Backed by `searchGamecastsByLeagueAndDateInternalResolver`.[](source:query-roots)

Searches gamecast tags inside one league for a date or a date range.

**Required inputs**

| Input | Type | Description |
| --- | --- | --- |
| `league` | `String!` | Slug of the League TagV2 to search within, e.g. "nba" or "college-football". |
| `tenant` | `Tenant!` | not documented. Values: `aewGame`, `bleacherReport`, `estadioArgentina`, `estadioBrazil`, `estadioChile`, `ncaa`. |

**Optional inputs**

| Input | Type | Description |
| --- | --- | --- |
| `date` | `String` | Calendar date (YYYY-MM-DD). Defaults to today in the configured timezone. Cannot be combined with `startDate`/`endDate`. |
| `startDate` | `String` | Inclusive range start (YYYY-MM-DD) in `timezone`. Must be passed with `endDate`; the range may span at most 14 days. |
| `endDate` | `String` | Inclusive range end (YYYY-MM-DD) in `timezone`, through 23:59:59.999. Must be passed with `startDate` and be on or after it. |
| `timezone` | `String` | IANA timezone for interpreting `date`, `startDate`, `endDate` and "today". Defaults to America/New_York. |
| `publishedOnly` | `Boolean`, default `true` | not documented |

**Return fields**

Returns a list of `TagV2`, a federated entity ([TagV2 entity page](block:e-tag-v2)). 47 fields. Nested object types are listed by name only; their own fields are not expanded on this page.

| Field | Type | Description |
| --- | --- | --- |
| `schemaVersion` | `String` | not documented |
| `isDeleted` | `Boolean` | not documented |
| `tenant` | `String` | not documented |
| `uuid` | `String!` | not documented |
| `cmsId` | `String` | not documented |
| `foreignId` | `String` | not documented |
| `isPublished` | `Boolean` | not documented |
| `language` | `String` | not documented |
| `slug` | `String!` | not documented |
| `type` | `TagTypeV2` | not documented. 14 values (`Conference`, `Creator`, `Division`, `Editor`, `Editorial`, `Event` and more). |
| `displayName` | `String` | not documented |
| `description` | `String` | not documented |
| `shortName` | `String` | not documented |
| `abbreviation` | `String` | not documented |
| `eyebrow` | `String` | not documented |
| `ticketLink` | `String` | not documented |
| `isChannel` | `Boolean` | not documented |
| `isFeatured` | `Boolean` | not documented |
| `gameStatus` | `String` | not documented |
| `channelState` | `EnumTagV2ChannelState` | not documented. Values: `PreGame`, `LiveGame`, `PostGame`, `Standard`. |
| `logo` | `Image` | not documented |
| `followingMetadata` | `FollowingMetadata` | not documented |
| `startTime` | `Date` | not documented |
| `endTime` | `Date` | not documented |
| `changed` | `String` | not documented |
| `updatedAt` | `Date` | not documented |
| `root` | `TagV2` | not documented |
| `parent` | `TagV2` | not documented |
| `parents` | `[TagV2]` | not documented |
| `children` | `[TagV2]` | not documented |
| `colorPrimary` | `String` | not documented |
| `colorSecondary` | `String` | not documented |
| `isVisibleContentTool` | `Boolean` | not documented |
| `isVisibleProgrammingTool` | `Boolean` | not documented |
| `creatorTier` | `CreatorTier` | not documented. Values: `Platinum`, `Gold`, `Silver`, `Bronze`. |
| `tagline` | `String` | not documented |
| `tagline2` | `String` | not documented |
| `sortBy` | `String` | not documented |
| `excludeFromMenus` | `Boolean` | not documented |
| `gameEventId` | `String` | not documented |
| `hideFromApp` | `Boolean` | not documented |
| `_id` | `MongoID!` | not documented |
| `hash` | `String` | not documented |
| `watchInfo` | `[WatchInfo]` | not documented Arguments: `providerName: String`. |
| `menu` | `Menu` | not documented |
| `locationRelatedTags` | `[TagV2]` | not documented |
| `supportedSemanticIDs` | `[SemanticID!]` | Section IDs the tag's channel supports (top-level + nested grouping components). Null = lookup failed (treat as allow); empty = no channel/sections. 90 values (`StatsGamecast`, `StatsScoreboard`, `StatsScorecard`, `StatsBetting`, `StatsVenue`, `StatsInjuryReport` and more). |

**Field-dependent cache time**

The response is stored for the lowest time among the fields you select. Numbers are the defaults with no environment overrides set.

| If your selection includes | Whole-response cache time | Why |
| --- | --- | --- |
| Only `__typename` and scalar fields of `TagV2` | 30 s | The resolver sets the hint from `CACHE_TTL_MAP.GAMECAST_SEARCH_MAX_AGE`.[](source:search-game-hint) |
| A request that carries `x-cms-auth` | Not read from or written to the response cache | Internal requests skip the whole-response cache.[](source:idx-plugins) |
| A response that contains a GraphQL error | Not stored | The response cache stores only error-free responses (Apollo plugin behavior). |

**Cache key and other layers**

- Per-entity Redis cache: whether this root resolver reads the loader caches is not verified. Entity hydration and nested loader fields use the TTLs in [Cache model](block:cache-model).
- Early removal: none specific to this query. The entry expires by TTL unless a broader opt-in path applies (see [Cache model](block:cache-model)).

## searchContentLibrary {#q-search-content-library span=12}

[Back to the query index](block:queries-index) · Group: Search and internal tools · Backed by `contentLibrarySearchResolver`.[](source:query-roots)

Searches the content library and returns Articles, VideoV2 documents and Tweets. The resolver runs an Atlas Search aggregation on the content search index. Atlas Search aggregation details are in the source.[](source:search-atlas)

**Required inputs**

| Input | Type | Description |
| --- | --- | --- |
| `tenant` | `Tenant!` | not documented. Values: `aewGame`, `bleacherReport`, `estadioArgentina`, `estadioBrazil`, `estadioChile`, `ncaa`. |

**Optional inputs**

| Input | Type | Description |
| --- | --- | --- |
| `publishedOnly` | `Boolean`, default `true` | not documented |
| `searchParams` | `ContentLibrarySearchParametersInput` | not documented |
| `sort` | `ContentLibrarySortParametersInput` | not documented |

Fields of `ContentLibrarySearchParametersInput`. No field is required inside this object.

| Field | Type | Description |
| --- | --- | --- |
| `query` | `String` | The term to search for. Requires a minimum of 3 characters to start getting results. Supports passing (1) "OR/AND" boolean operator in queries. (example OR: "nba OR nfl") (example AND: "coach AND LeBron") |
| `tagUUIDList` | `[String!]` | List of tag UUIDs to apply to the search. Multiple UUIDs will be treated as an OR operation |
| `contentTypeFilter` | `[ContentSearchType!]` | Filter search results to specific content types. Values: `Article`, `Tweet`, `VideoV2`. |
| `sourceType` | `SearchSource` | Provides the ability to search on specific source fields. Values: `TITLE`, `USERNAME`, `XPOST`, `XAUTHOR`. |
| `videoContentTypeFilter` | `VideoContentTypeFilter` | Filter VideoV2 search results by whether or not a video is full length or a clip. Values: `FULL_LENGTH`, `CLIP`. |
| `isPtScheduled` | `Boolean` | Whether or not the content should be scheduled in the Programming Tool |
| `createdDateRange` | `DateRangeFilter` | Filter search results by a date range of when the content was created. The range is inclusive of the dates provided (ie. ≥ ≤) |
| `useFullTextSearch` | `Boolean` | Toggle using either parital-text match (ie. autocomplete) or full-text match. A different search algorithm will be run depending on this flag. Partial-Text match (ie. autocomplete) is the default. |

Fields of `DateRangeFilter`. No field is required inside this object.

| Field | Type | Description |
| --- | --- | --- |
| `high` | `Date` | Upper value of the createdDateRange. Must be an ISODate. The format is YYYY-MM-DD HH:MM.SS.millis (ex. 2024-07-01T00:00:00.000Z) |
| `low` | `Date` | Lower value of the createdDateRange. Must be an ISODate. The format is YYYY-MM-DD HH:MM.SS.millis (ex. 2024-04-01T00:00:00.000Z) |

Fields of `ContentLibrarySortParametersInput`. No field is required inside this object.

| Field | Type | Description |
| --- | --- | --- |
| `created` | `ContentLibrarySortDirection` | sort by the date the content was created. (sorts on field createdAt). Values: `ASC`, `DESC`. |
| `changed` | `ContentLibrarySortDirection` | sort by the date the content was last updated. (sorts on field updatedAt). Values: `ASC`, `DESC`. |
| `title` | `ContentLibrarySortDirection` | sort by the title of content. Values: `ASC`, `DESC`. |

**Return fields**

Returns a list of `ContentLibrarySearchResult`, a union. Select fields with an inline fragment such as `... on VideoV2 { eventId }`.

| Member type | Fields | Note |
| --- | --- | --- |
| [Article](block:e-article) | 36 | Select fields with an inline fragment; see the entity page |
| [VideoV2](block:e-video-v2) | 32 | Select fields with an inline fragment; see the entity page |
| [Tweet](block:e-tweet) | 1 | `id` only in this subgraph's schema |

**Field-dependent cache time**

The response is stored for the lowest time among the fields you select. Numbers are the defaults with no environment overrides set.

| If your selection includes | Whole-response cache time | Why |
| --- | --- | --- |
| Only `__typename` and scalar fields of `ContentLibrarySearchResult` | 60 s | The resolver sets the hint from `CACHE_TTL_MAP.CONTENT_SEARCH_MAX_AGE`. Hints on the member types do not apply at this field.[](source:search-content-hint) |
| Selecting `... on Article { primaryTag.menu }` | 30 s | `TagV2.menu` returns `Menu`. The `Menu` type carries `CACHE_TTL_MAP.LEGACY_DEFAULT_TTL`.[](source:menu-hint) |
| Selecting `... on Article { slides.featuredMedia.content.media }` | 30 s | `ElementContent.media` returns `VideoV2`. The `VideoV2` type carries `CACHE_TTL_MAP.VIDEOV2_MAX_AGE`.[](source:videov2-hints) |
| Selecting `... on VideoV2 { videoState }` | 10 s | `VideoV2.videoState`: field hint `CACHE_TTL_MAP.VIDEOV2_VIDEO_STATE`.[](source:videov2-hints) |
| Selecting `... on VideoV2 { offering.editId }` | 10 s | `Offering.editId`: field hint `CACHE_TTL_MAP.VIDEOV2_OFFERING_EDIT_ID`.[](source:videov2-hints) |
| Selecting `... on Article { liveBlog.isLive }` | 5 s | `LiveBlog.isLive`: field hint `CACHE_TTL_MAP.LIVE_BLOG_IS_LIVE_MAX_AGE`.[](source:article-islive-hint) |
| A request that carries `x-cms-auth` | Not read from or written to the response cache | Internal requests skip the whole-response cache.[](source:idx-plugins) |
| A response that contains a GraphQL error | Not stored | The response cache stores only error-free responses (Apollo plugin behavior). |

**Cache key and other layers**

- Marker `contentbrand` on the key when the query text contains `contentBrand`, `brand`, `Brand` or `ModuleMetaData`. That marker is what lets a ContentBrand change clear these responses.[](source:key-semantic)
- Per-entity Redis cache: whether this root resolver reads the loader caches is not verified. Entity hydration and nested loader fields use the TTLs in [Cache model](block:cache-model).
- Early removal: the ContentBrand change stream, only with `ENABLE_CACHE_INVALIDATION`, clears response-cache keys that end in `contentbrand`.[](source:inv-brand-apollo)

## validateChannelSectionsInternal {#q-validate-channel-sections-internal span=12}

[Back to the query index](block:queries-index) · Group: Search and internal tools · Backed by `validateChannelSectionsInternalResolver`.[](source:query-roots)

Checks, for a list of tags, whether each channel renders a given section semantic id.

**Required inputs**

| Input | Type | Description |
| --- | --- | --- |
| `tagUUIDs` | `[String!]!` | The UUIDs of the Tags (TagV2) whose channels should be checked |
| `semanticID` | `SemanticID!` | The section semantic ID to check each channel against. 90 values (`StatsGamecast`, `StatsScoreboard`, `StatsScorecard`, `StatsBetting`, `StatsVenue`, `StatsInjuryReport` and more). |
| `tenant` | `Tenant!` | not documented. Values: `aewGame`, `bleacherReport`, `estadioArgentina`, `estadioBrazil`, `estadioChile`, `ncaa`. |

**Optional inputs**

| Input | Type | Description |
| --- | --- | --- |
| `publishedOnly` | `Boolean`, default `true` | not documented |

**Return fields**

Returns a list of `ChannelSectionSupport`. 3 fields. Nested object types are listed by name only; their own fields are not expanded on this page.

| Field | Type | Description |
| --- | --- | --- |
| `tagUUID` | `String!` | The UUID of the Tag (TagV2) that was checked |
| `isSupported` | `Boolean` | Whether the requested semanticID is one this channel renders now or later. Null means the channel lookup failed — treat as allow, do not block the programmer. |
| `supportedSemanticIDs` | `[SemanticID!]` | Every section this channel renders now or later. Null means the lookup failed. An empty list is a real answer: the tag has no channel, or the channel has no sections. 90 values (`StatsGamecast`, `StatsScoreboard`, `StatsScorecard`, `StatsBetting`, `StatsVenue`, `StatsInjuryReport` and more). |

**Field-dependent cache time**

The response is stored for the lowest time among the fields you select. Numbers are the defaults with no environment overrides set.

| If your selection includes | Whole-response cache time | Why |
| --- | --- | --- |
| Only `__typename` and scalar fields of `ChannelSectionSupport` | 0 s (not stored) | The resolver sets `maxAge: 0`, so this query is never stored in the response cache.[](source:sections-hint) |
| A request that carries `x-cms-auth` | Not read from or written to the response cache | Internal requests skip the whole-response cache.[](source:idx-plugins) |
| A response that contains a GraphQL error | Not stored | The response cache stores only error-free responses (Apollo plugin behavior). |

**Cache key and other layers**

- Per-entity Redis cache: whether this root resolver reads the loader caches is not verified. Entity hydration and nested loader fields use the TTLs in [Cache model](block:cache-model).
- Early removal: none specific to this query. The entry expires by TTL unless a broader opt-in path applies (see [Cache model](block:cache-model)).

## findContentBrandBySourceUrl {#q-find-content-brand-by-source-url span=12}

[Back to the query index](block:queries-index) · Group: Content brand · Backed by `ContentBrandTC.getResolver('findBySource')`.[](source:query-roots)

Finds the ContentBrand that matches a source identifier, typically a base url such as si.com.

**Required inputs**

| Input | Type | Description |
| --- | --- | --- |
| `source` | `String!` | The source identifier (typically a base url such as si.com) to find a matching ContentBrand for |
| `tenant` | `Tenant!` | not documented. Values: `aewGame`, `bleacherReport`, `estadioArgentina`, `estadioBrazil`, `estadioChile`, `ncaa`. |

**Optional inputs**

| Input | Type | Description |
| --- | --- | --- |
| `publishedOnly` | `Boolean`, default `true` | not documented |

**Return fields**

Returns `ContentBrand`, a federated entity ([ContentBrand entity page](block:e-content-brand)). 11 fields. Nested object types are listed by name only; their own fields are not expanded on this page.

| Field | Type | Description |
| --- | --- | --- |
| `tenant` | `String` | not documented |
| `uuid` | `String!` | not documented |
| `cmsId` | `String!` | not documented |
| `isPublished` | `Boolean` | not documented |
| `isDeleted` | `Boolean` | not documented |
| `language` | `String` | not documented |
| `brandSourceUrls` | `[String]` | not documented |
| `isPartner` | `Boolean` | not documented |
| `logos` | `[ImageWithStyle]` | not documented |
| `name` | `String!` | not documented |
| `source` | `String!` | not documented |

**Field-dependent cache time**

The response is stored for the lowest time among the fields you select. Numbers are the defaults with no environment overrides set.

| If your selection includes | Whole-response cache time | Why |
| --- | --- | --- |
| Only `__typename` and scalar fields of `ContentBrand` | 86400 s | The ContentBrand hint is `contentBrandTTL`: 86400 unless `APP_CONFIG_CACHE_TTL_MAP_CONTENT_BRAND_MAX_AGE` sets another value.[](source:brand-ttl) |
| A request that carries `x-cms-auth` | Not read from or written to the response cache | Internal requests skip the whole-response cache.[](source:idx-plugins) |
| A response that contains a GraphQL error | Not stored | The response cache stores only error-free responses (Apollo plugin behavior). |

**Cache key and other layers**

- Marker `contentbrand` on the key when the query text contains `contentBrand`, `brand`, `Brand` or `ModuleMetaData`. That marker is what lets a ContentBrand change clear these responses.[](source:key-semantic)
- Per-entity Redis cache: whether this root resolver reads the loader caches is not verified. Entity hydration and nested loader fields use the TTLs in [Cache model](block:cache-model).
- Early removal: the ContentBrand change stream, only with `ENABLE_CACHE_INVALIDATION`, clears response-cache keys that end in `contentbrand`.[](source:inv-brand-apollo)

## getHelloWorld {#q-get-hello-world span=12}

[Back to the query index](block:queries-index) · Group: Other · Backed by an inline resolver that returns a fixed string.[](source:query-roots) **Deprecated:** No longer needed.[](source:query-hello)

Returns the string "Hello World!". Deprecated: "No longer needed". It takes no arguments, so it has no tenant or publishedOnly input.

**Required inputs**

None. This operation takes no required inputs.

**Optional inputs**

None. This operation takes no optional inputs.

**Return fields**

Returns `String`, a scalar with no sub-fields.

**Field-dependent cache time**

The response is stored for the lowest time among the fields you select. Numbers are the defaults with no environment overrides set.

| If your selection includes | Whole-response cache time | Why |
| --- | --- | --- |
| The root field (it returns a String) | 240 s | Neither the root field nor `String` has a hint, so the 240 s plugin default applies.[](source:idx-plugins) |
| A request that carries `x-cms-auth` | Not read from or written to the response cache | Internal requests skip the whole-response cache.[](source:idx-plugins) |
| A response that contains a GraphQL error | Not stored | The response cache stores only error-free responses (Apollo plugin behavior). |

**Cache key and other layers**

- Per-entity Redis cache: whether this root resolver reads the loader caches is not verified. Entity hydration and nested loader fields use the TTLs in [Cache model](block:cache-model).
- Early removal: none specific to this query. The entry expires by TTL unless a broader opt-in path applies (see [Cache model](block:cache-model)).

## Mutations {#mutations-index span=12}

cms-api has **no real mutations**. The only write field is the mock-only [createMockManualTweets](block:m-create-mock-manual-tweets). It is added to the schema only when `supportsSchemaMocks` is `true`; the checked-in config sets `false`, and the generated SDL has no Mutation type.[](source:mock-mutation)[](source:mocks-off)

| Mutation | Returns | Required inputs | Present in checked-in config |
| --- | --- | --- | --- |
| [createMockManualTweets](block:m-create-mock-manual-tweets) | `[Tweet!]!` | `tenant` | No |

## createMockManualTweets {#m-create-mock-manual-tweets span=12}

[Back to the mutation index](block:mutations-index) · Group: Mock data · Backed by `createManyMockManualTweets` in `resolvers/mutations/mockData.ts`.[](source:mock-resolver)

Creates up to 25 mock Tweet documents for a tenant and returns them. It is the only mutation the code registers, and the model create behind it is the code's only data write. The field exists only when `supportsSchemaMocks` is `true`; the checked-in config sets it to `false`, so the generated schema has no Mutation type.[](source:mock-mutation)[](source:mocks-off)[](source:mock-write)

**Required inputs**

| Input | Type | Description |
| --- | --- | --- |
| `tenant` | `Tenant!` | not documented. Values: `aewGame`, `bleacherReport`, `estadioArgentina`, `estadioBrazil`, `estadioChile`, `ncaa`. |

**Optional inputs**

| Input | Type | Description |
| --- | --- | --- |
| `howMany` | `Int` | not documented. The resolver throws "Cannot create more than 25 mocks at a time" when the value is above 25.[](source:mock-cap) Behavior when it is omitted is not documented. |

`publishedOnly` is not an input here: it is added only to root queries.[](source:query-roots)

**Return fields**

Returns `[Tweet!]!`. In this subgraph `Tweet` exposes one field.

| Field | Type | Description |
| --- | --- | --- |
| `id` | `ID!` | not documented. |

**Field-dependent cache time**

| If your request is | Whole-response cache time | Why |
| --- | --- | --- |
| Any `createMockManualTweets` call | Never stored | The response cache reads and writes only `query` operations (Apollo plugin behavior). The field's own cache hint is not documented. |

## Entities {#entities-index span=12}

22 types declare a federation `@key`. Select a name to open its page. Article, TagV2, VideoV2 and ContentBrand have an explicit `__resolveReference`; the rest rely on the key representation the gateway sends, or on field resolvers on an extended type.[](source:ref-article)

| Entity | Keys | Origin |
| --- | --- | --- |
| [Article](block:e-article) | `uuid`, `hash` | Defined by this subgraph |
| [Channel](block:e-channel) | `uuid` | Defined by this subgraph |
| [ChannelComponent](block:e-channel-component) | `uuid` | Defined by this subgraph |
| [ChannelStreamMetaData](block:e-channel-stream-meta-data) | `id` | Defined by this subgraph |
| [Component](block:e-component) | `type` | Defined by this subgraph |
| [ConfigJson](block:e-config-json) | `_id` | Defined by this subgraph |
| [Content](block:e-content) | `hash` | Defined by this subgraph |
| [ContentBrand](block:e-content-brand) | `source` | Defined by this subgraph |
| [FollowingMetadata](block:e-following-metadata) | `uuid` | Defined by this subgraph |
| [GroupingHeader](block:e-grouping-header) | `id slug` | Defined by this subgraph |
| [Page](block:e-page) | `_id` | Defined by this subgraph |
| [StreamMetaData](block:e-stream-meta-data) | `id` | Defined by this subgraph |
| [TagV2](block:e-tag-v2) | `uuid`, `slug`, `hash` | Defined by this subgraph |
| [Tweet](block:e-tweet) | `id` | Defined by this subgraph |
| [Video](block:e-video) | `_id` | Defined by this subgraph |
| [VideoV2](block:e-video-v2) | `eventId`, `hash` | Defined by this subgraph |
| [Tag](block:e-tag) | `id` | Extended from another subgraph |
| [ScoresLeague](block:e-scores-league) | `id` | Extended from another subgraph |
| [ScoresGame](block:e-scores-game) | `id` | Extended from another subgraph |
| [ExternalArticle](block:e-external-article) | `id` | Extended from another subgraph |
| [ScoresEvent](block:e-scores-event) | `id` | Extended from another subgraph |
| [ModuleMetaData](block:e-module-meta-data) | `hash` | Shared with another subgraph; author is overridden here |

## How _entities resolution works {#entities-resolution span=12}

The gateway calls `_entities` with representations (a `__typename` plus key fields) to fetch entity fields from this subgraph.

| Step | What happens |
| --- | --- |
| 1 | The call arrives as an ordinary request on `/graphql` and passes the same plugins as any query.[](source:idx-graphql) |
| 2 | For Article, TagV2, VideoV2 and ContentBrand, `__resolveReference` decodes the base64 `hash` key into tenant and id with `hashToPlain`.[](source:ref-article)[](source:ref-tag)[](source:ref-video)[](source:ref-brand) |
| 3 | A document that is not found resolves to null, or throws when `ENABLE_REFERENCE_NOT_FOUND_ERRORS` is `true`. Errors make the whole response uncacheable.[](source:ref-flag) |
| 4 | Other entity types have no `__resolveReference` in this repo. The representation itself becomes the parent object for their field resolvers. That was observed in a test run, not read from repo code. |
| 5 | Cache time: the entity type's hint, or 240 s with none, then the lowest hint among the selected fields. |

Which other subgraphs send `_entities` calls for each type is not documented here.

## Article {#e-article span=12}

[Back to the entity index](block:entities-index) · Defined by this subgraph.

An editorial article document. Federation keys are the uuid and the hash.

| Property | Value |
| --- | --- |
| Federation keys | `uuid`, `hash` |
| How `_entities` resolves it | Has an explicit `__resolveReference`. It decodes the base64 `hash` into tenant and uuid, then loads the article through the Article loader.[](source:ref-article) |
| Root queries that return it | [getArticleByCmsId](block:q-get-article-by-cms-id), [getArticleByUUID](block:q-get-article-by-uuid), [getArticleByDisplayId](block:q-get-article-by-display-id), [getArticleBySlug](block:q-get-article-by-slug), [liveBlog](block:q-live-blog), [searchContentLibrary](block:q-search-content-library) |

**Fields (36)**

`schemaVersion`, `uuid`, `cmsId`, `tenant`, `contentType`, `contentSubtype`, `created`, `changed`, `publishedDateTime`, `isPublished`, `isDeleted`, `isAdSensitive`, `isEvergreen`, `isPtScheduled`, `hideBetModule`, `title`, `language`, `displayId`, `legacy`, `primaryTag`, `image`, `metatags`, `description`, `slug`, `ampUrl`, `tags`, `betTags`, `containsGeoblockedContent`, `author`, `slides`, `liveBlog`, `createdAt`, `updatedAt`, `_id`, `hash`, `primaryTagNullable`.

The schema has no description for any of these 36 fields, so all are not documented.

**Field-dependent cache time**

Gateway `_entities` calls are ordinary requests on `/graphql`, so the response cache and cache-control rules apply to them.[](source:idx-graphql) The type hint applies to the `_entities` root field; the 240 s plugin default applies when the type has none. This was checked by running Apollo's plugin on the generated schema.

| If the entity selection includes | Whole-response cache time | Why |
| --- | --- | --- |
| Resolved through `_entities`, scalar fields only | 120 s | The `Article` type hint is used for the `_entities` call.[](source:idx-plugins) |
| Selecting `primaryTag.menu` | 30 s | `TagV2.menu` returns `Menu`. The `Menu` type carries `CACHE_TTL_MAP.LEGACY_DEFAULT_TTL`.[](source:menu-hint) |
| Selecting `slides.featuredMedia.content.media` | 30 s | `ElementContent.media` returns `VideoV2`. The `VideoV2` type carries `CACHE_TTL_MAP.VIDEOV2_MAX_AGE`.[](source:videov2-hints) |
| Selecting `slides.featuredMedia.content.media.videoState` | 10 s | `VideoV2.videoState`: field hint `CACHE_TTL_MAP.VIDEOV2_VIDEO_STATE`.[](source:videov2-hints) |
| Selecting `slides.featuredMedia.content.media.offering.editId` | 10 s | `Offering.editId`: field hint `CACHE_TTL_MAP.VIDEOV2_OFFERING_EDIT_ID`.[](source:videov2-hints) |
| Selecting `liveBlog.isLive` | 5 s | `LiveBlog.isLive`: field hint `CACHE_TTL_MAP.LIVE_BLOG_IS_LIVE_MAX_AGE`.[](source:article-islive-hint) |
| A request that carries `x-cms-auth` | Not read from or written to the response cache | Internal requests skip the whole-response cache.[](source:idx-plugins) |

**Per-entity Redis cache and early removal**

| Cached item | TTL | Setting |
| --- | --- | --- |
| Article by UUID loader | 300 s | `APP_CONFIG_CACHE_TTL_ARTICLE` overrides 300.[](source:loader-article) |

Early removal: `POST /cache-invalidations` for `ARTICLE` clears the per-article key set, only with `ENABLE_CACHE_INVALIDATION_API` and `ARTICLE_CACHE_KEYS_ENABLED`.[](source:inv-article)

Cache key fragments that can apply: the `contentbrand` marker when it contains brand or ModuleMetaData.
## Channel {#e-channel span=12}

[Back to the entity index](block:entities-index) · Defined by this subgraph.

A channel attached to a tag. Key is uuid.

| Property | Value |
| --- | --- |
| Federation key | `uuid` |
| How `_entities` resolves it | No `__resolveReference` in this repo. |
| Root queries that return it | [getChannelByCmsId](block:q-get-channel-by-cms-id), [getChannelByTagUUID](block:q-get-channel-by-tag-uuid), [getChannelByUUID](block:q-get-channel-by-uuid), [getChannelBySlug](block:q-get-channel-by-slug) |

**Fields (23)**

`schemaVersion`, `isDeleted`, `tenant`, `uuid`, `cmsId`, `isPublished`, `language`, `title`, `headline`, `type`, `tag`, `isTemplate`, `created`, `changed`, `createdAt`, `updatedAt`, `metatags`, `gameState`, `components`, `groupings`, `groupingList`, `programmingConfiguration`, `_id`.

The schema has no description for any of these 23 fields, so all are not documented.

**Field-dependent cache time**

Gateway `_entities` calls are ordinary requests on `/graphql`, so the response cache and cache-control rules apply to them.[](source:idx-graphql) The type hint applies to the `_entities` root field; the 240 s plugin default applies when the type has none. This was checked by running Apollo's plugin on the generated schema.

| If the entity selection includes | Whole-response cache time | Why |
| --- | --- | --- |
| Resolved through `_entities`, scalar fields only | 30 s | The `Channel` type hint is used for the `_entities` call.[](source:idx-plugins) |
| A request that carries `x-cms-auth` | Not read from or written to the response cache | Internal requests skip the whole-response cache.[](source:idx-plugins) |

**Per-entity Redis cache and early removal**

| Cached item | TTL | Setting |
| --- | --- | --- |
| Channel by tag UUID loader | 600 s | `CHANNEL_SECTIONS_TTL` overrides 600; a value of 0 or below disables it.[](source:loader-channel) |

Early removal: No opt-in early-removal path targets Channel. Entries expire by TTL.

Cache key fragments that can apply: `experience=` when the query text contains `groupings`, `groupingList` or `components`; `dma=` when it contains `tagData`.
## ChannelComponent {#e-channel-component span=12}

[Back to the entity index](block:entities-index) · Defined by this subgraph.

A component of a channel, found by semantic id. Key is uuid.

| Property | Value |
| --- | --- |
| Federation key | `uuid` |
| How `_entities` resolves it | No `__resolveReference` in this repo. |
| Root queries that return it | [getChannelComponentBySemanticId](block:q-get-channel-component-by-semantic-id) |

**Fields (18)**

`tagUUID`, `tagSlug`, `tagType`, `semanticID`, `semanticType`, `isDomesticOnly`, `weight`, `headline`, `subheadline`, `description`, `uuid`, `link`, `images`, `interlacingInterval`, `displayTitle`, `tagData`, `regionCacheKey`, `watchInfo`.

Descriptions exist in the schema for 2 of these 18 fields; the rest are not documented.

| Documented field | Type | Description |
| --- | --- | --- |
| `displayTitle` | `String` | Used to display a component title such as "In Your Area" or "Recommended Sports & Leagues" |
| `regionCacheKey` | `String` | The DMA (metro) code used to resolve region-specific data on this component, or null when no DMA code is available. Informational only: the response cache is partitioned by DMA for any query selecting tagData, whether or not this field is requested. Useful for confirming which market a cached response was built for. |

**Field-dependent cache time**

Gateway `_entities` calls are ordinary requests on `/graphql`, so the response cache and cache-control rules apply to them.[](source:idx-graphql) The type hint applies to the `_entities` root field; the 240 s plugin default applies when the type has none. This was checked by running Apollo's plugin on the generated schema.

| If the entity selection includes | Whole-response cache time | Why |
| --- | --- | --- |
| Resolved through `_entities`, scalar fields only | 240 s | No `ChannelComponent` type hint, so the 240 s default applies.[](source:idx-plugins) |
| Selecting `tagData.menu` | 30 s | `TagV2.menu` returns `Menu`. The `Menu` type carries `CACHE_TTL_MAP.LEGACY_DEFAULT_TTL`.[](source:menu-hint) |
| A request that carries `x-cms-auth` | Not read from or written to the response cache | Internal requests skip the whole-response cache.[](source:idx-plugins) |

Type hint is `inheritMaxAge`. The `watchInfo` field calls the Affiliates API, which caches its response for 7200 s by default.[](source:affiliates)

**Per-entity Redis cache and early removal**

| Cached item | TTL | Setting |
| --- | --- | --- |
| In Your Area TagGroup by DMA | 86400 s | `TAGS_IN_YOUR_AREA_MAX_AGE` overrides 86400.[](source:inyourarea-ttl) |

Early removal: No opt-in early-removal path targets ChannelComponent. Entries expire by TTL.

Cache key fragments that can apply: `dma=` when it contains `tagData`.
## ChannelStreamMetaData {#e-channel-stream-meta-data span=12}

[Back to the entity index](block:entities-index) · Defined by this subgraph.

A channel stream metadata entry. Key is id.

| Property | Value |
| --- | --- |
| Federation key | `id` |
| How `_entities` resolves it | No `__resolveReference` in this repo. |
| Root queries that return it | None. |

**Fields (5)**

| Field | Type | Description |
| --- | --- | --- |
| `id` | `String` | not documented |
| `semanticID` | `SemanticID` | not documented. 90 values (`StatsGamecast`, `StatsScoreboard`, `StatsScorecard`, `StatsBetting`, `StatsVenue`, `StatsInjuryReport` and more). |
| `tagUUID` | `String` | not documented |
| `weight` | `Float` | not documented |
| `_id` | `MongoID` | not documented |

**Field-dependent cache time**

Gateway `_entities` calls are ordinary requests on `/graphql`, so the response cache and cache-control rules apply to them.[](source:idx-graphql) The type hint applies to the `_entities` root field; the 240 s plugin default applies when the type has none. This was checked by running Apollo's plugin on the generated schema.

| If the entity selection includes | Whole-response cache time | Why |
| --- | --- | --- |
| Resolved through `_entities`, scalar fields only | 240 s | No `ChannelStreamMetaData` type hint, so the 240 s default applies.[](source:idx-plugins) |
| A request that carries `x-cms-auth` | Not read from or written to the response cache | Internal requests skip the whole-response cache.[](source:idx-plugins) |

Type hint is `inheritMaxAge`.

**Per-entity Redis cache and early removal**

No per-entity Redis cache for this type was found in the loaders or type files. This is a search result, not a runtime check.

Early removal: No opt-in early-removal path targets this type.
## Component {#e-component span=12}

[Back to the entity index](block:entities-index) · Defined by this subgraph.

A component entity. Key is type.

| Property | Value |
| --- | --- |
| Federation key | `type` |
| How `_entities` resolves it | No `__resolveReference` in this repo. |
| Root queries that return it | None. |

**Fields (17)**

`type`, `weight`, `headline`, `subheadline`, `description`, `startTime`, `endTime`, `link`, `id`, `uuid`, `format`, `orientation`, `isFavoriteTeam`, `image`, `images`, `content`, `_id`.

The schema has no description for any of these 17 fields, so all are not documented.

**Field-dependent cache time**

Gateway `_entities` calls are ordinary requests on `/graphql`, so the response cache and cache-control rules apply to them.[](source:idx-graphql) The type hint applies to the `_entities` root field; the 240 s plugin default applies when the type has none. This was checked by running Apollo's plugin on the generated schema.

| If the entity selection includes | Whole-response cache time | Why |
| --- | --- | --- |
| Resolved through `_entities`, scalar fields only | 240 s | No `Component` type hint, so the 240 s default applies.[](source:idx-plugins) |
| Selecting `content.clips` | 30 s | `Content.clips` returns `Video`. The `Video` type carries `CACHE_TTL_MAP.LEGACY_DEFAULT_TTL`.[](source:video-type-hint) |
| A request that carries `x-cms-auth` | Not read from or written to the response cache | Internal requests skip the whole-response cache.[](source:idx-plugins) |

Type hint is `inheritMaxAge`.

**Per-entity Redis cache and early removal**

No per-entity Redis cache for this type was found in the loaders or type files. This is a search result, not a runtime check.

Early removal: No opt-in early-removal path targets this type.
## ConfigJson {#e-config-json span=12}

[Back to the entity index](block:entities-index) · Defined by this subgraph.

A JSON configuration document. Key is _id.

| Property | Value |
| --- | --- |
| Federation key | `_id` |
| How `_entities` resolves it | No `__resolveReference` in this repo. |
| Root queries that return it | [getConfigJsonByUri](block:q-get-config-json-by-uri) |

**Fields (12)**

`schemaVersion`, `tenant`, `uuid`, `cmsId`, `isPublished`, `language`, `title`, `created`, `changed`, `uri`, `jsonBlob`, `_id`.

The schema has no description for any of these 12 fields, so all are not documented.

**Field-dependent cache time**

Gateway `_entities` calls are ordinary requests on `/graphql`, so the response cache and cache-control rules apply to them.[](source:idx-graphql) The type hint applies to the `_entities` root field; the 240 s plugin default applies when the type has none. This was checked by running Apollo's plugin on the generated schema.

| If the entity selection includes | Whole-response cache time | Why |
| --- | --- | --- |
| Resolved through `_entities`, scalar fields only | 30 s | The `ConfigJson` type hint is used for the `_entities` call.[](source:idx-plugins) |
| A request that carries `x-cms-auth` | Not read from or written to the response cache | Internal requests skip the whole-response cache.[](source:idx-plugins) |

**Per-entity Redis cache and early removal**

No per-entity Redis cache for this type was found in the loaders or type files. This is a search result, not a runtime check.

Early removal: No opt-in early-removal path targets this type.
## Content {#e-content span=12}

[Back to the entity index](block:entities-index) · Defined by this subgraph.

A content entity. Key is hash, added by the custom hashKey directive.

| Property | Value |
| --- | --- |
| Federation key | `hash` |
| How `_entities` resolves it | No `__resolveReference` in this repo. |
| Root queries that return it | None. |

**Fields (20)**

`hash`, `weight`, `allowedTypes`, `filters`, `sort`, `clip`, `event`, `liveStream`, `league`, `tournament`, `team`, `product`, `form`, `show`, `image`, `item`, `stream`, `channelStream`, `_id`, `clips`.

The schema has no description for any of these 20 fields, so all are not documented.

**Field-dependent cache time**

Gateway `_entities` calls are ordinary requests on `/graphql`, so the response cache and cache-control rules apply to them.[](source:idx-graphql) The type hint applies to the `_entities` root field; the 240 s plugin default applies when the type has none. This was checked by running Apollo's plugin on the generated schema.

| If the entity selection includes | Whole-response cache time | Why |
| --- | --- | --- |
| Resolved through `_entities`, scalar fields only | 240 s | No `Content` type hint, so the 240 s default applies.[](source:idx-plugins) |
| Selecting `clips` | 30 s | `Content.clips` returns `Video`. The `Video` type carries `CACHE_TTL_MAP.LEGACY_DEFAULT_TTL`.[](source:video-type-hint) |
| A request that carries `x-cms-auth` | Not read from or written to the response cache | Internal requests skip the whole-response cache.[](source:idx-plugins) |

Type hint is `inheritMaxAge`.

**Per-entity Redis cache and early removal**

No per-entity Redis cache for this type was found in the loaders or type files. This is a search result, not a runtime check.

Early removal: No opt-in early-removal path targets this type.
## ContentBrand {#e-content-brand span=12}

[Back to the entity index](block:entities-index) · Defined by this subgraph.

The brand or source for content, primarily for External Articles (the schema description). The key is source.

| Property | Value |
| --- | --- |
| Federation key | `source` |
| How `_entities` resolves it | Has an explicit `__resolveReference` that decodes the `hash`.[](source:ref-brand) |
| Root queries that return it | [findContentBrandBySourceUrl](block:q-find-content-brand-by-source-url) |

**Fields (11)**

`tenant`, `uuid`, `cmsId`, `isPublished`, `isDeleted`, `language`, `brandSourceUrls`, `isPartner`, `logos`, `name`, `source`.

The schema has no description for any of these 11 fields, so all are not documented.

**Field-dependent cache time**

Gateway `_entities` calls are ordinary requests on `/graphql`, so the response cache and cache-control rules apply to them.[](source:idx-graphql) The type hint applies to the `_entities` root field; the 240 s plugin default applies when the type has none. This was checked by running Apollo's plugin on the generated schema.

| If the entity selection includes | Whole-response cache time | Why |
| --- | --- | --- |
| Resolved through `_entities`, scalar fields only | 86400 s | The `ContentBrand` type hint is used for the `_entities` call.[](source:idx-plugins) |
| A request that carries `x-cms-auth` | Not read from or written to the response cache | Internal requests skip the whole-response cache.[](source:idx-plugins) |

**Per-entity Redis cache and early removal**

| Cached item | TTL | Setting |
| --- | --- | --- |
| ContentBrand entity | 86400 s | `APP_CONFIG_CACHE_TTL_MAP_CONTENT_BRAND_MAX_AGE` overrides 86400.[](source:brand-ttl) |
| Brand resolved for ModuleMetaData.brand | 300 s | Fixed `MODULE_METADATA_BRAND_CACHE_TTL`.[](source:brand-ttl) |

Early removal: The Mongo change stream, only with `ENABLE_CACHE_INVALIDATION`, clears brand entity keys (including `modulemetadata-brand:` keys) and response-cache keys that end in `contentbrand`.[](source:inv-brand-redis)[](source:inv-brand-apollo)

Cache key fragments that can apply: the `contentbrand` marker when it contains brand or ModuleMetaData.
## FollowingMetadata {#e-following-metadata span=12}

[Back to the entity index](block:entities-index) · Defined by this subgraph.

Following labels and category logo for a tag. Key is uuid.

| Property | Value |
| --- | --- |
| Federation key | `uuid` |
| How `_entities` resolves it | No `__resolveReference` in this repo. |
| Root queries that return it | None. |

**Fields (5)**

| Field | Type | Description |
| --- | --- | --- |
| `primaryLabel` | `String` | not documented |
| `secondaryLabel` | `String` | not documented |
| `chipLabel` | `String` | not documented |
| `categoryLogo` | `Image` | not documented |
| `uuid` | `String!` | not documented |

**Field-dependent cache time**

Gateway `_entities` calls are ordinary requests on `/graphql`, so the response cache and cache-control rules apply to them.[](source:idx-graphql) The type hint applies to the `_entities` root field; the 240 s plugin default applies when the type has none. This was checked by running Apollo's plugin on the generated schema.

| If the entity selection includes | Whole-response cache time | Why |
| --- | --- | --- |
| Resolved through `_entities`, scalar fields only | 240 s | No `FollowingMetadata` type hint, so the 240 s default applies.[](source:idx-plugins) |
| A request that carries `x-cms-auth` | Not read from or written to the response cache | Internal requests skip the whole-response cache.[](source:idx-plugins) |

**Per-entity Redis cache and early removal**

No per-entity Redis cache for this type was found in the loaders or type files. This is a search result, not a runtime check.

Early removal: No opt-in early-removal path targets this type.
## GroupingHeader {#e-grouping-header span=12}

[Back to the entity index](block:entities-index) · Defined by this subgraph.

A grouping header used by channel component groupings. Key is id plus slug.

| Property | Value |
| --- | --- |
| Federation key | `id slug` |
| How `_entities` resolves it | No `__resolveReference` in this repo. |
| Root queries that return it | None. |

**Fields (10)**

`id`, `title`, `isDefault`, `isDomesticOnly`, `applicableGameStates`, `image`, `associatedTags`, `slug`, `gameStartTime`, `gameEndTime`.

Descriptions exist in the schema for 4 of these 10 fields; the rest are not documented.

| Documented field | Type | Description |
| --- | --- | --- |
| `associatedTags` | `[TagV2]` | Optional list of TagV2 associated with this GroupingHeader. Used to link a community tag to a channel component grouping via TagV2.slug. |
| `slug` | `String` | GameCast slug for this GroupingHeader |
| `gameStartTime` | `Date` | GameCast start time for this GroupingHeader |
| `gameEndTime` | `Date` | GameCast end time for this GroupingHeader |

**Field-dependent cache time**

Gateway `_entities` calls are ordinary requests on `/graphql`, so the response cache and cache-control rules apply to them.[](source:idx-graphql) The type hint applies to the `_entities` root field; the 240 s plugin default applies when the type has none. This was checked by running Apollo's plugin on the generated schema.

| If the entity selection includes | Whole-response cache time | Why |
| --- | --- | --- |
| Resolved through `_entities`, scalar fields only | 240 s | No `GroupingHeader` type hint, so the 240 s default applies.[](source:idx-plugins) |
| Selecting `associatedTags.menu` | 30 s | `TagV2.menu` returns `Menu`. The `Menu` type carries `CACHE_TTL_MAP.LEGACY_DEFAULT_TTL`.[](source:menu-hint) |
| A request that carries `x-cms-auth` | Not read from or written to the response cache | Internal requests skip the whole-response cache.[](source:idx-plugins) |

Type hint is `inheritMaxAge`.

**Per-entity Redis cache and early removal**

No per-entity Redis cache for this type was found in the loaders or type files. This is a search result, not a runtime check.

Early removal: No opt-in early-removal path targets this type.
## Page {#e-page span=12}

[Back to the entity index](block:entities-index) · Defined by this subgraph.

A CMS page, found by uri. Key is _id.

| Property | Value |
| --- | --- |
| Federation key | `_id` |
| How `_entities` resolves it | No `__resolveReference` in this repo. |
| Root queries that return it | [getPageByUri](block:q-get-page-by-uri) |

**Fields (17)**

`schemaVersion`, `tenant`, `uuid`, `cmsId`, `isPublished`, `language`, `type`, `uri`, `title`, `headline`, `body`, `created`, `changed`, `metatags`, `components`, `_id`, `componentsConnection`.

The schema has no description for any of these 17 fields, so all are not documented.

**Field-dependent cache time**

Gateway `_entities` calls are ordinary requests on `/graphql`, so the response cache and cache-control rules apply to them.[](source:idx-graphql) The type hint applies to the `_entities` root field; the 240 s plugin default applies when the type has none. This was checked by running Apollo's plugin on the generated schema.

| If the entity selection includes | Whole-response cache time | Why |
| --- | --- | --- |
| Resolved through `_entities`, scalar fields only | 30 s | The `Page` type hint is used for the `_entities` call.[](source:idx-plugins) |
| A request that carries `x-cms-auth` | Not read from or written to the response cache | Internal requests skip the whole-response cache.[](source:idx-plugins) |

**Per-entity Redis cache and early removal**

No per-entity Redis cache for this type was found in the loaders or type files. This is a search result, not a runtime check.

Early removal: No opt-in early-removal path targets this type.

Cache key fragments that can apply: `experience=` when the query text contains `groupings`, `groupingList` or `components`.
## StreamMetaData {#e-stream-meta-data span=12}

[Back to the entity index](block:entities-index) · Defined by this subgraph.

A stream metadata entry. Key is id.

| Property | Value |
| --- | --- |
| Federation key | `id` |
| How `_entities` resolves it | No `__resolveReference` in this repo. |
| Root queries that return it | None. |

**Fields (5)**

| Field | Type | Description |
| --- | --- | --- |
| `id` | `String` | not documented |
| `headline` | `String` | not documented |
| `subtype` | `String` | not documented |
| `weight` | `Float` | not documented |
| `_id` | `MongoID` | not documented |

**Field-dependent cache time**

Gateway `_entities` calls are ordinary requests on `/graphql`, so the response cache and cache-control rules apply to them.[](source:idx-graphql) The type hint applies to the `_entities` root field; the 240 s plugin default applies when the type has none. This was checked by running Apollo's plugin on the generated schema.

| If the entity selection includes | Whole-response cache time | Why |
| --- | --- | --- |
| Resolved through `_entities`, scalar fields only | 240 s | No `StreamMetaData` type hint, so the 240 s default applies.[](source:idx-plugins) |
| A request that carries `x-cms-auth` | Not read from or written to the response cache | Internal requests skip the whole-response cache.[](source:idx-plugins) |

Type hint is `inheritMaxAge`.

**Per-entity Redis cache and early removal**

No per-entity Redis cache for this type was found in the loaders or type files. This is a search result, not a runtime check.

Early removal: No opt-in early-removal path targets this type.
## TagV2 {#e-tag-v2 span=12}

[Back to the entity index](block:entities-index) · Defined by this subgraph.

A taxonomy tag. Keys are uuid, slug and hash.

| Property | Value |
| --- | --- |
| Federation keys | `uuid`, `slug`, `hash` |
| How `_entities` resolves it | Has an explicit `__resolveReference` that decodes the `hash` and loads the tag.[](source:ref-tag) |
| Root queries that return it | [getTagByForeignId](block:q-get-tag-by-foreign-id), [getTagByForeignIds](block:q-get-tag-by-foreign-ids), [getTagByUUID](block:q-get-tag-by-uuid), [getTagBySlugs](block:q-get-tag-by-slugs), [searchTagByMatchTermInternal](block:q-search-tag-by-match-term-internal), [searchGamecastsByLeagueAndDateInternal](block:q-search-gamecasts-by-league-and-date-internal) |

**Fields (47)**

`schemaVersion`, `isDeleted`, `tenant`, `uuid`, `cmsId`, `foreignId`, `isPublished`, `language`, `slug`, `type`, `displayName`, `description`, `shortName`, `abbreviation`, `eyebrow`, `ticketLink`, `isChannel`, `isFeatured`, `gameStatus`, `channelState`, `logo`, `followingMetadata`, `startTime`, `endTime`, `changed`, `updatedAt`, `root`, `parent`, `parents`, `children`, `colorPrimary`, `colorSecondary`, `isVisibleContentTool`, `isVisibleProgrammingTool`, `creatorTier`, `tagline`, `tagline2`, `sortBy`, `excludeFromMenus`, `gameEventId`, `hideFromApp`, `_id`, `hash`, `watchInfo`, `menu`, `locationRelatedTags`, `supportedSemanticIDs`.

Descriptions exist in the schema for 1 of these 47 fields; the rest are not documented.

| Documented field | Type | Description |
| --- | --- | --- |
| `supportedSemanticIDs` | `[SemanticID!]` | Section IDs the tag's channel supports (top-level + nested grouping components). Null = lookup failed (treat as allow); empty = no channel/sections. |

**Field-dependent cache time**

Gateway `_entities` calls are ordinary requests on `/graphql`, so the response cache and cache-control rules apply to them.[](source:idx-graphql) The type hint applies to the `_entities` root field; the 240 s plugin default applies when the type has none. This was checked by running Apollo's plugin on the generated schema.

| If the entity selection includes | Whole-response cache time | Why |
| --- | --- | --- |
| Resolved through `_entities`, scalar fields only | 240 s | No `TagV2` type hint, so the 240 s default applies.[](source:idx-plugins) |
| Selecting `menu` | 30 s | `TagV2.menu` returns `Menu`. The `Menu` type carries `CACHE_TTL_MAP.LEGACY_DEFAULT_TTL`.[](source:menu-hint) |
| A request that carries `x-cms-auth` | Not read from or written to the response cache | Internal requests skip the whole-response cache.[](source:idx-plugins) |

The type hint is commented out in the source, so a field that returns `TagV2` gets the 240 s default.[](source:tagv2-nohint) The `watchInfo` field calls the Affiliates API, which caches its response for 7200 s by default.[](source:affiliates)

**Per-entity Redis cache and early removal**

| Cached item | TTL | Setting |
| --- | --- | --- |
| TagV2 by UUID loader | 300 s | `APP_CONFIG_CACHE_TTL_MAP_TAGV_2_MAX_AGE` overrides 300.[](source:loader-tag) |

Early removal: No opt-in early-removal path targets TagV2. Entries expire by TTL.
## Tweet {#e-tweet span=12}

[Back to the entity index](block:entities-index) · Defined by this subgraph.

A stub entity. The key is declared with resolvable: false, so this subgraph never resolves a Tweet from a key. The type appears in searchContentLibrary results and in the mock mutation.

| Property | Value |
| --- | --- |
| Federation key | `id` (resolvable: false) |
| How `_entities` resolves it | Not resolvable by key (`resolvable: false`). |
| Root queries that return it | [searchContentLibrary](block:q-search-content-library) |

**Fields (1)**

| Field | Type | Description |
| --- | --- | --- |
| `id` | `ID!` | not documented |

**Field-dependent cache time**

Gateway `_entities` calls are ordinary requests on `/graphql`, so the response cache and cache-control rules apply to them.[](source:idx-graphql) The type hint applies to the `_entities` root field; the 240 s plugin default applies when the type has none. This was checked by running Apollo's plugin on the generated schema.

| If the entity selection includes | Whole-response cache time | Why |
| --- | --- | --- |
| Resolved through `_entities`, scalar fields only | 240 s | No `Tweet` type hint, so the 240 s default applies.[](source:idx-plugins) |
| A request that carries `x-cms-auth` | Not read from or written to the response cache | Internal requests skip the whole-response cache.[](source:idx-plugins) |

**Per-entity Redis cache and early removal**

No per-entity Redis cache for this type was found in the loaders or type files. This is a search result, not a runtime check.

Early removal: No opt-in early-removal path targets this type.
## Video {#e-video span=12}

[Back to the entity index](block:entities-index) · Defined by this subgraph.

A video document, distinct from VideoV2. Key is _id.

| Property | Value |
| --- | --- |
| Federation key | `_id` |
| How `_entities` resolves it | No `__resolveReference` in this repo. |
| Root queries that return it | [getAllVideos](block:q-get-all-videos), [getVideosByEventId](block:q-get-videos-by-event-id), [getVideoById](block:q-get-video-by-id), [getVideoByCmsId](block:q-get-video-by-cms-id), [getVideosByTeamId](block:q-get-videos-by-team-id) |

**Fields (20)**

`schemaVersion`, `tenant`, `uuid`, `cmsId`, `isPublished`, `language`, `thumbnail`, `mediaId`, `title`, `headline`, `subHeadline`, `duration`, `cardLabel`, `sortDate`, `collectionName`, `episodeNumber`, `tagging`, `created`, `changed`, `_id`.

The schema has no description for any of these 20 fields, so all are not documented.

**Field-dependent cache time**

Gateway `_entities` calls are ordinary requests on `/graphql`, so the response cache and cache-control rules apply to them.[](source:idx-graphql) The type hint applies to the `_entities` root field; the 240 s plugin default applies when the type has none. This was checked by running Apollo's plugin on the generated schema.

| If the entity selection includes | Whole-response cache time | Why |
| --- | --- | --- |
| Resolved through `_entities`, scalar fields only | 30 s | The `Video` type hint is used for the `_entities` call.[](source:idx-plugins) |
| A request that carries `x-cms-auth` | Not read from or written to the response cache | Internal requests skip the whole-response cache.[](source:idx-plugins) |

**Per-entity Redis cache and early removal**

No per-entity Redis cache for this type was found in the loaders or type files. This is a search result, not a runtime check.

Early removal: No opt-in early-removal path targets this type.
## VideoV2 {#e-video-v2 span=12}

[Back to the entity index](block:entities-index) · Defined by this subgraph.

A video with offerings and a video state. Keys are eventId and hash.

| Property | Value |
| --- | --- |
| Federation keys | `eventId`, `hash` |
| How `_entities` resolves it | Has an explicit `__resolveReference` that decodes the `hash` into tenant and eventId.[](source:ref-video) |
| Root queries that return it | [getAllVideosV2](block:q-get-all-videos-v2), [getVideoV2ByCmsId](block:q-get-video-v2-by-cms-id), [getVideoV2ById](block:q-get-video-v2-by-id), [getVideoV2ByEditId](block:q-get-video-v2-by-edit-id), [searchContentLibrary](block:q-search-content-library) |

**Fields (32)**

`schemaVersion`, `isDeleted`, `tenant`, `cmsId`, `uuid`, `eventId`, `title`, `description`, `headline`, `subHeadline`, `isPublished`, `playable`, `durationSeconds`, `height`, `width`, `contentType`, `videoSource`, `videoType`, `videoState`, `isPtScheduled`, `program`, `offering`, `deliverableImage`, `tags`, `createdDateTime`, `lastModifiedDateTime`, `created`, `changed`, `createdAt`, `updatedAt`, `_id`, `hash`.

The schema has no description for any of these 32 fields, so all are not documented.

**Field-dependent cache time**

Gateway `_entities` calls are ordinary requests on `/graphql`, so the response cache and cache-control rules apply to them.[](source:idx-graphql) The type hint applies to the `_entities` root field; the 240 s plugin default applies when the type has none. This was checked by running Apollo's plugin on the generated schema.

| If the entity selection includes | Whole-response cache time | Why |
| --- | --- | --- |
| Resolved through `_entities`, scalar fields only | 30 s | The `VideoV2` type hint is used for the `_entities` call.[](source:idx-plugins) |
| Selecting `videoState` | 10 s | `VideoV2.videoState`: field hint `CACHE_TTL_MAP.VIDEOV2_VIDEO_STATE`.[](source:videov2-hints) |
| Selecting `offering.editId` | 10 s | `Offering.editId`: field hint `CACHE_TTL_MAP.VIDEOV2_OFFERING_EDIT_ID`.[](source:videov2-hints) |
| A request that carries `x-cms-auth` | Not read from or written to the response cache | Internal requests skip the whole-response cache.[](source:idx-plugins) |

**Per-entity Redis cache and early removal**

| Cached item | TTL | Setting |
| --- | --- | --- |
| VideoV2 by event id loader | 300 s | `APP_CONFIG_CACHE_TTL_VIDEO_V2` overrides 300.[](source:loader-video) |
| VideoV2 state loader | 10 s | `APP_CONFIG_CACHE_TTL_VIDEO_VIDEOSTATE_V2` overrides 10.[](source:loader-videostate) |

Early removal: `POST /cache-invalidations` for `VIDEO_V2` clears the entity key, and the video-state key when state changed or no changed fields were sent, only with `ENABLE_CACHE_INVALIDATION_API`.[](source:inv-video)

Cache key fragments that can apply: the `contentbrand` marker when it contains brand or ModuleMetaData.
## Tag {#e-tag span=12}

[Back to the entity index](block:entities-index) · Extended from another subgraph.

An entity owned by another subgraph that this subgraph extends with one field, menu. Key is id.

| Property | Value |
| --- | --- |
| Federation key | `id` |
| How `_entities` resolves it | The `menu` field has a resolver that finds the Menu from the tag permalink (or its root permalink); there is no `__resolveReference`.[](source:ref-extend) |
| Root queries that return it | None. |

**Fields (4)**

| Field | Type | Description |
| --- | --- | --- |
| `id` | `ID!` | not documented |
| `permalink` | `String!` | not documented Federation: `@external`. |
| `root` | `Tag` | not documented Federation: `@external`. |
| `menu` | `Menu` | not documented Arguments: `tenant: Tenant!`. Federation: `@requires(fields: permalink root { permalink })`. |

**Field-dependent cache time**

Gateway `_entities` calls are ordinary requests on `/graphql`, so the response cache and cache-control rules apply to them.[](source:idx-graphql) The type hint applies to the `_entities` root field; the 240 s plugin default applies when the type has none. This was checked by running Apollo's plugin on the generated schema.

| If the entity selection includes | Whole-response cache time | Why |
| --- | --- | --- |
| Resolved through `_entities`, scalar fields only | 240 s | No `Tag` type hint, so the 240 s default applies.[](source:idx-plugins) |
| Selecting `menu` | 30 s | `Tag.menu` returns `Menu`. The `Menu` type carries `CACHE_TTL_MAP.LEGACY_DEFAULT_TTL`.[](source:menu-hint) |
| Selecting `menu.links.tags.menu` | 30 s | `TagV2.menu` returns `Menu`. The `Menu` type carries `CACHE_TTL_MAP.LEGACY_DEFAULT_TTL`.[](source:menu-hint) |
| A request that carries `x-cms-auth` | Not read from or written to the response cache | Internal requests skip the whole-response cache.[](source:idx-plugins) |

`menu` returns `Menu`, whose type hint is 30 s.[](source:menu-hint)

**Per-entity Redis cache and early removal**

No per-entity Redis cache for this type was found in the loaders or type files. This is a search result, not a runtime check.

Early removal: No opt-in early-removal path targets this type.
## ScoresLeague {#e-scores-league span=12}

[Back to the entity index](block:entities-index) · Extended from another subgraph.

An entity owned by another subgraph that this subgraph extends with tagV2. Key is id.

| Property | Value |
| --- | --- |
| Federation key | `id` |
| How `_entities` resolves it | The `tagV2` field resolves the league TagV2 from the league slug; there is no `__resolveReference`.[](source:ref-extend) |
| Root queries that return it | None. |

**Fields (3)**

| Field | Type | Description |
| --- | --- | --- |
| `id` | `String` | not documented |
| `slug` | `String` | not documented Federation: `@external`. |
| `tagV2` | `TagV2` | not documented Arguments: `tenant: Tenant!`. Federation: `@requires(fields: slug)`. |

**Field-dependent cache time**

Gateway `_entities` calls are ordinary requests on `/graphql`, so the response cache and cache-control rules apply to them.[](source:idx-graphql) The type hint applies to the `_entities` root field; the 240 s plugin default applies when the type has none. This was checked by running Apollo's plugin on the generated schema.

| If the entity selection includes | Whole-response cache time | Why |
| --- | --- | --- |
| Resolved through `_entities`, scalar fields only | 240 s | No `ScoresLeague` type hint, so the 240 s default applies.[](source:idx-plugins) |
| Selecting `tagV2.menu` | 30 s | `TagV2.menu` returns `Menu`. The `Menu` type carries `CACHE_TTL_MAP.LEGACY_DEFAULT_TTL`.[](source:menu-hint) |
| A request that carries `x-cms-auth` | Not read from or written to the response cache | Internal requests skip the whole-response cache.[](source:idx-plugins) |

**Per-entity Redis cache and early removal**

No per-entity Redis cache for this type was found in the loaders or type files. This is a search result, not a runtime check.

Early removal: No opt-in early-removal path targets this type.
## ScoresGame {#e-scores-game span=12}

[Back to the entity index](block:entities-index) · Extended from another subgraph.

An entity owned by another subgraph that this subgraph extends with gamecastTag. Key is id.

| Property | Value |
| --- | --- |
| Federation key | `id` |
| How `_entities` resolves it | No `__resolveReference` in this repo. Where `gamecastTag` is resolved is not verified here. |
| Root queries that return it | None. |

**Fields (3)**

| Field | Type | Description |
| --- | --- | --- |
| `id` | `String` | not documented |
| `gamecast` | `String` | not documented Federation: `@external`. |
| `gamecastTag` | `TagV2` | Returns the tag for a given game's gamecast slug Arguments: `tenant: Tenant!`. Federation: `@requires(fields: gamecast)`. |

**Field-dependent cache time**

Gateway `_entities` calls are ordinary requests on `/graphql`, so the response cache and cache-control rules apply to them.[](source:idx-graphql) The type hint applies to the `_entities` root field; the 240 s plugin default applies when the type has none. This was checked by running Apollo's plugin on the generated schema.

| If the entity selection includes | Whole-response cache time | Why |
| --- | --- | --- |
| Resolved through `_entities`, scalar fields only | 240 s | No `ScoresGame` type hint, so the 240 s default applies.[](source:idx-plugins) |
| Selecting `gamecastTag.menu` | 30 s | `TagV2.menu` returns `Menu`. The `Menu` type carries `CACHE_TTL_MAP.LEGACY_DEFAULT_TTL`.[](source:menu-hint) |
| A request that carries `x-cms-auth` | Not read from or written to the response cache | Internal requests skip the whole-response cache.[](source:idx-plugins) |

**Per-entity Redis cache and early removal**

No per-entity Redis cache for this type was found in the loaders or type files. This is a search result, not a runtime check.

Early removal: No opt-in early-removal path targets this type.
## ExternalArticle {#e-external-article span=12}

[Back to the entity index](block:entities-index) · Extended from another subgraph.

An article owned by another subgraph. This subgraph adds brand, resolved from source and providerName. Key is id.

| Property | Value |
| --- | --- |
| Federation key | `id` |
| How `_entities` resolves it | No `__resolveReference` in this repo. |
| Root queries that return it | None. |

**Fields (4)**

| Field | Type | Description |
| --- | --- | --- |
| `id` | `ID!` | not documented |
| `source` | `String!` | not documented Federation: `@external`. |
| `providerName` | `String!` | not documented Federation: `@external`. |
| `brand` | `ContentBrand` | not documented Arguments: `tenant: Tenant!`. Federation: `@requires(fields: source providerName)`. |

**Field-dependent cache time**

Gateway `_entities` calls are ordinary requests on `/graphql`, so the response cache and cache-control rules apply to them.[](source:idx-graphql) The type hint applies to the `_entities` root field; the 240 s plugin default applies when the type has none. This was checked by running Apollo's plugin on the generated schema.

| If the entity selection includes | Whole-response cache time | Why |
| --- | --- | --- |
| Resolved through `_entities`, scalar fields only | 240 s | No `ExternalArticle` type hint, so the 240 s default applies.[](source:idx-plugins) |
| A request that carries `x-cms-auth` | Not read from or written to the response cache | Internal requests skip the whole-response cache.[](source:idx-plugins) |

`brand` returns `ContentBrand` (86400 s type hint), which does not lower a 240 s response.

**Per-entity Redis cache and early removal**

No per-entity Redis cache for this type was found in the loaders or type files. This is a search result, not a runtime check.

Early removal: Brand changes can clear related responses when `ENABLE_CACHE_INVALIDATION` is on.[](source:inv-brand-apollo)

Cache key fragments that can apply: the `contentbrand` marker when it contains brand or ModuleMetaData.
## ScoresEvent {#e-scores-event span=12}

[Back to the entity index](block:entities-index) · Extended from another subgraph.

An entity owned by another subgraph that this subgraph extends with gamecastTag. Key is id.

| Property | Value |
| --- | --- |
| Federation key | `id` |
| How `_entities` resolves it | No `__resolveReference` in this repo. Where `gamecastTag` is resolved is not verified here. |
| Root queries that return it | None. |

**Fields (3)**

| Field | Type | Description |
| --- | --- | --- |
| `id` | `String` | not documented |
| `gamecast` | `String` | not documented Federation: `@external`. |
| `gamecastTag` | `TagV2` | Returns the tag for a given event's gamecast slug Arguments: `tenant: Tenant!`. Federation: `@requires(fields: gamecast)`. |

**Field-dependent cache time**

Gateway `_entities` calls are ordinary requests on `/graphql`, so the response cache and cache-control rules apply to them.[](source:idx-graphql) The type hint applies to the `_entities` root field; the 240 s plugin default applies when the type has none. This was checked by running Apollo's plugin on the generated schema.

| If the entity selection includes | Whole-response cache time | Why |
| --- | --- | --- |
| Resolved through `_entities`, scalar fields only | 240 s | No `ScoresEvent` type hint, so the 240 s default applies.[](source:idx-plugins) |
| Selecting `gamecastTag.menu` | 30 s | `TagV2.menu` returns `Menu`. The `Menu` type carries `CACHE_TTL_MAP.LEGACY_DEFAULT_TTL`.[](source:menu-hint) |
| A request that carries `x-cms-auth` | Not read from or written to the response cache | Internal requests skip the whole-response cache.[](source:idx-plugins) |

**Per-entity Redis cache and early removal**

No per-entity Redis cache for this type was found in the loaders or type files. This is a search result, not a runtime check.

Early removal: No opt-in early-removal path targets this type.
## ModuleMetaData {#e-module-meta-data span=12}

[Back to the entity index](block:entities-index) · Shared with another subgraph; author is overridden here.

Metadata for a video module, owned by another subgraph. This subgraph overrides its author field and resolves its brand. The key is hash.

| Property | Value |
| --- | --- |
| Federation key | `hash` |
| How `_entities` resolves it | The repo has no `__resolveReference` for it. The `brand` resolver decodes the `hash` (tenant, source, providerName, slug) itself.[](source:module-brand) `author` is `@requires` `videoContentId` and `tenant` and uses `@override(from: "content-modules-api")`.[](source:module-author) |
| Root queries that return it | None. |

**Fields (5)**

| Field | Type | Description |
| --- | --- | --- |
| `hash` | `String!` | not documented |
| `videoContentId` | `String` | not documented Federation: `@external`. |
| `tenant` | `Tenant` | not documented. Values: `aewGame`, `bleacherReport`, `estadioArgentina`, `estadioBrazil`, `estadioChile`, `ncaa`. Federation: `@external`. |
| `brand` | `ContentBrand` | not documented |
| `author` | `TagV2` | not documented Federation: `@requires(fields: videoContentId tenant)`, `@override(from: content-modules-api)`. |

**Field-dependent cache time**

Gateway `_entities` calls are ordinary requests on `/graphql`, so the response cache and cache-control rules apply to them.[](source:idx-graphql) The type hint applies to the `_entities` root field; the 240 s plugin default applies when the type has none. This was checked by running Apollo's plugin on the generated schema.

| If the entity selection includes | Whole-response cache time | Why |
| --- | --- | --- |
| Resolved through `_entities`, scalar fields only | 240 s | No `ModuleMetaData` type hint, so the 240 s default applies.[](source:idx-plugins) |
| Selecting `author.menu` | 30 s | `TagV2.menu` returns `Menu`. The `Menu` type carries `CACHE_TTL_MAP.LEGACY_DEFAULT_TTL`.[](source:menu-hint) |
| A request that carries `x-cms-auth` | Not read from or written to the response cache | Internal requests skip the whole-response cache.[](source:idx-plugins) |

`author` declares `@cacheControl(maxAge: 300)` (default; `APP_CONFIG_CACHE_TTL_MAP_MODULE_META_DATA_AUTHOR_MAX_AGE` overrides it) and `brand` returns `ContentBrand` (86400 s type hint). Neither is below the 240 s default of an `_entities` call, so neither lowers the response.

`brand` behavior in code:[](source:module-brand)

- It is null when the hash is missing, undecodable or has no source.
- It is also null when the hash slug is not the home-tab slug and an author tag exists.
- A source of `EXTERNAL_ARTICLE_NO_SOURCE` returns the default ContentBrand.
- Any other source goes through a 300 s cache lookup, with the default ContentBrand as the fallback.

**Per-entity Redis cache and early removal**

| Cached item | TTL | Setting |
| --- | --- | --- |
| ModuleMetaData.author tag data | 300 s | `APP_CONFIG_CACHE_TTL_MAP_MODULE_META_DATA_AUTHOR_MAX_AGE` overrides 300.[](source:loader-author) |
| ModuleMetaData.brand | 300 s | Fixed `MODULE_METADATA_BRAND_CACHE_TTL`.[](source:brand-ttl) |

Early removal: Brand changes clear `modulemetadata-brand:` keys and `contentbrand` response keys when `ENABLE_CACHE_INVALIDATION` is on.[](source:inv-brand-redis)

Cache key fragments that can apply: the `contentbrand` marker when it contains brand or ModuleMetaData.
## What is not documented or not verified {#gaps span=12}

- Descriptions: the generated schema lacks one for 564 of 584 type fields, 137 of 169 query arguments and 8 of 41 input fields. Those cells say not documented.
- Nested object types are named but not expanded on query pages.
- Environment overrides: deployed TTL values are not documented. Numbers here are code and checked-in config defaults.[](source:ttl-config)
- Whether each root resolver reads the per-entity loader caches is not verified.
- Which subgraphs send `_entities` for each type is not documented.
- The cache-time model was verified with stub resolvers, not against a running deployment.
- The Mutation type is absent in checked-in config; its schema text comes from source, not from generated SDL.
