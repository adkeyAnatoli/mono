/**
 * Parse the site markdown into section and page copy.ts files.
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

const MD_PATH = path.join(
  PROJECT,
  envValue('CONTENT_MD') || 'golden-reels-casino-online.com.md'
);
const SITE_URL = envValue('NEXT_PUBLIC_SITE_URL');

function normalizeText(value) {
  let text = value.replace(/\\([+\-|_\\.$])/g, '$1');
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
    const titleMatch = trimmed.match(/^\*\*Title:\*\*\s*(.*)$/);
    if (titleMatch) {
      title = normalizeText(titleMatch[1]);
      continue;
    }
    const descriptionMatch = trimmed.match(/^\*\*Description:\*\*\s*(.*)$/);
    if (descriptionMatch) {
      description = normalizeText(descriptionMatch[1]);
      continue;
    }
    if (/^#\s+/.test(trimmed) && !/^##/.test(trimmed)) {
      h1 = normalizeText(trimmed.replace(/^#\s+/, '').replace(/^H1:\s*/i, ''));
      continue;
    }
    if (/^##\s+/.test(trimmed) && !/^###/.test(trimmed)) {
      current = {
        heading: normalizeText(
          trimmed.replace(/^##\s+/, '').replace(/^H2:\s*/i, '')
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
          trimmed.replace(/^###\s+/, '').replace(/^H3:\s*/i, '')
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
    .split(/(?=^\*\*Title:\*\*)/m)
    .map((part) => part.trim())
    .filter(Boolean)
    .map(parsePage);
}

function requireSection(sections, test, label) {
  const section = sections.find((item) => test(item.heading.toLowerCase()));
  if (!section) {
    throw new Error(
      `Missing "${label}". Found: ${sections.map((item) => item.heading).join(' | ')}`
    );
  }
  return section;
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
    content.push({ type: 'paragraph', text: sub.heading });
    content.push(...sub.content);
  }
  return { heading: section.heading, content };
}

function writeTs(relativePath, source) {
  const filePath = path.join(PROJECT, relativePath);
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, source, 'utf8');
  console.log('Wrote', relativePath);
  return filePath;
}

function emitConst(relativePath, { imports, name, type, value }) {
  const source = `${imports}

export const ${name}: ${type} = ${JSON.stringify(value, null, 2)};
`;
  return writeTs(relativePath, source);
}

function writeSitemap(siteUrl) {
  const paths = ['/', '/faq', '/terms', '/privacy'];
  const urls = paths
    .map(
      (pathname) => `\t<url>
\t\t<loc>https://${siteUrl}${pathname}</loc>
\t</url>`
    )
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
  return writeTs('public/sitemap.xml', xml);
}

function writeRobots(siteUrl) {
  const text = `User-agent: * 
Allow: / 
Disallow: /casino/
Sitemap: https://${siteUrl}/sitemap.xml
`;
  return writeTs('public/robots.txt', text);
}

function main() {
  if (!SITE_URL) throw new Error('NEXT_PUBLIC_SITE_URL is empty');
  const raw = fs.readFileSync(MD_PATH, 'utf8');
  const pages = splitPages(raw);
  if (pages.length !== 4) {
    throw new Error(`Expected 4 pages, found ${pages.length}`);
  }
  const [home, faq, terms, privacy] = pages;
  const sections = home.sections;

  const keyFeatures = requireSection(
    sections,
    (h) => h.includes('key features'),
    'Key Features'
  );
  const vip = requireSection(
    sections,
    (h) => h.includes('vip programme'),
    'VIP Programme'
  );
  const welcome = requireSection(
    sections,
    (h) => h.includes('welcome offers'),
    'Welcome Offers'
  );
  const games = requireSection(
    sections,
    (h) => h.includes('game catalogue'),
    'Game Catalogue'
  );
  const account = requireSection(
    sections,
    (h) => h.includes('account access'),
    'Account Access'
  );
  const payments = requireSection(
    sections,
    (h) => h.includes('payments'),
    'Payments'
  );
  const help = requireSection(
    sections,
    (h) => h.includes('professional help'),
    'Professional Help'
  );
  const homeFaq = requireSection(
    sections,
    (h) => h.includes('frequently asked'),
    'Frequently Asked Questions'
  );

  const written = [];

  written.push(
    emitConst('src/app/siteMeta.ts', {
      imports: '',
      name: 'siteMeta',
      type: '{ title: string; description: string; h1: string }',
      value: {
        title: home.title,
        description: home.description,
        h1: home.h1,
      },
    })
  );

  written.push(
    emitConst('src/app/components/sections/casinoInfoSection/copy.ts', {
      imports: `import type { ContentItem } from '@/src/app/interfaces/dataInterface';`,
      name: 'casinoInfo',
      type: `{
  intro: ContentItem[];
}`,
      value: {
        intro: home.intro,
      },
    })
  );

  written.push(
    emitConst('src/app/components/sections/lastSection/copy.ts', {
      imports: `import type { ContentItem, LastSectionTable } from '@/src/app/interfaces/dataInterface';`,
      name: 'lastSectionCopy',
      type: `{
  title: string;
  content: ContentItem[];
  tables: LastSectionTable[];
}`,
      value: {
        title: keyFeatures.heading,
        content: keyFeatures.content,
        tables: [],
      },
    })
  );

  written.push(
    emitConst('src/app/components/sections/joiningSection/copy.ts', {
      imports: `import type { ContentItem } from '@/src/app/interfaces/dataInterface';
import type { StaticPageSection } from '@/src/app/components/staticContent/mapSectionsToFaqItems';`,
      name: 'joiningCopy',
      type: `{
  joiningTitle: string;
  joiningIntro: ContentItem[];
  mainSections: StaticPageSection[];
  movingMoneyTitle: string;
  movingMoneyIntro: ContentItem[];
  lastSections: StaticPageSection[];
}`,
      value: {
        joiningTitle: vip.heading,
        joiningIntro: vip.content,
        mainSections: vip.subsections,
        movingMoneyTitle: welcome.heading,
        movingMoneyIntro: welcome.content,
        lastSections: welcome.subsections,
      },
    })
  );

  written.push(
    emitConst('src/app/components/sections/infoSectionAfterFaq/copy.ts', {
      imports: `import type { ContentItem } from '@/src/app/interfaces/dataInterface';
import type { StaticPageSection } from '@/src/app/components/staticContent/mapSectionsToFaqItems';`,
      name: 'infoAfterFaqCopy',
      type: `{
  title: string;
  content: ContentItem[];
  sections: StaticPageSection[];
}`,
      value: {
        title: games.heading,
        content: games.content,
        sections: games.subsections,
      },
    })
  );

  written.push(
    emitConst('src/app/components/sections/appSection/copy.ts', {
      imports: `import type { ContentItem } from '@/src/app/interfaces/dataInterface';`,
      name: 'appCopy',
      type: `{
  title: string;
  content: ContentItem[];
}`,
      value: {
        title: account.heading,
        content: account.content,
      },
    })
  );

  written.push(
    emitConst('src/app/components/sections/supportSection/copy.ts', {
      imports: `import type { ContentItem } from '@/src/app/interfaces/dataInterface';
import type { StaticPageSection } from '@/src/app/components/staticContent/mapSectionsToFaqItems';`,
      name: 'supportCopy',
      type: `{
  title: string;
  content: ContentItem[];
  sections: StaticPageSection[];
}`,
      value: {
        title: payments.heading,
        content: payments.content,
        sections: payments.subsections,
      },
    })
  );

  written.push(
    emitConst('src/app/components/sections/infoSectionAfterSupport/copy.ts', {
      imports: `import type { ContentItem } from '@/src/app/interfaces/dataInterface';
import type { StaticPageSection } from '@/src/app/components/staticContent/mapSectionsToFaqItems';`,
      name: 'infoAfterSupportCopy',
      type: `{
  title: string;
  content: ContentItem[];
  sections: StaticPageSection[];
}`,
      value: {
        title: help.heading,
        content: help.content,
        sections: help.subsections,
      },
    })
  );

  written.push(
    emitConst('src/app/components/sections/faqSection/copy.ts', {
      imports: `import type { FaqAccordionItem } from '@/src/app/components/staticContent/mapSectionsToFaqItems';`,
      name: 'faqCopy',
      type: `{
  title: string;
  faqList: FaqAccordionItem[];
}`,
      value: {
        title: homeFaq.heading,
        faqList: homeFaq.subsections.map((item) => ({
          title: item.heading,
          text: itemsToText(item.content),
        })),
      },
    })
  );

  const pageShape = `{
  title: string;
  content: ContentItem[];
  sections: StaticPageSection[];
}`;
  const pageImports = `import type { ContentItem } from '@/src/app/interfaces/dataInterface';
import type { StaticPageSection } from '@/src/app/components/staticContent/mapSectionsToFaqItems';`;

  for (const [page, relativePath] of [
    [faq, 'src/app/faq/copy.ts'],
    [terms, 'src/app/terms/copy.ts'],
    [privacy, 'src/app/privacy/copy.ts'],
  ]) {
    written.push(
      writeTs(
        relativePath,
        `${pageImports}

export const pageCopy: ${pageShape} = ${JSON.stringify(
          {
            title: page.h1,
            content: page.intro,
            sections: page.sections.map(sectionToStatic),
          },
          null,
          2
        )};

export const pageMeta: { title: string; description: string } = ${JSON.stringify(
          { title: page.title, description: page.description },
          null,
          2
        )};
`
      )
    );
  }

  writeSitemap(SITE_URL);
  writeRobots(SITE_URL);

  const prettier = path.join(PROJECT, 'node_modules', '.bin', 'prettier');
  execFileSync(prettier, ['--write', ...written], {
    stdio: 'inherit',
    cwd: PROJECT,
  });
  console.log('Done.');
}

main();
