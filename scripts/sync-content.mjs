/**
 * Parse the site markdown into locale message files.
 * Reads CONTENT_MD, NEXT_PUBLIC_SITE_URL from the environment.
 */
import { execFileSync } from 'child_process';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PROJECT = path.join(__dirname, '..');

function envValue(name) {
  const raw = process.env[name] ?? '';
  return raw.replace(/^['"]|['"]$/g, '').trim();
}

const MD_PATH = path.join(PROJECT, envValue('CONTENT_MD') || 'content.md');
const SITE_URL = envValue('NEXT_PUBLIC_SITE_URL');

const LOCALES = [
  { id: 'pl-PL', file: 'pl-PL.json', prefix: '' },
  { id: 'en', file: 'en.json', prefix: '/en' },
  { id: 'de-DE', file: 'de-DE.json', prefix: '/de' },
];

const PAGE_PATHS = [
  '/',
  '/bonus',
  '/games',
  '/app',
  '/login',
  '/faq',
  '/responsible-gambling',
  '/terms',
  '/privacy',
];

const UI = {
  'pl-PL': {
    welcome_offer: 'Ekskluzywna oferta powitalna',
    claim_bonus: 'Odbierz bonus',
    play_now: 'Graj',
    nav_main: 'Główna',
    nav_bonuses: 'Bonusy',
    nav_games: 'Gry',
    nav_app: 'Aplikacja i mobile',
    nav_signup: 'Rejestracja',
    nav_menu: 'Menu',
    nav_label: 'Główna nawigacja',
    top_casinos: 'Najlepsze kasyna',
    welcome_bonus: 'Bonus powitalny',
    top_games: 'Najlepsze gry',
    all_games: 'Wszystkie gry',
    play: 'Graj',
    footer_bonus: 'Bonusy',
    footer_games: 'Gry',
    footer_app: 'Aplikacja',
    footer_login: 'Rejestracja',
    footer_faq: 'FAQ',
    footer_responsible: 'Odpowiedzialna gra',
    footer_terms: 'Regulamin',
    footer_privacy: 'Prywatność',
    lang_pl: 'PL',
    lang_en: 'EN',
    lang_de: 'DE',
    not_found_one: 'Strona, której szukasz, nie istnieje.',
    not_found_two: 'Adres mógł zostać wpisany błędnie albo strona została przeniesiona.',
    not_found_back: 'Strona główna',
    offer_unavailable: 'Ta oferta jest obecnie niedostępna.',
    faq_expand: 'Rozwiń',
    faq_collapse: 'Zwiń',
  },
  en: {
    welcome_offer: 'Exclusive welcome offer of',
    claim_bonus: 'Claim Bonus',
    play_now: 'Play Now',
    nav_main: 'Main',
    nav_bonuses: 'Bonuses',
    nav_games: 'Games',
    nav_app: 'App & Mobile',
    nav_signup: 'Sign up',
    nav_menu: 'Menu',
    nav_label: 'Main navigation',
    top_casinos: 'Top Casinos',
    welcome_bonus: 'Welcome bonus',
    top_games: 'Top Games',
    all_games: 'All Games',
    play: 'Play',
    footer_bonus: 'Bonuses',
    footer_games: 'Games',
    footer_app: 'App',
    footer_login: 'Sign Up',
    footer_faq: 'FAQ',
    footer_responsible: 'Responsible Gambling',
    footer_terms: 'Terms',
    footer_privacy: 'Privacy',
    lang_pl: 'PL',
    lang_en: 'EN',
    lang_de: 'DE',
    not_found_one: 'The page you were looking for does not exist.',
    not_found_two: 'You may have mistyped the address or the page may have moved.',
    not_found_back: 'Home Page',
    offer_unavailable: 'This offer is currently unavailable.',
    faq_expand: 'Expand',
    faq_collapse: 'Collapse',
  },
  'de-DE': {
    welcome_offer: 'Exklusives Willkommensangebot von',
    claim_bonus: 'Bonus sichern',
    play_now: 'Jetzt spielen',
    nav_main: 'Start',
    nav_bonuses: 'Boni',
    nav_games: 'Spiele',
    nav_app: 'App & Mobil',
    nav_signup: 'Registrierung',
    nav_menu: 'Menü',
    nav_label: 'Hauptnavigation',
    top_casinos: 'Top Casinos',
    welcome_bonus: 'Willkommensbonus',
    top_games: 'Top Spiele',
    all_games: 'Alle Spiele',
    play: 'Spielen',
    footer_bonus: 'Boni',
    footer_games: 'Spiele',
    footer_app: 'App',
    footer_login: 'Registrierung',
    footer_faq: 'FAQ',
    footer_responsible: 'Spielerschutz',
    footer_terms: 'AGB',
    footer_privacy: 'Datenschutz',
    lang_pl: 'PL',
    lang_en: 'EN',
    lang_de: 'DE',
    not_found_one: 'Die gesuchte Seite existiert nicht.',
    not_found_two:
      'Die Adresse ist möglicherweise falsch, oder die Seite wurde verschoben.',
    not_found_back: 'Startseite',
    offer_unavailable: 'Dieses Angebot ist derzeit nicht verfügbar.',
    faq_expand: 'Ausklappen',
    faq_collapse: 'Einklappen',
  },
};

function normalizeText(value) {
  let text = value.replace(/\\([+\-|_\\.$!])/g, '$1');
  text = text.replace(/\u202f/g, ' ').replace(/\u00a0/g, ' ');
  text = text.replace(/[ \t]{2,}/g, ' ');
  for (let i = 0; i < 10; i += 1) {
    const next = text
      .replace(/\*\*([^*]+)\*\*/g, '$1')
      .replace(/__([^_]+)__/g, '$1');
    if (next === text) break;
    text = next;
  }
  text = text.replace(/(^|[^*])\*([^*\n]+)\*(?!\*)/g, '$1$2');
  text = text.replace(/(^|[^_])_([^_\n]+)_(?!_)/g, '$1$2');
  return text.trim();
}

function isSeparatorRow(cells) {
  return cells.every((cell) => /^:?-{3,}:?$/.test(cell.replace(/\s/g, '')));
}

function parseTable(lines, start) {
  const rows = [];
  let i = start;
  while (i < lines.length && lines[i].trim().startsWith('|')) {
    const cells = lines[i]
      .trim()
      .replace(/^\|/, '')
      .replace(/\|$/, '')
      .split('|')
      .map((cell) => normalizeText(cell));
    if (!isSeparatorRow(cells)) rows.push(cells);
    i += 1;
  }
  if (rows.length === 0) return { item: null, next: start + 1 };
  return {
    item: { type: 'table', headers: rows[0], rows: rows.slice(1) },
    next: i,
  };
}

function parseList(lines, start, ordered) {
  const pattern = ordered ? /^\d+\.\s+/ : /^\*\s+/;
  const items = [];
  let i = start;
  while (i < lines.length) {
    const trimmed = lines[i].trim();
    if (pattern.test(trimmed)) {
      items.push(normalizeText(trimmed.replace(pattern, '')));
      i += 1;
      continue;
    }
    if (!trimmed) {
      let next = i + 1;
      while (next < lines.length && !lines[next].trim()) next += 1;
      if (next < lines.length && pattern.test(lines[next].trim())) {
        i = next;
        continue;
      }
    }
    break;
  }
  return {
    item: {
      type: ordered ? 'list-number' : 'list-dotted',
      items,
    },
    next: i,
  };
}

function parseBlocks(sourceLines) {
  const lines = sourceLines.map((line) => line.replace(/\s+$/, ''));
  const items = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i].trim();
    if (!line) {
      i += 1;
      continue;
    }
    if (line.startsWith('|')) {
      const parsed = parseTable(lines, i);
      if (parsed.item) items.push(parsed.item);
      i = parsed.next;
      continue;
    }
    if (/^\*\s+/.test(line)) {
      const parsed = parseList(lines, i, false);
      items.push(parsed.item);
      i = parsed.next;
      continue;
    }
    if (/^\d+\.\s+/.test(line)) {
      const parsed = parseList(lines, i, true);
      items.push(parsed.item);
      i = parsed.next;
      continue;
    }
    const buf = [line];
    i += 1;
    while (i < lines.length && lines[i].trim()) {
      const next = lines[i].trim();
      if (
        next.startsWith('|') ||
        /^\*\s+/.test(next) ||
        /^\d+\.\s+/.test(next) ||
        next.startsWith('#')
      ) {
        break;
      }
      buf.push(next);
      i += 1;
    }
    const text = normalizeText(buf.join(' '));
    if (text) items.push({ type: 'paragraph', text });
  }
  return items;
}

function parsePage(raw) {
  const lines = raw.split(/\r?\n/);
  let title = '';
  let description = '';
  let h1 = '';
  const introLines = [];
  const sections = [];
  let current = null;

  const pushLine = (line) => {
    if (!current) {
      introLines.push(line);
      return;
    }
    if (current.currentSub) current.currentSub.lines.push(line);
    else current.lines.push(line);
  };

  for (const line of lines) {
    const trimmed = line.trim();
    const unlabeled = trimmed.replace(/\*\*/g, '').trim();
    const titleMatch = unlabeled.match(/^(?:Meta\s+)?Title:\s*(.*)$/i);
    if (titleMatch) {
      title = normalizeText(titleMatch[1]);
      continue;
    }
    const descriptionMatch = unlabeled.match(
      /^(?:Meta\s+)?Description:\s*(.*)$/i
    );
    if (descriptionMatch) {
      description = normalizeText(descriptionMatch[1]);
      continue;
    }
    if (/^#\s+/.test(trimmed) && !/^##/.test(trimmed)) {
      h1 = normalizeText(trimmed.replace(/^#\s+/, '').replace(/^H1:\s*/i, ''));
      continue;
    }
    if (
      (/^##\s+/.test(trimmed) && !/^###/.test(trimmed)) ||
      /^###\s+H2:\s*/i.test(trimmed)
    ) {
      current = {
        heading: normalizeText(
          trimmed.replace(/^#{2,3}\s+/, '').replace(/^H2:\s*/i, '')
        ),
        lines: [],
        subsections: [],
        currentSub: null,
      };
      sections.push(current);
      continue;
    }
    if (/^###\s+/.test(trimmed)) {
      if (!current) throw new Error(`H3 before any H2: ${trimmed}`);
      const sub = {
        heading: normalizeText(
          trimmed
            .replace(/^###\s+/, '')
            .replace(/^H3:\s*/i, '')
            .replace(/^H2:\s*/i, '')
        ),
        lines: [],
      };
      current.subsections.push(sub);
      current.currentSub = sub;
      continue;
    }
    pushLine(line);
  }

  return {
    title,
    description,
    h1,
    intro: parseBlocks(introLines),
    sections: sections.map((section) => ({
      heading: section.heading,
      content: parseBlocks(section.lines),
      subsections: section.subsections.map((sub) => ({
        heading: sub.heading,
        content: parseBlocks(sub.lines),
      })),
    })),
  };
}

function splitPages(raw) {
  return raw
    .split(/(?=^(?:\*\*)?Meta\s+Title)/im)
    .map((part) => part.trim())
    .filter(Boolean)
    .map(parsePage);
}

function detectLocale(page) {
  const blob = `${page.h1} ${page.title} ${page.description}`.toLowerCase();
  if (
    /[ąćęłńóśźż]/.test(blob) ||
    blob.includes('recenzja') ||
    blob.includes('kasyno') ||
    blob.includes('regulamin') ||
    blob.includes('prywatności') ||
    blob.includes('odpowiedzialna')
  ) {
    return 'pl-PL';
  }
  if (
    /[äöüß]/.test(blob) ||
    blob.includes('bewertung') ||
    blob.includes('häufige') ||
    blob.includes('nutzungsbedingungen') ||
    blob.includes('datenschutz') ||
    blob.includes('spielerschutz') ||
    blob.includes('überblick')
  ) {
    return 'de-DE';
  }
  return 'en';
}

function pageKind(page) {
  const blob = `${page.h1} ${page.title}`.toLowerCase();
  if (
    blob.includes('privacy') ||
    blob.includes('prywatności') ||
    blob.includes('datenschutz')
  ) {
    return 'privacy';
  }
  if (
    blob.includes('terms and conditions') ||
    blob.includes('regulamin') ||
    blob.includes('nutzungsbedingungen')
  ) {
    return 'terms';
  }
  if (
    blob.includes('responsible gambling') ||
    blob.includes('odpowiedzialna gra') ||
    blob.includes('verantwortungsvolles spielen') ||
    blob.includes('spielerschutz')
  ) {
    return 'responsible';
  }
  if (
    blob.includes('sign up') ||
    blob.includes('rejestracja') ||
    blob.includes('registrierung')
  ) {
    return 'login';
  }
  if (
    blob.includes('casino app') ||
    blob.includes('aplikacja') ||
    blob.includes('app für')
  ) {
    return 'app';
  }
  if (
    blob.includes('casino games') ||
    blob.includes('gry w') ||
    blob.includes('spiele im')
  ) {
    return 'games';
  }
  if (
    blob.includes('bonuses and promo') ||
    blob.includes('bonusy i kody') ||
    blob.includes('boni und aktionscodes') ||
    blob.includes('promo code')
  ) {
    return 'bonus';
  }
  if (
    blob.includes('faq') ||
    blob.includes('najczęściej zadawane') ||
    blob.includes('häufige fragen')
  ) {
    return 'faq';
  }
  return 'home';
}

function itemsToText(items) {
  return items
    .map((item) => {
      if (item.type === 'paragraph') return item.text;
      if (item.type === 'list-dotted' || item.type === 'list-number') {
        return item.items.join('\n');
      }
      return '';
    })
    .filter(Boolean)
    .join('\n\n');
}

function sectionToStatic(section) {
  const content = [...section.content];
  for (const sub of section.subsections) {
    content.push({ type: 'heading', text: sub.heading });
    content.push(...sub.content);
  }
  return { heading: section.heading, content };
}

function faqItemsFromPage(page) {
  const items = [];
  for (const section of page.sections) {
    if (section.subsections.length > 0) {
      for (const sub of section.subsections) {
        items.push({
          title: sub.heading,
          text: itemsToText(sub.content),
        });
      }
    } else {
      items.push({
        title: section.heading,
        text: itemsToText(section.content),
      });
    }
  }
  return items;
}

function requireHomeSections(page, locale) {
  if (page.sections.length < 8) {
    throw new Error(
      `Home page for ${locale} needs 8 H2 sections, found ${page.sections.length}: ${page.sections
        .map((item) => item.heading)
        .join(' | ')}`
    );
  }
  return page.sections;
}

function writeJson(relativePath, value) {
  const filePath = path.join(PROJECT, relativePath);
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, `${JSON.stringify(value, null, 2)}\n`, 'utf8');
  console.log('Wrote', relativePath);
  return filePath;
}

function writeText(relativePath, source) {
  const filePath = path.join(PROJECT, relativePath);
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, source, 'utf8');
  console.log('Wrote', relativePath);
  return filePath;
}

function localizedPath(prefix, pathname) {
  if (pathname === '/') return prefix || '/';
  return `${prefix}${pathname}`;
}

function writeSitemap(siteUrl) {
  const urls = [];
  for (const locale of LOCALES) {
    for (const pathname of PAGE_PATHS) {
      urls.push(`\t<url>
\t\t<loc>https://${siteUrl}${localizedPath(locale.prefix, pathname)}</loc>
\t</url>`);
    }
  }
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`;
  return writeText('public/sitemap.xml', xml);
}

function writeRobots(siteUrl) {
  const text = `User-agent: * 
Allow: / 
Disallow: /casino/
Sitemap: https://${siteUrl}/sitemap.xml
`;
  return writeText('public/robots.txt', text);
}

function innerPage(page) {
  return {
    title: page.h1,
    content: page.intro,
    sections: page.sections.map(sectionToStatic),
  };
}

function innerMeta(page) {
  return {
    title: page.title,
    description: page.description,
  };
}

function buildMessages(locale, pages) {
  const ui = UI[locale];
  const home = pages.home;
  const sections = requireHomeSections(home, locale);
  const [
    who,
    gamesDemo,
    welcome,
    deposits,
    withdrawals,
    mobile,
    verdict,
    homeFaq,
  ] = sections;

  return {
    metaData: {
      title: home.title,
      description: home.description,
      h1: home.h1,
    },
    welcome_section: {
      welcome_offer: ui.welcome_offer,
      button: ui.claim_bonus,
    },
    header_section: {
      playNow: ui.play_now,
      main: ui.nav_main,
      bonuses: ui.nav_bonuses,
      games: ui.nav_games,
      app: ui.nav_app,
      signup: ui.nav_signup,
      menu: ui.nav_menu,
      navLabel: ui.nav_label,
    },
    topCasino_section: {
      top_casinos: ui.top_casinos,
      welcome_bonus: ui.welcome_bonus,
      claim_bonus: ui.claim_bonus,
    },
    topGames_section: {
      top_games: ui.top_games,
      play_now: ui.play,
      all_games: ui.all_games,
    },
    casinoInfo: {
      title: who.heading,
      content: who.content,
    },
    gamesDemo: {
      title: gamesDemo.heading,
      content: gamesDemo.content,
      tables: [],
    },
    welcomeBonus: {
      title: welcome.heading,
      content: welcome.content,
      sections: welcome.subsections,
    },
    deposits: {
      title: deposits.heading,
      content: deposits.content,
      sections: deposits.subsections,
    },
    withdrawals: {
      title: withdrawals.heading,
      content: withdrawals.content,
      sections: withdrawals.subsections,
    },
    mobile: {
      title: mobile.heading,
      content: mobile.content,
    },
    verdict: {
      title: verdict.heading,
      content: verdict.content,
      sections: verdict.subsections,
      reviews: [],
    },
    faqSection: {
      title: homeFaq.heading,
      expand: ui.faq_expand,
      collapse: ui.faq_collapse,
      faqList: homeFaq.subsections.map((item) => ({
        title: item.heading,
        text: itemsToText(item.content),
      })),
    },
    footer: {
      title: 'Brionis',
      bonus: ui.footer_bonus,
      games: ui.footer_games,
      app: ui.footer_app,
      login: ui.footer_login,
      faq: ui.footer_faq,
      responsible: ui.footer_responsible,
      terms: ui.footer_terms,
      privacy: ui.footer_privacy,
    },
    LanguageSelect: {
      polish: ui.lang_pl,
      english: ui.lang_en,
      german: ui.lang_de,
    },
    notFoundPage: {
      textOne: ui.not_found_one,
      textTwo: ui.not_found_two,
      back: ui.not_found_back,
    },
    casinoRedirect: {
      unavailable: ui.offer_unavailable,
      back: ui.not_found_back,
    },
    bonusPage: innerPage(pages.bonus),
    bonusPageMeta: innerMeta(pages.bonus),
    gamesPage: innerPage(pages.games),
    gamesPageMeta: innerMeta(pages.games),
    appPage: innerPage(pages.app),
    appPageMeta: innerMeta(pages.app),
    loginPage: innerPage(pages.login),
    loginPageMeta: innerMeta(pages.login),
    faqPage: {
      ...innerPage(pages.faq),
      faqList: faqItemsFromPage(pages.faq),
    },
    faqPageMeta: innerMeta(pages.faq),
    responsiblePage: innerPage(pages.responsible),
    responsiblePageMeta: innerMeta(pages.responsible),
    termsPage: innerPage(pages.terms),
    termsPageMeta: innerMeta(pages.terms),
    privacyPage: innerPage(pages.privacy),
    privacyPageMeta: innerMeta(pages.privacy),
  };
}

function main() {
  if (!SITE_URL) throw new Error('NEXT_PUBLIC_SITE_URL is empty');
  const raw = fs.readFileSync(MD_PATH, 'utf8');
  const pages = splitPages(raw);
  if (pages.length !== 27) {
    throw new Error(`Expected 27 pages, found ${pages.length}`);
  }

  const byLocale = {
    'pl-PL': {},
    en: {},
    'de-DE': {},
  };
  const localeOrder = ['en', 'pl-PL', 'de-DE'];

  for (const [index, page] of pages.entries()) {
    const locale = localeOrder[index % 3] || detectLocale(page);
    const kind = pageKind(page);
    if (byLocale[locale][kind]) {
      throw new Error(
        `Duplicate ${kind} page for ${locale}: "${page.h1}" / "${byLocale[locale][kind].h1}"`
      );
    }
    byLocale[locale][kind] = page;
  }

  const requiredKinds = [
    'home',
    'bonus',
    'games',
    'app',
    'login',
    'faq',
    'responsible',
    'terms',
    'privacy',
  ];

  const written = [];
  for (const locale of LOCALES) {
    const group = byLocale[locale.id];
    const missing = requiredKinds.filter((kind) => !group[kind]);
    if (missing.length > 0) {
      throw new Error(
        `Missing ${missing.join(', ')} for ${locale.id}. Found: ${Object.keys(group).join(', ')}`
      );
    }
    written.push(writeJson(`messages/${locale.file}`, buildMessages(locale.id, group)));
  }

  writeSitemap(SITE_URL);
  writeRobots(SITE_URL);

  const prettier = path.join(PROJECT, 'node_modules', '.bin', 'prettier');
  if (fs.existsSync(prettier)) {
    execFileSync(prettier, ['--write', ...written], {
      stdio: 'inherit',
      cwd: PROJECT,
    });
  }
  console.log('Done.');
}

main();
