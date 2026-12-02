/**
 * Parse bilingual content MD → messages/fr-FR.json + messages/en.json
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PROJECT = path.join(__dirname, '..');
const MD_PATH = path.join(
  PROJECT,
  'casino sans vérification - fr+en (FR) (1).md'
);
const OUT_DIR = path.join(PROJECT, 'messages');

const PAGE_MAP = {
  MAIN: { body: 'homePage', meta: 'metaData', kind: 'home' },
  ACCUEIL: { body: 'homePage', meta: 'metaData', kind: 'home' },
  ABOUT: { body: 'aboutUs', meta: 'aboutUsMeta', kind: 'legal' },
  'À PROPOS': { body: 'aboutUs', meta: 'aboutUsMeta', kind: 'legal' },
  FAQ: { body: 'faqPage', meta: 'faqPageMeta', kind: 'faq' },
  'FAQ (FR)': { body: 'faqPage', meta: 'faqPageMeta', kind: 'faq' },
  TERMS: {
    body: 'termsAndConditions',
    meta: 'termsAndConditionsMeta',
    kind: 'legal',
  },
  "CONDITIONS D'UTILISATION (FR)": {
    body: 'termsAndConditions',
    meta: 'termsAndConditionsMeta',
    kind: 'legal',
  },
  'CONDITIONS D’UTILISATION (FR)': {
    body: 'termsAndConditions',
    meta: 'termsAndConditionsMeta',
    kind: 'legal',
  },
  PRIVACY: {
    body: 'privacyPolicy',
    meta: 'privacyPolicyMeta',
    kind: 'legal',
  },
  CONFIDENTIALITÉ: {
    body: 'privacyPolicy',
    meta: 'privacyPolicyMeta',
    kind: 'legal',
  },
};

function normalizeText(s) {
  return s
    .replace(/\\([+\-|.])/g, '$1')
    .replace(/\u202f/g, ' ')
    .replace(/\u00a0/g, ' ')
    .trim();
}

function cellText(node) {
  if (!node) return '';
  if (node.type === 'text') return node.value || '';
  if (node.type === 'inlineCode') return node.value || '';
  if (node.children) return node.children.map(cellText).join('');
  return '';
}

function listItems(listNode) {
  return (listNode.children || []).map((li) =>
    normalizeText(
      (li.children || [])
        .map((c) => {
          if (c.type === 'paragraph') return cellText(c);
          return cellText(c);
        })
        .join(' ')
    )
  );
}

function tableFromNode(tableNode) {
  const rows = (tableNode.children || []).map((row) =>
    (row.children || []).map((cell) => normalizeText(cellText(cell)))
  );
  if (rows.length === 0) return null;
  const [headers, ...body] = rows;
  return { type: 'table', headers, rows: body };
}

function nodesToContent(nodes) {
  const items = [];
  for (const node of nodes) {
    if (node.type === 'paragraph') {
      const text = normalizeText(cellText(node));
      if (text) items.push({ type: 'paragraph', text });
    } else if (node.type === 'heading') {
      const text = normalizeText(cellText(node)).replace(/^H[23]:\s*/i, '');
      if (text) {
        items.push({
          type: 'heading',
          level: Math.min(4, Math.max(2, node.depth || 3)),
          text,
        });
      }
    } else if (node.type === 'list') {
      items.push({
        type: node.ordered ? 'list-number' : 'list-dotted',
        items: listItems(node),
      });
    } else if (node.type === 'table') {
      const t = tableFromNode(node);
      if (t) items.push(t);
    }
  }
  return items;
}

function parsePageBody(rawBody, kind) {
  const tree = unified().use(remarkParse).use(remarkGfm).parse(rawBody);
  const children = tree.children || [];

  let titleTag = '';
  let metaDescription = '';
  let h1 = '';
  const introNodes = [];
  const sections = [];
  let currentSection = null;
  let phase = 'pre'; // pre | intro | section

  for (const node of children) {
    if (node.type === 'paragraph') {
      const text = normalizeText(cellText(node));
      const titleMatch = text.match(/^\*?\*?Title tag:\*?\*?\s*(.+)$/i);
      const metaMatch = text.match(/^\*?\*?Meta description:\*?\*?\s*(.+)$/i);
      // Also handle bare "Title tag:" without markdown bold on same line start
      const titleBare = text.match(/^Title tag:\s*(.+)$/i);
      const metaBare = text.match(/^Meta description:\s*(.+)$/i);
      if (titleMatch || titleBare) {
        titleTag = normalizeText((titleMatch || titleBare)[1]);
        continue;
      }
      if (metaMatch || metaBare) {
        metaDescription = normalizeText((metaMatch || metaBare)[1]);
        continue;
      }
    }

    if (node.type === 'heading' && node.depth === 1) {
      const text = normalizeText(cellText(node));
      if (/^H1:/i.test(text) || !h1) {
        h1 = text.replace(/^H1:\s*/i, '');
        phase = 'intro';
        continue;
      }
    }

    if (node.type === 'heading' && node.depth === 2) {
      const heading = normalizeText(cellText(node)).replace(/^H2:\s*/i, '');
      currentSection = { heading, content: [] };
      sections.push(currentSection);
      phase = 'section';
      continue;
    }

    if (phase === 'intro') {
      introNodes.push(node);
    } else if (phase === 'section' && currentSection) {
      currentSection.content.push(node);
    }
  }

  const content = nodesToContent(introNodes);
  const mappedSections = sections.map((s) => ({
    heading: s.heading,
    content: nodesToContent(s.content),
  }));

  let faq = null;
  if (kind === 'faq') {
    // Flatten H3 headings inside sections into FAQ Q&A pairs
    faq = [];
    for (const section of mappedSections) {
      let currentQ = null;
      let answerItems = [];
      const flush = () => {
        if (currentQ) {
          const text = answerItems
            .map((it) => {
              if (it.type === 'paragraph') return it.text;
              if (it.type === 'list-dotted' || it.type === 'list-number')
                return it.items.map((x) => `• ${x}`).join('\n');
              return '';
            })
            .filter(Boolean)
            .join('\n\n');
          faq.push({ title: currentQ, text });
        }
        currentQ = null;
        answerItems = [];
      };
      for (const item of section.content) {
        if (item.type === 'heading') {
          flush();
          currentQ = item.text.replace(/^H3:\s*/i, '');
        } else {
          answerItems.push(item);
        }
      }
      flush();
    }
  }

  return {
    meta: {
      title: titleTag || h1,
      description: metaDescription || '',
    },
    body: {
      title: h1,
      content,
      sections: kind === 'faq' ? [] : mappedSections,
      ...(kind === 'faq' ? { faq } : {}),
    },
  };
}

function splitPages(raw) {
  // Normalize Title tag lines that aren't bold
  const normalized = raw.replace(/^Title tag:/gm, '**Title tag:**');
  const re = /^# PAGE \d+ — (.+)\s*$/gm;
  const matches = [...normalized.matchAll(re)];
  const pages = [];
  for (let i = 0; i < matches.length; i++) {
    const m = matches[i];
    const name = m[1].trim();
    const start = m.index + m[0].length;
    const end =
      i + 1 < matches.length ? matches[i + 1].index : normalized.length;
    const body = normalized.slice(start, end).trim();
    const isFr =
      /ACCUEIL|À PROPOS|CONFIDENTIALITÉ|CONDITIONS|FAQ \(FR\)/i.test(name) ||
      (name === 'FAQ' &&
        i > 2 &&
        matches[i - 1] &&
        /À PROPOS|ABOUT/i.test(matches[i - 1][1]));
    // Simpler: first 5 pages EN (MAIN..PRIVACY), next 5 FR
    const locale = i < 5 ? 'en' : 'fr-FR';
    pages.push({ name, body, locale, index: i });
  }
  return pages;
}

function baseUi(locale) {
  const isFr = locale === 'fr-FR';
  return {
    LanguageSelect: {
      french: 'FR',
      english: 'EN',
    },
    footer: {
      title: 'casino sans vérification',
      about: isFr ? 'À propos' : 'About',
      faq: 'FAQ',
      terms: isFr ? 'Conditions' : 'Terms',
      privacy: isFr ? 'Confidentialité' : 'Privacy',
    },
    header_section: {
      playNow: isFr ? 'Jouer' : 'Play Now',
    },
    notFoundPage: {
      title: isFr ? 'Page introuvable' : 'Page not found',
      description: isFr
        ? 'La page demandée n’existe pas.'
        : 'The page you requested does not exist.',
      home: isFr ? 'Accueil' : 'Home',
    },
  };
}

function main() {
  const raw = fs.readFileSync(MD_PATH, 'utf8');
  const pages = splitPages(raw);
  const byLocale = {
    en: baseUi('en'),
    'fr-FR': baseUi('fr-FR'),
  };

  for (const page of pages) {
    const key = Object.keys(PAGE_MAP).find((k) =>
      page.name.toUpperCase().includes(k.toUpperCase())
    );
    // Prefer exact-ish match
    let mapKey = null;
    for (const k of Object.keys(PAGE_MAP)) {
      if (page.name === k || page.name.toUpperCase() === k.toUpperCase()) {
        mapKey = k;
        break;
      }
    }
    if (!mapKey) {
      for (const k of Object.keys(PAGE_MAP)) {
        if (page.name.toUpperCase().includes(k.toUpperCase())) {
          mapKey = k;
          break;
        }
      }
    }
    if (!mapKey) {
      console.warn('Unknown page', page.name);
      continue;
    }
    const cfg = PAGE_MAP[mapKey];
    const parsed = parsePageBody(page.body, cfg.kind);
    const bag = byLocale[page.locale];
    bag[cfg.meta] = {
      title: parsed.meta.title,
      description: parsed.meta.description,
    };
    bag[cfg.body] = {
      title: parsed.body.title,
      content: parsed.body.content,
      sections: parsed.body.sections,
      ...(parsed.body.faq ? { faq: parsed.body.faq } : {}),
    };
    console.log(
      `OK ${page.locale} ${mapKey} → ${cfg.body} (sections=${parsed.body.sections.length}, faq=${parsed.body.faq?.length ?? 0})`
    );
  }

  fs.mkdirSync(OUT_DIR, { recursive: true });
  for (const [locale, data] of Object.entries(byLocale)) {
    const out = path.join(OUT_DIR, `${locale}.json`);
    fs.writeFileSync(out, JSON.stringify(data, null, 2) + '\n');
    console.log('Wrote', out);
  }
}

main();
