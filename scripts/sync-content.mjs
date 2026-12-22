/**
 * Parse a single markdown file into the JSON files this template already reads.
 * Reads CONTENT_MD, NEXT_PUBLIC_SITE_URL and NEXT_PUBLIC_SITE_NAME from the environment.
 */
import { execFileSync } from 'child_process';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PROJECT = path.join(__dirname, '..');
const DATA = path.join(PROJECT, 'src', 'app', 'data');

function envValue(name) {
  const raw = process.env[name] ?? '';
  return raw.replace(/^['"]|['"]$/g, '').trim();
}

const MD_PATH = path.join(PROJECT, envValue('CONTENT_MD') || 'content.md');
const SITE_URL = envValue('NEXT_PUBLIC_SITE_URL');
const SITE_NAME = envValue('NEXT_PUBLIC_SITE_NAME');

const CONTENT_SLUGS = [
  'resort',
  'casino-offers',
  'online-casino',
  'casino-comparison',
];

function normalizeText(value) {
  let text = value.replace(/\\([+\-|_\\.$!|])/g, '$1');
  text = text.replace(/\u202f/g, ' ').replace(/\u00a0/g, ' ');
  text = text.replace(/[ \t]{2,}/g, ' ');
  return text.trim();
}

function plainContentText(value) {
  let text = normalizeText(value);
  for (let i = 0; i < 10; i += 1) {
    const next = text
      .replace(/\*\*([^*]+)\*\*/g, '$1')
      .replace(/__([^_]+)__/g, '$1');
    if (next === text) break;
    text = next;
  }
  text = text.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1');
  text = text.replace(/`([^`]+)`/g, '$1');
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
      .map((cell) => plainContentText(cell));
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
    const text = plainContentText(buf.join(' '));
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
    const titleMatch = trimmed.match(
      /^(?:\*\*)?(?:Meta\s+)?Title:(?:\*\*)?\s*(.*)$/i
    );
    if (titleMatch) {
      title = plainContentText(titleMatch[1]);
      continue;
    }
    const descriptionMatch = trimmed.match(
      /^(?:\*\*)?(?:Meta\s+)?Description:(?:\*\*)?\s*(.*)$/i
    );
    if (descriptionMatch) {
      description = plainContentText(descriptionMatch[1]);
      continue;
    }
    if (/^#\s+/.test(trimmed) && !/^##/.test(trimmed)) {
      h1 = plainContentText(trimmed.replace(/^#\s+/, '').replace(/^H1:\s*/i, ''));
      continue;
    }
    if (/^##\s+/.test(trimmed) && !/^###/.test(trimmed)) {
      current = {
        heading: plainContentText(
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
        heading: plainContentText(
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
    .split(/(?=^(?:\*\*)?(?:Meta\s+)?Title:(?:\*\*)?)/im)
    .map((part) => part.trim())
    .filter(Boolean)
    .map(parsePage);
}

function isFaqHeading(heading) {
  return /faq|frequently asked questions/i.test(heading.trim());
}

function pageKind(page, index) {
  const blob = `${page.h1} ${page.title}`.toLowerCase();
  if (index === 0) return 'home';
  if (blob.includes('privacy')) return 'privacy';
  if (blob.includes('terms') || blob.includes('conditions')) return 'terms';
  if (blob.includes('frequently asked') || /\bfaq\b/.test(blob)) return 'faq';
  return 'content';
}

function h2FromH1(h1) {
  const colon = h1.indexOf(':');
  if (colon !== -1) return h1.slice(0, colon).trim();
  const idx = h1.indexOf(' - ');
  return idx === -1 ? h1 : h1.slice(0, idx).trim();
}

function itemsToText(items) {
  return items
    .map((item) => {
      if (item.type === 'paragraph') return item.text;
      if (item.type === 'list-dotted' || item.type === 'list-number') {
        return item.items.map((entry) => plainContentText(entry)).join('\n');
      }
      return '';
    })
    .filter(Boolean)
    .join('\n\n');
}

function flattenSection(section) {
  const content = [...section.content];
  for (const sub of section.subsections) {
    content.push({ type: 'heading', level: 3, text: sub.heading });
    content.push(...sub.content);
  }
  return content;
}

function withSubsections(section) {
  return {
    title: section.heading,
    content: section.content,
    sections: section.subsections.map((sub) => ({
      heading: sub.heading,
      content: sub.content,
    })),
  };
}

function faqFromSubsections(section) {
  return section.subsections.map((item) => ({
    title: item.heading,
    text: itemsToText(item.content),
  }));
}

function pageToJson(page, { faqFromH2 = false } = {}) {
  const faqSection = page.sections.find((section) => isFaqHeading(section.heading));
  const contentSections = page.sections.filter((section) => section !== faqSection);
  const faq = faqFromH2
    ? page.sections.map((section) => ({
        title: section.heading,
        text: itemsToText(section.content),
      }))
    : faqSection
      ? faqFromSubsections(faqSection)
      : null;
  const faqIntro = !faqFromH2 && faqSection ? faqSection.content : [];

  return {
    meta: { title: page.title, description: page.description },
    h1: page.h1,
    h2: h2FromH1(page.h1),
    intro: page.intro,
    sections: faqFromH2
      ? []
      : contentSections.map((section) => ({
          heading: section.heading,
          content: flattenSection(section),
        })),
    faqIntro,
    faq,
  };
}

function writeJson(name, data) {
  const filePath = path.join(DATA, name);
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, 'utf8');
  console.log('Wrote', path.relative(PROJECT, filePath));
  return filePath;
}

function writeText(relativePath, text) {
  const filePath = path.join(PROJECT, relativePath);
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, text, 'utf8');
  console.log('Wrote', relativePath);
  return filePath;
}

function writeSitemap(siteUrl, paths) {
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

function removeStalePages(keep) {
  const pagesDir = path.join(DATA, 'pages');
  if (!fs.existsSync(pagesDir)) return;
  for (const file of fs.readdirSync(pagesDir)) {
    if (!file.endsWith('.json')) continue;
    const slug = file.replace(/\.json$/, '');
    if (keep.has(slug)) continue;
    fs.unlinkSync(path.join(pagesDir, file));
    console.log('Removed stale page', `src/app/data/pages/${file}`);
  }
}

function main() {
  if (!SITE_URL) throw new Error('NEXT_PUBLIC_SITE_URL is empty');
  const raw = fs.readFileSync(MD_PATH, 'utf8');
  const pages = splitPages(raw);
  const byKind = {};
  const contentPages = [];

  pages.forEach((page, index) => {
    const kind = pageKind(page, index);
    if (kind === 'content') {
      contentPages.push(page);
      return;
    }
    if (byKind[kind]) {
      console.warn(
        `Warning: duplicate ${kind} page "${page.h1}" was skipped. The repeated Privacy Policy block in content.md is where the Terms page should be.`
      );
      return;
    }
    byKind[kind] = page;
  });

  const home = byKind.home;
  if (!home) throw new Error('Home page was not found in content.md');
  if (!byKind.faq) console.warn('Warning: FAQ page was not found in content.md');
  if (!byKind.privacy) {
    console.warn('Warning: privacy page was not found in content.md');
  }
  if (!byKind.terms) {
    console.warn(
      'Warning: terms page was not found. content.md repeats the Privacy Policy where Terms should be, so /terms was not generated.'
    );
  }

  const ogSiteName = SITE_NAME || h2FromH1(home.title);
  const contentSections = home.sections.filter(
    (section) => !isFaqHeading(section.heading)
  );
  const homeFaq = home.sections.find((section) => isFaqHeading(section.heading));
  const written = [];

  written.push(
    writeJson('siteMeta.json', {
      title: home.title,
      description: home.description,
      url: SITE_URL,
      ogSiteName,
      ogImagePath: '/og-img.webp',
      h1: home.h1,
    })
  );

  const introTitle = h2FromH1(home.h1);
  written.push(
    writeJson('dataCasinoIntro.json', {
      title: introTitle,
      image: {
        src: '/sectionImg/slot3.webp',
        alt: `${introTitle} illustration`,
      },
      highlights: [],
      content: home.intro,
      whoWeAre: { heading: '', content: [] },
    })
  );

  const different = contentSections[0];
  written.push(
    writeJson(
      'dataSupport.json',
      different
        ? { title: different.heading, content: different.content }
        : { title: '', content: [] }
    )
  );

  const who = contentSections[1];
  written.push(
    writeJson(
      'dataCasinoInfo.json',
      who ? withSubsections(who) : { title: '', content: [], sections: [] }
    )
  );

  const responsible = contentSections[2];
  written.push(
    writeJson(
      'dataAfterFaq.json',
      responsible
        ? withSubsections(responsible)
        : { title: '', content: [], sections: [] }
    )
  );

  written.push(
    writeJson('dataFaq.json', {
      title: homeFaq ? homeFaq.heading : 'FAQ',
      faqList: homeFaq ? faqFromSubsections(homeFaq) : [],
    })
  );

  written.push(writeJson('dataFooter.json', { title: ogSiteName }));

  const keptSlugs = new Set();
  contentPages.forEach((page, index) => {
    const slug = CONTENT_SLUGS[index] || h2FromH1(page.h1).toLowerCase().replace(/[^a-z0-9]+/g, '-');
    keptSlugs.add(slug);
    written.push(writeJson(`pages/${slug}.json`, pageToJson(page)));
  });

  if (contentPages.length > CONTENT_SLUGS.length) {
    console.warn(
      `Warning: ${contentPages.length} content pages found, only ${CONTENT_SLUGS.length} slugs are reserved. Extra pages were slugified from their headings.`
    );
  }

  for (const [kind, slug] of [
    ['faq', 'faq'],
    ['privacy', 'privacy'],
    ['terms', 'terms'],
  ]) {
    if (!byKind[kind]) continue;
    keptSlugs.add(slug);
    written.push(
      writeJson(
        `pages/${slug}.json`,
        pageToJson(byKind[kind], { faqFromH2: kind === 'faq' })
      )
    );
  }

  removeStalePages(keptSlugs);

  const sitemapPaths = ['/'];
  for (const slug of [...CONTENT_SLUGS, 'faq', 'privacy', 'terms']) {
    if (keptSlugs.has(slug)) sitemapPaths.push(`/${slug}`);
  }
  for (const slug of keptSlugs) {
    const pathname = `/${slug}`;
    if (!sitemapPaths.includes(pathname)) sitemapPaths.push(pathname);
  }
  written.push(writeSitemap(SITE_URL, sitemapPaths));
  written.push(writeRobots(SITE_URL));

  const prettier = path.join(PROJECT, 'node_modules', '.bin', 'prettier');
  const jsonFiles = written.filter((file) => file.endsWith('.json'));
  if (fs.existsSync(prettier) && jsonFiles.length > 0) {
    execFileSync(prettier, ['--write', ...jsonFiles], {
      stdio: 'inherit',
      cwd: PROJECT,
    });
  }
  console.log('Done.');
}

main();
