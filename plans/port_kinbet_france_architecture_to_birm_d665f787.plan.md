---
name: Port kinbet_France architecture to birm
overview: Bring template 3/birm into alignment with kinbet_France requirements (client-only API fetching, OffersContext, offer-based casino redirect, Next 16 tooling) and port the unified content.md and Figma token sync pipeline without modifying birm UI blocks yet.
todos:
  - id: client-only-games-fetch
    content: Remove server-side getGames (delete src/app/api/api.ts), make src/app/page.tsx sync, and move games fetch into client TopGamesSection.tsx
    status: completed
  - id: offers-context-and-images
    content: Replace WebsiteProvider with OffersContext (loading, country, offers, firstOffer), update layout.tsx, useFirstOffer, TopCasinoSection skeletons, ButtonLinkFirstOffer, and CardCasino/TopGameBlock image & click guards
    status: completed
  - id: api-url-and-interfaces
    content: Update apiUrl.ts (keeping logo_light_bucket for offers + adding payment/provider bucket helpers) and mainInterfaces.ts
    status: completed
  - id: casino-redirect-and-404
    content: Refactor src/app/casino/[...id]/page.tsx to use useOffers() without sessionStorage or '/' fallback, and add src/app/[...rest]/page.tsx catch-all 404
    status: completed
  - id: port-figma-sync
    content: Replace scripts/sync-theme-from-figma.mjs with scripts/sync-tokens.mjs supporting .env FIGMA_VARIABLES, gradients/rgba, and typography tokens into src/app/styles/tokens.css
    status: completed
  - id: port-content-sync-and-pages
    content: Replace scripts/sync-content-from-md.mjs with zero-dep scripts/sync-content.mjs parsing unified content.md into birm JSON data + robots.txt + sitemap.xml, and update routes/pageMetadata/NavBlock to match content.md pages (flagging duplicate Privacy Policy where Terms belongs)
    status: completed
  - id: tooling-config-and-verify
    content: Update birm package.json (Next 16 eslint, scripts, remove remark deps), next.config.ts (Referrer-Policy), layout.tsx/pageMetadata.ts (en-GB locale & icons), and verify with yarn lint, yarn build, and runtime curls
    status: completed
isProject: false
---

# План переноса требований и логики синка из kinbet_France в template 3/birm

## Цель и ограничения

Перенести технические требования проекта `kinbet_France` (и правил [casino-next16-migration.mdc](/Users/anatoli/Desktop/myMono/template 1/casino-next16-migration.mdc)) и логику синхронизации контента/Figma в целевой проект [template 3/birm](/Users/anatoli/Desktop/myMono/template 3/birm):
- Существующие визуальные блоки и CSS-модули в `birm` (`CasinoIntroSection`, `LastSection`, `FeaturesSlider`, `InfoSectionAfterFaq`, `FaqSection` и т.д.) не переделываем — меняем только инфраструктуру, сетевую логику, редиректы, конфиги, роуты страниц под `content.md` и скрипты синка.
- В `apiOfferLogoUrl` сохраняем `offer.logo_light_bucket ?? ''` (под светлые карточки в `birm`).

## Целевая схема потоков данных

```mermaid
flowchart LR
  subgraph buildSync [Sync Scripts]
    contentMd[content.md] --> syncContent[scripts/sync-content.mjs]
    figmaJson[figma-variables.json] --> syncTokens[scripts/sync-tokens.mjs]
    syncContent --> dataJson[src/app/data/*.json]
    syncContent --> seoFiles[public/robots.txt + sitemap.xml]
    syncTokens --> tokensCss[src/app/styles/tokens.css]
  end

  subgraph runtime [Client Runtime]
    browser[Browser] -->|1x GET| proxyWebsite["/api/website/get-website/SITE_ID"]
    browser -->|1x GET| proxyGames["/api/website/get-games/gambling?view=vertical"]
    proxyWebsite --> routeHandler["src/app/api/website/[...path]/route.ts"]
    proxyGames --> routeHandler
    routeHandler -->|X-API-Key + src-client-ip| upstream[API_HOST]
  end
```

## 1. Убрать серверную загрузку и перевести всё на клиентский fetch

- Удалить [src/app/api/api.ts](/Users/anatoli/Desktop/myMono/template 3/birm/src/app/api/api.ts) (прямой серверный `fetch` к upstream API).
- В [src/app/page.tsx](/Users/anatoli/Desktop/myMono/template 3/birm/src/app/page.tsx) убрать `async` и `await getGames('gambling')`; рендерить `<TopGamesSection />` без пропа `data`.
- В [src/app/components/sections/topGamesSection/TopGamesSection.tsx](/Users/anatoli/Desktop/myMono/template 3/birm/src/app/components/sections/topGamesSection/TopGamesSection.tsx) перенести загрузку игр на клиент через `useEffect` → `fetch('/api/website/get-games/gambling?view=vertical')` с флагом отмены `cancelled` (как в [kinbet_France TopGamesSection.tsx](/Users/anatoli/Desktop/myMono/template 1/kinbet_France/src/app/components/sections/topGamesSection/TopGamesSection.tsx)). Не блокировать рендер игр условием `if (!offer) return null` — показывать игры сразу после загрузки, а `BlockLink` и кнопку `All Games` рендерить при наличии `firstOffer`.

## 2. Заменить WebsiteProvider на OffersContext и выровнять серверные картинки

- Заменить [src/app/context/WebsiteProvider.tsx](/Users/anatoli/Desktop/myMono/template 3/birm/src/app/context/WebsiteProvider.tsx) на `src/app/context/OffersContext.tsx` (по образцу [kinbet_France OffersContext.tsx](/Users/anatoli/Desktop/myMono/template 1/kinbet_France/src/app/context/OffersContext.tsx)):
  - Один клиентский запрос `/api/website/get-website/${idSite}` в `useEffect` с `cancelled` cleanup.
  - Отдавать `{ country, offers, firstOffer, loading }`.
- Обновить потребителей контекста:
  - [src/app/layout.tsx](/Users/anatoli/Desktop/myMono/template 3/birm/src/app/layout.tsx) — обернуть `{children}` в `<OffersProvider>`.
  - [src/app/hooks/useFirstOffer.ts](/Users/anatoli/Desktop/myMono/template 3/birm/src/app/hooks/useFirstOffer.ts) — возвращать `firstOffer` из `useOffers()`.
  - [src/app/components/sections/topCasinoSection/TopCasinoSection.tsx](/Users/anatoli/Desktop/myMono/template 3/birm/src/app/components/sections/topCasinoSection/TopCasinoSection.tsx) — использовать `useOffers()`, добавить состояние загрузки (скелетоны пока `loading && offers.length === 0`).
  - [src/app/components/buttons/ButtonLinkFirstOffer.tsx](/Users/anatoli/Desktop/myMono/template 3/birm/src/app/components/buttons/ButtonLinkFirstOffer.tsx) — пока `loading || !firstOffer`, рендерить `<span className={classes}>{text}</span>` вместо битой ссылки `<Link href="#" target="_blank">`.
- Серверные картинки и карточки:
  - В [src/app/utils/apiUrl.ts](/Users/anatoli/Desktop/myMono/template 3/birm/src/app/utils/apiUrl.ts) оставить `apiOfferLogoUrl` на `offer.logo_light_bucket ?? ''` и `apiGameImageUrl` на `game.image_bucket ?? ''` (убрать лишние поля `'logo'` / `'image'` из `Pick<>`), добавить `apiPaymentImageUrl` и `apiProviderImageUrl` (`image_bucket ?? ''`), расширить [src/app/interfaces/mainInterfaces.ts](/Users/anatoli/Desktop/myMono/template 3/birm/src/app/interfaces/mainInterfaces.ts) интерфейсами `IPayments` и `IProviders`.
  - В [src/app/components/sections/topCasinoSection/CardCasino.tsx](/Users/anatoli/Desktop/myMono/template 3/birm/src/app/components/sections/topCasinoSection/CardCasino.tsx) предотвратить двойной редирект при клике по кнопке (`if ((e.target as HTMLElement).closest('a')) return;`), добавить защиту от пустого `src` у `<Image />` и проп `priority` для первых карточек; аналогично защитить пустой `src` в [src/app/components/sections/topGamesSection/TopGameBlock.tsx](/Users/anatoli/Desktop/myMono/template 3/birm/src/app/components/sections/topGamesSection/TopGameBlock.tsx).

## 3. Исправить редирект `/casino/[...id]` и 404 catch-all

- В [src/app/casino/[...id]/page.tsx](/Users/anatoli/Desktop/myMono/template 3/birm/src/app/casino/[...id]/page.tsx) заменить чтение `sessionStorage` и фолбэк-редирект на `/` логикой из [kinbet_France casino/[...id]/page.tsx](/Users/anatoli/Desktop/myMono/template 1/kinbet_France/src/app/casino/[...id]/page.tsx):
  - Читать `id` через `useParams<{ id?: string[] }>()`, искать оффер в `offers` из `useOffers()`.
  - Если `loading` или оффер с таким `id` не найден — ничего не делать (не редиректить на `/` и не подставлять `offers[0]`).
  - Передавать `<Header isHomePage={false} />`.
- Добавить catch-all страницу `src/app/[...rest]/page.tsx` по аналогии с [kinbet_France [...rest]/page.tsx](/Users/anatoli/Desktop/myMono/template 1/kinbet_France/src/app/[...rest]/page.tsx).

## 4. Перенести логику синка Figma (`scripts/sync-tokens.mjs`)

- Заменить [scripts/sync-theme-from-figma.mjs](/Users/anatoli/Desktop/myMono/template 3/birm/scripts/sync-theme-from-figma.mjs) на `scripts/sync-tokens.mjs` по образцу [kinbet_France sync-tokens.mjs](/Users/anatoli/Desktop/myMono/template 1/kinbet_France/scripts/sync-tokens.mjs):
  - Читать путь файла из `FIGMA_VARIABLES` в `.env` (по умолчанию `figma-variables.json`), запускать с `--env-file=.env`.
  - Поддержать любые CSS-значения цветов (6/8-значный hex с альфой, `rgba(...)`, `linear-gradient(...)`) вместо жёсткого `normalizeHex`.
  - Парсить типографику Figma (`Desktop/*`, `Mobile/*`) → извлекать семейства шрифтов, `--font-size-*`, `--font-size-*-mobile`, `--line-height-b1`, `--line-height-b1-mobile` и делать upsert в [src/app/styles/tokens.css](/Users/anatoli/Desktop/myMono/template 3/birm/src/app/styles/tokens.css), не ломая специфичные токены `birm` (`--gold-gradient`, `--table-head-*` и т.д.).
  - Маппинг ключей Figma сделать совместимым с форматом `kinbet_France` (`Monobrand/main color/*`, `Monobrand/Button/*`, `Monobrand/accent/*`, `Stroke/*`).

## 5. Перенести логику синка контента и разбивку на страницы из `content.md` (`scripts/sync-content.mjs`)

В [birm/content.md](/Users/anatoli/Desktop/myMono/template 3/birm/content.md) обнаружены 7 уникальных страниц + 1 дубль:
- `/` — `Casino Birmingham Review | Resort and Online Casino` (секции: `What makes this casino different?`, `Who will benefit?`, `Responsible gambling`, `Frequently asked questions`)
- Страница 2 (`/resorts-world` или `/resorts`) — `Resorts World Birmingham Review | Hotel, Dining and Leisure` (+ `First-visit FAQ`)
- Страница 3 (`/casino-review` или `/casino-games`) — `Resorts World Birmingham Casino Review | Games and Rewards` (+ `Casino visitor FAQ`)
- Страница 4 (`/online-casino`) — `Birmingham Casino Online | Games, Rewards and Withdrawals` (+ `Frequently asked questions`)
- Страница 5 (`/best-casinos`) — `Best Casino in Birmingham | Compare Games, Dining and Hours` (+ `Frequently asked questions`)
- `/faq` — `Casino Birmingham UK | Frequently Asked Questions` (10 вопросов в H2)
- `/privacy` — `Birmingham Online Casino | Privacy Policy`
- **Важно (проблема в исходном `content.md`):** блок на строках 817–959 полностью дублирует `Privacy Policy` вместо `Terms`. Перед запуском синка нужно заменить дубль на текст `Terms` (скрипт при этом будет проверять отсутствие дублей страниц, как в `kinbet_France`).

Изменения в скрипте и роутинге страниц:
- Заменить [scripts/sync-content-from-md.mjs](/Users/anatoli/Desktop/myMono/template 3/birm/scripts/sync-content-from-md.mjs) на беззависимостный `scripts/sync-content.mjs` на базе парсера из [kinbet_France sync-content.mjs](/Users/anatoli/Desktop/myMono/template 1/kinbet_France/scripts/sync-content.mjs):
  - Читать `CONTENT_MD` (по умолчанию `content.md`) и `NEXT_PUBLIC_SITE_URL` / `NEXT_PUBLIC_SITE_NAME` из `.env`.
  - Делить `content.md` на страницы по `**Title:**` / `Title:`, очищать префиксы `H1:` / `H2:` / `H3:` и экранирования (`\|`, `1\.`), парсить абзацы, списки (`list-dotted`, `list-number`), GFM-таблицы и вложенные FAQ-секции.
  - Пока блоки `birm` не переделаны, генерировать данные в существующем JSON-формате (`src/app/data/siteMeta.json`, `dataCasinoIntro.json`, `dataCasinoInfo.json`, `dataSupport.json`, `dataAfterFaq.json`, `dataLast.json`, `dataFaq.json`, `dataFooter.json`, `src/app/data/pages/*.json`) — так все текущие компоненты продолжат работать без переделки вёрстки.
  - Автоматически генерировать [public/sitemap.xml](/Users/anatoli/Desktop/myMono/template 3/birm/public/sitemap.xml) (только `<loc>` по реальным маршрутам) и [public/robots.txt](/Users/anatoli/Desktop/myMono/template 3/birm/public/robots.txt) (`Disallow: /casino/`, без `Host:`), а также форматировать сгенерированные файлы через Prettier.
- Привести маршруты страниц (`src/app/<slug>/page.tsx`), [src/app/utils/pageMetadata.ts](/Users/anatoli/Desktop/myMono/template 3/birm/src/app/utils/pageMetadata.ts) и ссылки в [src/app/components/layout/navBlock/NavBlock.tsx](/Users/anatoli/Desktop/myMono/template 3/birm/src/app/components/layout/navBlock/NavBlock.tsx) в соответствие с новой разбивкой страниц из `content.md` (убрать лишние страницы Crown Casino: `rewards-program`, `app`, `rules-and-payouts`).

## 6. Зависимости, конфиг Next 16, локаль и проверка

- В [package.json](/Users/anatoli/Desktop/myMono/template 3/birm/package.json):
  - Исправить `"lint": "eslint ."`, обновить `eslint-config-next` с `^15.4.0` до `16.2.2`, выровнять `react`/`react-dom` до `^19.2.3`.
  - Обновить скрипты: `"sync:content": "node --env-file=.env scripts/sync-content.mjs"`, `"sync:tokens": "node --env-file=.env scripts/sync-tokens.mjs"`, `"sync": "yarn sync:tokens && yarn sync:content"`.
  - Удалить неиспользуемые после отказа от `remark` devDependencies (`unified`, `remark-parse`, `remark-gfm`, `remark-stringify`, `mdast-util-to-string`, `unist-util-visit`, `@babel/core`, `webpack`).
- В [next.config.ts](/Users/anatoli/Desktop/myMono/template 3/birm/next.config.ts) привести `Referrer-Policy` к `no-referrer` (как в `kinbet_France`).
- В [src/app/layout.tsx](/Users/anatoli/Desktop/myMono/template 3/birm/src/app/layout.tsx) и [src/app/utils/pageMetadata.ts](/Users/anatoli/Desktop/myMono/template 3/birm/src/app/utils/pageMetadata.ts) поменять локаль `en-AU`/`en_AU` на `en-GB`/`en_GB`, подключить иконки из `public/icons/icon*.png` и очистить остатки `Crown Casino` (в т.ч. `alt` в `LastSection.tsx`).
- Обновить `.env` в `birm` актуальными `NEXT_PUBLIC_SITE_ID`, `NEXT_PUBLIC_SITE_NAME`, `NEXT_PUBLIC_SITE_URL` (и при необходимости `API_HOST` / `API_TOKEN`).
- Провести финальную проверку в `template 3/birm`: `yarn install`, `yarn sync:content` (и `yarn sync:tokens` после добавления `figma-variables.json`), `yarn lint`, `yarn build`, `yarn start -- -p PORT`, проверить `curl /` и `curl /api/website/get-website/<SITE_ID>`, а в DevTools Network убедиться, что уходит ровно один `get-website` и клиентский `get-games`.