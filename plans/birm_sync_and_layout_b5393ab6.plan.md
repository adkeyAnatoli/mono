---
name: Birm sync and layout
overview: Adapt the Figma and content sync scripts to the files now in birm, restyle the homepage to match the desktop and mobile screenshots, and copy the plans into the birm folder.
todos:
  - id: copy-plans
    content: Copy port_kinbet_france_architecture_to_birm_d665f787.plan.md and this plan into template 3/birm/plans/
    status: in_progress
  - id: adapt-token-sync
    content: Retarget scripts/sync-tokens.mjs to the actual figma-variables.json keys (light theme,
    status: pending
  - id: resync-content
    content: Update scripts/sync-content.mjs so homepage JSON matches the screenshot sections without duplicates (intro, table, two tabbed sections, FAQ), then run yarn sync:content for casino-birmingham.com
    status: pending
  - id: homepage-layout
    content: Update homepage sections, header, hero, TopCasinos carousel cards, CasinoIntroSection (with slot3.webp + light card), TopGamesSection (5x2 desktop / 3x2 mobile), table section, two ContentTabs sections (Who Will Benefit + Responsible Gambling), FAQ accordion, and dark
    status: pending
  - id: verify-screens
    content: Run yarn lint and yarn build, then compare / at 1440px and 576px with both PNG files and verify /resorts, /faq, and single get-website + client get-games in Network
    status: pending
isProject: false
---

# Синк Figma и контента, вёрстка главной по скриншотам

## Что уже есть

В [template 3/birm](/Users/anatoli/Desktop/myMono/template 3/birm) уже лежат:
- [figma-variables.json](/Users/anatoli/Desktop/myMono/template 3/birm/figma-variables.json), [content.md](/Users/anatoli/Desktop/myMono/template 3/birm/content.md) и два скриншота главной: `Casino Barcelona Online Desktop 1440.png` и `Casino Barcelona Online Mobile 576.png`.
- В [.env](/Users/anatoli/Desktop/myMono/template 3/birm/.env) уже стоят `NEXT_PUBLIC_SITE_ID=1467` и `NEXT_PUBLIC_SITE_URL=casino-birmingham.com`, но [siteMeta.json](/Users/anatoli/Desktop/myMono/template 3/birm/src/app/data/siteMeta.json), [robots.txt](/Users/anatoli/Desktop/myMono/template 3/birm/public/robots.txt) и [sitemap.xml](/Users/anatoli/Desktop/myMono/template 3/birm/public/sitemap.xml) ещё не перегенерированы (там остаётся `crowncasino-online.com`).
- В [public/svg/logo.svg](/Users/anatoli/Desktop/myMono/template 3/birm/public/svg/logo.svg) уже лежит новый красный логотип `Casino BIRMINGHAM` (`187x40`, размеры в [Header.tsx](/Users/anatoli/Desktop/myMono/template 3/birm/src/app/components/layout/Header.tsx) уже обновлены), а в [public/sectionImg/slot3.webp](/Users/anatoli/Desktop/myMono/template 3/birm/public/sectionImg/slot3.webp) есть картинка рулетки с фишками.

Текущий [scripts/sync-tokens.mjs](/Users/anatoli/Desktop/myMono/template 3/birm/scripts/sync-tokens.mjs) рассчитан на ключи `kinbet_France` (`Monobrand/main color/blocks`, `Mobile/H1`, `Desktop/H2`) и упадёт на текущем `figma-variables.json`.

## 1. Перенести планы в папку birm

Скопировать в `template 3/birm/plans/`:
- выполненный план переноса: `port_kinbet_france_architecture_to_birm_d665f787.plan.md`
- этот план: `birm_sync_and_layout_b5393ab6.plan.md`

## 2. Подогнать `scripts/sync-tokens.mjs` под текущий `figma-variables.json` и скриншоты

Переписать маппинг в [scripts/sync-tokens.mjs](/Users/anatoli/Desktop/myMono/template 3/birm/scripts/sync-tokens.mjs) на реальные ключи из [figma-variables.json](/Users/anatoli/Desktop/myMono/template 3/birm/figma-variables.json) и светлую тему со скриншотов:
- `Monobrand/main color/BG` (`#EBEBEB`) → `--main-bg`, `--bg-red-gradient`, `--bg-section-second` (светлый фон страницы и секций).
- `Monobrand/White/100%` / `White/100%` (`#FFFFFF`) и `Monobrand/main color/footer color` (`#FCFCFC`) → `--bg-header` (белая шапка, как на обоих скриншотах), `--color-white`, белый текст на кнопках и в десктопном герое.
- `Monobrand/main color/first color` (`#3C3C3C`) → `--bg-footer` (тёмно-серый футер, как на обоих скриншотах).
- `Monobrand/main color/second color` (`#F9FAFB`) → `--table-body`, `--payments-table-body`, фон светлых карточек (карточки казино, обзор, таблица, FAQ).
- `Monobrand/main color/text` (`#2A2A2A`), `50%` (`#00000080`) → основной цвет заголовков и текста (`--color-black`, `--top-casino-text-color`, `--faq-question-color`, `--faq-text-color`, `--table-body-color`, `--last-text-color`).
- `Monobrand/Button/Large` и `Monobrand/accent/100%` (`#EF4141`) → `--button-primary-bg`, `--color-purple`, `--border-yellow` (красная основная кнопка, бейдж `Welcome Bonus`, активный таб, иконки `+`/`-` в FAQ, красная точка пагинации). `--button-primary-color` → `#FFFFFF`.
- `Monobrand/Button/Small` (`#1863DC`) → `--button-secondary-bg`, `--button-secondary-color` → `#FFFFFF` (синие кнопки `Play Now` и `Claim Bonus`).
- `Monobrand/Button/Black 20%` (`#00000033`) → `--after-element-second`.
- Скругления и кнопка: заменить `0px` радиусы в [tokens.css](/Users/anatoli/Desktop/myMono/template 3/birm/src/app/styles/tokens.css) на скругления со скриншотов (`8px`/`12px`), а в [globals.css](/Users/anatoli/Desktop/myMono/template 3/birm/src/app/globals.css) перевести `.button-primary` с `var(--gold-gradient)` на `var(--button-primary-bg)`.

Типографика:
- В `figma-variables.json` есть только desktop-переменные: `Desktop/H1` (Gill Sans Bold 44), `Desktop/H3` (32), `Desktop/H4` (24), `Desktop/Welcome` (30), `Desktop/Slogan` (16), `Desktop/B1-20` (Roboto Medium 20 / line-height 40), `Desktop/Card Block` (20). Ключей `Desktop/H2` и `Mobile/*` нет — в скрипте не падать на их отсутствии, брать H2 от H1/H3 по скриншоту, а мобильные размеры задать аккуратно под 576px.
- В [layout.tsx](/Users/anatoli/Desktop/myMono/template 3/birm/src/app/layout.tsx) и [globals.css](/Users/anatoli/Desktop/myMono/template 3/birm/src/app/globals.css) задать `--font-family-main: 'Gill Sans', 'Gill Sans MT', var(--font-helvetica), Arial, sans-serif` (не копируя системный `GillSans.ttc` в репозиторий), Roboto оставить из существующих `public/fonts/roboto-*.woff2`.

После обновления скрипта выполнить `yarn sync:tokens`.

## 3. Обновить `scripts/sync-content.mjs` и перегенерировать контент под `casino-birmingham.com`

Сейчас [scripts/sync-content.mjs](/Users/anatoli/Desktop/myMono/template 3/birm/scripts/sync-content.mjs) дублирует секцию `What makes this casino different?` в `dataLast.json` и `dataSupport.json`, из-за чего заголовок повторяется на главной. Развести секции главной строго по макету:
- Вступление под H1 → `dataCasinoIntro.json` (блок `Casino Birmingham Review` + картинка `/sectionImg/slot3.webp`).
- `What makes this casino different?` (вводный абзац + таблица) → `dataSupport.json` (отдельная секция с таблицей, без дубля в `dataLast.json`).
- `Who will benefit?` (вводный абзац + два H3) → `dataCasinoInfo.json` (секция с `ContentTabs`).
- `Responsible gambling` (вводный абзац + два H3) → `dataAfterFaq.json` (секция с `ContentTabs`).
- `Frequently asked questions` → `dataFaq.json` (аккордеон FAQ).

Убрать с [src/app/page.tsx](/Users/anatoli/Desktop/myMono/template 3/birm/src/app/page.tsx) лишние [LastSection](/Users/anatoli/Desktop/myMono/template 3/birm/src/app/components/sections/lastSection/LastSection.tsx) и [FeaturesSlider](/Users/anatoli/Desktop/myMono/template 3/birm/src/app/components/sections/featuresSlider/FeaturesSlider.tsx).

Выполнить `yarn sync:content`, чтобы `siteMeta.json`, `public/robots.txt` и `public/sitemap.xml` перешли на `casino-birmingham.com`.
- Повтор Privacy Policy в [content.md](/Users/anatoli/Desktop/myMono/template 3/birm/content.md) (строки 817–959) по-прежнему пропускается скриптом с предупреждением; страница `/terms` появится после замены этого дубля на текст Terms.

## 4. Сверстать главную в соответствии со скриншотами (1440px и 576px)

Порядок и вид блоков:
1. **Шапка (`Header`, `NavBlock`):** белый фон `#FFFFFF`/`#FCFCFC`, красный логотип `Casino BIRMINGHAM` (`logo.svg`), тёмные ссылки навигации (`Main`, `Resort`, `Casino Offers`, `Online Casino`, `Casino Comparison` на маршруты `/`, `/resorts`, `/casino-games`, `/online-casino`, `/best-casinos`, активная ссылка красная `#EF4141`), синяя кнопка `Play Now` (`#1863DC`). На мобиле — бургер слева, логотип, синяя кнопка справа.
2. **Герой (`BonusSection`):** тёмный баннер с текстом слева (`H1`, строка `Exclusive welcome offer of ...` из `firstOffer`, красная кнопка `Claim Bonus` `#EF4141`). На мобиле (`<= 875px`) баннер сверху, текстовый блок под ним на светлом `#EBEBEB` фоне с тёмным текстом `#2A2A2A` и красной кнопкой на всю ширину. (Если текущие `bgWelcome.webp`/`slot1.webp` визуально отличаются от фото героини на макете — отметить это в итоге.)
3. **`Top Casinos {country}` (`TopCasinoSection`, `CardCasino`):** светлый фон, тёмный заголовок (`country` из `useOffers()`, без хардкода `Australia`), круглые кнопки `<` `>` справа на десктопе. И на десктопе (3 карточки), и на мобиле (центрированный слайд с выглядывающими соседними) остаётся горизонтальный `Swiper`. Внутри белой скруглённой карточки: логотип из `logo_light_bucket` слева сверху, **красный бейдж `Welcome Bonus`** (`#EF4141`, белый текст) справа сверху, жирный текст `bonuses.welcome_bonus` и синяя кнопка `Claim Bonus` (`#1863DC`).
4. **Обзор (`CasinoIntroSection`):** тёмный заголовок `Casino Birmingham Review`, по центру картинка рулетки `/sectionImg/slot3.webp` (добавить рендер `<Image>` в `CasinoIntroSection.tsx`), ниже светлая карточка `#F9FAFB`/`#FFFFFF` со скруглением и текстом вступления.
5. **`Top Games` (`TopGamesSection`, `DesktopCarousel`, `MobilePager`):** тёмный заголовок, на десктопе сетка 5×2 с кнопками `<` `>`, на мобиле **3 колонки × 2 ряда (6 игр на странице)** с точками пагинации (активная — красная `#EF4141`), ниже красная кнопка `All Games`. Клиентский fetch `/api/website/get-games/gambling?view=vertical` сохраняется.
6. **`What Makes This Casino Different?` (новая простая секция на `dataSupport.json` + `ContentTableInteractive`):** тёмный заголовок, вводный абзац, белая карточка таблицы (3 колонки, светло-серые ячейки на десктопе; на мобиле — горизонтальные карточки с **красной шапкой-пилюлей `#EF4141`** и белым телом).
7. **`Who Will Benefit?` (секция на `dataCasinoInfo.json` + `ContentTabs`):** тёмный заголовок, вводный абзац, вкладки (`Who The Casino Suits` / `Who May Prefer An Alternative`) — на десктопе с красной полоской под активной вкладкой, на мобиле в виде пилюль (активная красная `#EF4141` с белым текстом, неактивная белая).
8. **`Responsible Gambling` (`InfoSectionAfterFaq` на `dataAfterFaq.json` + `ContentTabs`):** **такие же вкладки** (`Personal Limits And Available Tools` / `Where To Seek Professional Support`), оформленные в том же стиле, что и `Who Will Benefit?`.
9. **`Frequently Asked Questions` (`FaqSection`, `FaqItem`):** тёмный заголовок, светлые карточки-аккордеоны с красными иконками `+`/`-` справа.
10. **Футер (`Footer`):** тёмно-серый фон `#3C3C3C`, ссылки (`FAQ`, `Privacy` — и `Terms` после добавления текста), белые плашки платёжных систем и партнёров, красный логотип снизу слева и копирайт `18+ Copyright © {year} Casino Birmingham` снизу справа.

Внутренние страницы (`/resorts`, `/casino-games`, `/online-casino`, `/best-casinos`, `/faq`, `/privacy`) остаются на `StaticRichPage` и проверяются на контрастность со светлой темой (тёмные заголовки/текст вместо `title-white` на светлом фоне).

## 5. Проверка

- Выполнить `yarn lint` и `yarn build` в `template 3/birm`.
- Запустить `yarn start -- -p PORT`, открыть `/` в браузере на `1440px` и `576px` и сверить с обоими PNG-скриншотами.
- Проверить `/resorts` и `/faq` на читаемость текста на светлой теме.
- Убедиться по Network, что на главной уходит ровно один `/api/website/get-website/1467` и один клиентский `/api/website/get-games/gambling?view=vertical`.
