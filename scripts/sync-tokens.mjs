/**
 * Apply figma-variables.json colours and type sizes to styles/tokens.css.
 * Reads FIGMA_VARIABLES from the environment.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PROJECT = path.join(__dirname, '..');

function envValue(name) {
  const raw = process.env[name] ?? '';
  return raw.replace(/^['"]|['"]$/g, '').trim();
}

const FIGMA_PATH = path.join(
  PROJECT,
  envValue('FIGMA_VARIABLES') || 'figma-variables.json'
);
const TOKENS_PATH = path.join(PROJECT, 'styles', 'tokens.css');

function requireVar(vars, key) {
  const value = vars[key];
  if (!value) throw new Error(`Missing Figma variable: ${key}`);
  return value;
}

function fontSize(vars, key) {
  const raw = requireVar(vars, key);
  const match = raw.match(/size:\s*(\d+)/);
  if (!match) throw new Error(`No font size in ${key}: ${raw}`);
  return `${match[1]}px`;
}

function fontLineHeight(vars, key) {
  const raw = requireVar(vars, key);
  const match = raw.match(/lineHeight:\s*(\d+)px/);
  if (!match) throw new Error(`No line height in ${key}: ${raw}`);
  return `${match[1]}px`;
}

function fontFamily(vars, key) {
  const raw = requireVar(vars, key);
  const match = raw.match(/family:\s*"([^"]+)"/);
  if (!match) throw new Error(`No font family in ${key}: ${raw}`);
  return match[1];
}

function setCustomProp(css, name, value) {
  const pattern = new RegExp(
    `(${name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*:\\s*)[^;]+`
  );
  if (!pattern.test(css)) {
    return css.replace(/:root\s*\{/, `:root {\n  ${name}: ${value};`);
  }
  return css.replace(pattern, `$1${value}`);
}

function upsertFontSizes(css, sizes) {
  const block = sizes
    .map(([name, value]) => `  ${name}: ${value};`)
    .join('\n');
  const existing = css.match(/\n  --font-size-h1:[\s\S]*?(?=\n\})/);
  if (existing) return css.replace(existing[0], `\n${block}`);
  return css.replace(/\n\}/, `\n${block}\n}`);
}

function main() {
  const vars = JSON.parse(fs.readFileSync(FIGMA_PATH, 'utf8'));
  const bg = requireVar(vars, 'Monobrand/main color/BG');
  const blocks = requireVar(vars, 'Monobrand/main color/blocks');
  const footer = requireVar(vars, 'Monobrand/main color/footer second color');
  const text = requireVar(vars, 'Monobrand/main color/text');
  const white = requireVar(vars, 'Monobrand/White/100%');
  const large = requireVar(vars, 'Monobrand/Button/Large');
  const small = requireVar(vars, 'Monobrand/Button/Small');
  const accent = requireVar(vars, 'Monobrand/accent/accent');
  const text50 = requireVar(vars, 'Monobrand/main color/50%');
  const gray = requireVar(vars, 'Monobrand/Purple/100-20');
  const stroke = requireVar(vars, 'Stroke/White 20%');
  const black20 = requireVar(vars, 'Monobrand/Button/Black 20%');
  const headingFamily = fontFamily(vars, 'Desktop/H1');
  const bodyFamily = fontFamily(vars, 'Desktop/B1-20');

  let css = fs.readFileSync(TOKENS_PATH, 'utf8');
  const assignments = {
    '--main-bg': bg,
    '--color-white': white,
    '--color-black': text,
    '--bg-red-gradient': blocks,
    '--bg-section-second': blocks,
    '--bg-header': bg,
    '--bg-footer': footer,
    '--bg-footer-inside': blocks,
    '--color-purple': accent,
    '--border-yellow': stroke,
    '--font-family-main': `var(--font-jersey), '${headingFamily}', sans-serif`,
    '--font-family-second': `var(--font-roboto), '${bodyFamily}', sans-serif`,
    '--font-weight-second': '400',
    '--bg-accent': accent,
    '--color-text-50': text50,
    '--color-gray': gray,
    '--after-element': stroke,
    '--after-element-second': black20,
    '--button-primary-bg': large,
    '--button-primary-color': bg,
    '--button-secondary-bg': small,
    '--button-secondary-color': white,
    '--header-buttons-color-text': text,
    '--table-head': blocks,
    '--table-head-color': text,
    '--table-body': blocks,
    '--table-body-color': text,
    '--welcome-bonus-color': text,
    '--bonus-section-text': text,
    '--bonus-section-bg': blocks,
    '--h1-section-bg': blocks,
    '--h1-section-text': text,
    '--top-casino-text-color': text,
    '--top-games-text-color': text,
    '--payments-text-left': text,
    '--faq-question-color': text,
    '--faq-text-color': text,
    '--support-text-color': text,
    '--last-text-color': text,
  };

  for (const [name, value] of Object.entries(assignments)) {
    css = setCustomProp(css, name, value);
  }

  const pairs = [
    ['h1', 'Desktop/H1', 'Mobile/H1'],
    ['h2', 'Desktop/H2', 'Mobile/H2'],
    ['h3', 'Desktop/H3', 'Mobile/H3'],
    ['h4', 'Desktop/H4', 'Mobile/H4'],
    ['welcome', 'Desktop/Welcome', 'Mobile/Welcome'],
    ['slogan', 'Desktop/Slogan', 'Mobile/Slogan'],
    ['b1', 'Desktop/B1-20', 'Mobile/B1-18'],
    ['b2', 'Desktop/B2-24', 'Mobile/B2-18'],
    ['card', 'Desktop/Card Block', 'Mobile/Card Block'],
  ];
  const sizes = pairs.flatMap(([name, desktop, mobile]) => [
    [`--font-size-${name}`, fontSize(vars, desktop)],
    [`--font-size-${name}-mobile`, fontSize(vars, mobile)],
  ]);
  sizes.push(
    ['--line-height-b1', fontLineHeight(vars, 'Desktop/B1-20')],
    ['--line-height-b1-mobile', fontLineHeight(vars, 'Mobile/B1-18')]
  );
  css = upsertFontSizes(css, sizes);

  fs.writeFileSync(TOKENS_PATH, css, 'utf8');
  console.log('Wrote styles/tokens.css');
}

main();
