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

function optionalVar(vars, key) {
  const value = vars[key];
  return value || '';
}

function requireVar(vars, key) {
  const value = optionalVar(vars, key);
  if (!value) throw new Error(`Missing Figma variable: ${key}`);
  return value;
}

function currentProp(css, name, fallback) {
  const pattern = new RegExp(
    `${name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*:\\s*([^;]+)`
  );
  const match = css.match(pattern);
  return match ? match[1].trim() : fallback;
}

function fontSize(vars, key, fallback) {
  const raw = optionalVar(vars, key);
  if (!raw) return fallback;
  const match = raw.match(/size:\s*(\d+)/);
  if (!match) throw new Error(`No font size in ${key}: ${raw}`);
  return `${match[1]}px`;
}

function fontLineHeight(vars, key, fallback) {
  const raw = optionalVar(vars, key);
  if (!raw) return fallback;
  const match = raw.match(/lineHeight:\s*(\d+)px/);
  if (!match) return fallback;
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

function withAlpha(hex, alphaHex) {
  const clean = hex.replace('#', '');
  if (clean.length === 8) return `#${clean}`;
  if (clean.length !== 6) return hex;
  return `#${clean}${alphaHex}`;
}

function main() {
  const vars = JSON.parse(fs.readFileSync(FIGMA_PATH, 'utf8'));
  let css = fs.readFileSync(TOKENS_PATH, 'utf8');

  const bg = requireVar(vars, 'Monobrand/main color/BG');
  const blocks = requireVar(vars, 'Monobrand/main color/blocks');
  const footer = requireVar(vars, 'Monobrand/main color/footer second color');
  const text = requireVar(vars, 'Monobrand/main color/text');
  const white = requireVar(vars, 'Monobrand/White/100%');
  const large = requireVar(vars, 'Monobrand/Button/Large');
  const small = requireVar(vars, 'Monobrand/Button/Small');
  const accent = requireVar(vars, 'Monobrand/accent/accent');
  const text50 =
    optionalVar(vars, 'Monobrand/main color/50%') || withAlpha(text, '80');
  const gray = optionalVar(vars, 'Monobrand/Purple/100-20') || footer;
  const stroke = requireVar(vars, 'Stroke/White 20%');
  const black20 = requireVar(vars, 'Monobrand/Button/Black 20%');
  const headingFamily = fontFamily(vars, 'Desktop/H1');
  const bodyFamily = fontFamily(vars, 'Desktop/B1-20');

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
    '--font-family-main': `var(--font-onest), '${headingFamily}', sans-serif`,
    '--font-family-second': `var(--font-roboto), '${bodyFamily}', sans-serif`,
    '--font-weight-main': '700',
    '--font-weight-second': '500',
    '--bg-accent': accent,
    '--color-text-50': text50,
    '--color-gray': gray,
    '--after-element': stroke,
    '--after-element-second': black20,
    '--button-primary-bg': large,
    '--button-primary-color': white,
    '--button-secondary-bg': small,
    '--button-secondary-color': white,
    '--header-buttons-color-text': text,
    '--table-head': small,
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
    ['h1', 'Desktop/H1', 'Mobile/H1', '48px', '32px'],
    ['h2', 'Desktop/H2', 'Mobile/H2', '40px', '28px'],
    ['h3', 'Desktop/H3', 'Mobile/H3', '24px', '20px'],
    ['h4', 'Desktop/H4', 'Mobile/H4', '20px', '18px'],
    ['welcome', 'Desktop/Welcome', 'Mobile/Welcome', '32px', '24px'],
    ['slogan', 'Desktop/Slogan', 'Mobile/Slogan', '16px', '14px'],
    ['b1', 'Desktop/B1-20', 'Mobile/B1-18', '20px', '18px'],
    ['b2', 'Desktop/B2-24', 'Mobile/B2-18', '24px', '18px'],
    ['card', 'Desktop/Card Block', 'Mobile/Card Block', '24px', '16px'],
  ];
  const sizes = pairs.flatMap(([name, desktop, mobile, desktopFallback, mobileFallback]) => [
    [
      `--font-size-${name}`,
      fontSize(vars, desktop, currentProp(css, `--font-size-${name}`, desktopFallback)),
    ],
    [
      `--font-size-${name}-mobile`,
      fontSize(
        vars,
        mobile,
        currentProp(css, `--font-size-${name}-mobile`, mobileFallback)
      ),
    ],
  ]);
  sizes.push(
    [
      '--line-height-b1',
      fontLineHeight(
        vars,
        'Desktop/B1-20',
        currentProp(css, '--line-height-b1', '40px')
      ),
    ],
    [
      '--line-height-b1-mobile',
      fontLineHeight(
        vars,
        'Mobile/B1-18',
        currentProp(css, '--line-height-b1-mobile', '32px')
      ),
    ]
  );
  css = upsertFontSizes(css, sizes);

  fs.writeFileSync(TOKENS_PATH, css, 'utf8');
  console.log('Wrote styles/tokens.css');
}

main();
