/**
 * Apply figma-variables.json colours and type sizes to src/app/styles/tokens.css.
 * Reads FIGMA_VARIABLES from the environment. Missing optional keys are skipped.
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
const TOKENS_PATH = path.join(PROJECT, 'src', 'app', 'styles', 'tokens.css');

function requireVar(vars, key) {
  const value = vars[key];
  if (value == null || value === '') {
    throw new Error(`Missing Figma variable: ${key}`);
  }
  return value;
}

function optionalVar(vars, key) {
  const value = vars[key];
  return value == null || value === '' ? null : value;
}

function fontSize(vars, key, fallbackKey) {
  const raw = optionalVar(vars, key) ?? (fallbackKey ? optionalVar(vars, fallbackKey) : null);
  if (!raw) throw new Error(`Missing Figma variable: ${key}`);
  const match = String(raw).match(/size:\s*(\d+)/);
  if (!match) throw new Error(`No font size in ${key}: ${raw}`);
  return `${match[1]}px`;
}

function fontLineHeight(vars, key) {
  const raw = requireVar(vars, key);
  const match = String(raw).match(/lineHeight:\s*(\d+)px/);
  if (!match) return null;
  return `${match[1]}px`;
}

function fontFamilyName(vars, key) {
  const raw = requireVar(vars, key);
  const match = String(raw).match(/family:\s*"([^"]+)"/);
  if (!match) throw new Error(`No font family in ${key}: ${raw}`);
  return match[1];
}

function fontWeight(vars, key) {
  const raw = optionalVar(vars, key);
  if (!raw) return null;
  const match = String(raw).match(/weight:\s*(\d+)/);
  return match ? match[1] : null;
}

function cssFontFamily(family) {
  const normalized = family.toLowerCase();
  if (normalized.includes('gill')) {
    return `'Gill Sans', 'Gill Sans MT', var(--font-helvetica), Arial, sans-serif`;
  }
  if (normalized.includes('roboto')) {
    return `var(--font-roboto), '${family}', sans-serif`;
  }
  if (normalized.includes('helvetica')) {
    return `var(--font-helvetica), '${family}', Arial, sans-serif`;
  }
  return `'${family}', sans-serif`;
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
  const block = sizes.map(([name, value]) => `  ${name}: ${value};`).join('\n');
  const existing = css.match(/\n  --font-size-h1:[\s\S]*?(?=\n\})/);
  if (existing) return css.replace(existing[0], `\n${block}`);
  return css.replace(/\n\}/, `\n${block}\n}`);
}

function main() {
  if (!fs.existsSync(FIGMA_PATH)) {
    console.error(`Missing ${path.basename(FIGMA_PATH)}`);
    process.exit(1);
  }

  const vars = JSON.parse(fs.readFileSync(FIGMA_PATH, 'utf8'));
  const bg = requireVar(vars, 'Monobrand/main color/BG');
  const first = requireVar(vars, 'Monobrand/main color/first color');
  const second = requireVar(vars, 'Monobrand/main color/second color');
  const footerColor = requireVar(vars, 'Monobrand/main color/footer color');
  const text = requireVar(vars, 'Monobrand/main color/text');
  const white = requireVar(vars, 'Monobrand/White/100%');
  const accent = requireVar(vars, 'Monobrand/accent/100%');
  const large = requireVar(vars, 'Monobrand/Button/Large');
  const small = requireVar(vars, 'Monobrand/Button/Small');
  const black20 = requireVar(vars, 'Monobrand/Button/Black 20%');
  const muted = optionalVar(vars, '50%') || '#00000080';
  const headingFamily = fontFamilyName(vars, 'Desktop/H1');
  const bodyFamily = fontFamilyName(vars, 'Desktop/B1-20');
  const headingWeight = fontWeight(vars, 'Desktop/H1');
  const bodyWeight = fontWeight(vars, 'Desktop/B1-20');

  let css = fs.readFileSync(TOKENS_PATH, 'utf8');
  const assignments = {
    '--main-bg': bg,
    '--bg-red-gradient': bg,
    '--bg-section-second': bg,
    '--bg-header': footerColor,
    '--bg-footer': first,
    '--color-white': white,
    '--color-black': text,
    '--color-text-50': muted,
    '--color-purple': accent,
    '--border-yellow': accent,
    '--gold-gradient': large,
    '--font-family-main': cssFontFamily(headingFamily),
    '--font-family-second': cssFontFamily(bodyFamily),
    '--border-radius': '12px',
    '--border-radius-button': '8px',
    '--border-radius-second': '12px',
    '--button-radius-desktop': '8px',
    '--button-radius-mobile': '8px',
    '--after-element': black20,
    '--after-element-second': black20,
    '--button-primary-bg': large,
    '--button-primary-color': white,
    '--button-secondary-bg': small,
    '--button-secondary-color': white,
    '--table-head': bg,
    '--table-head-color': text,
    '--table-body': second,
    '--table-body-color': text,
    '--welcome-bonus-color': white,
    '--bonus-section-text': white,
    '--top-casino-text-color': text,
    '--top-games-text-color': white,
    '--payments-table-head': bg,
    '--payments-table-body': second,
    '--payments-text-left': accent,
    '--software-provider-card-bg': second,
    '--faq-question-color': text,
    '--faq-text-color': text,
    '--support-text-color': text,
    '--last-text-color': text,
    '--copyright': white,
    '--line-on-dark': black20,
  };

  if (headingWeight) assignments['--font-weight-main'] = headingWeight;
  if (bodyWeight) assignments['--font-weight-second'] = bodyWeight;

  for (const [name, value] of Object.entries(assignments)) {
    css = setCustomProp(css, name, value);
  }

  const h1 = fontSize(vars, 'Desktop/H1');
  const h3 = fontSize(vars, 'Desktop/H3');
  const h4 = fontSize(vars, 'Desktop/H4');
  const welcome = fontSize(vars, 'Desktop/Welcome');
  const slogan = fontSize(vars, 'Desktop/Slogan');
  const b1 = fontSize(vars, 'Desktop/B1-20');
  const card = fontSize(vars, 'Desktop/Card Block');
  const sizes = [
    ['--font-size-h1', h1],
    ['--font-size-h1-mobile', '28px'],
    ['--font-size-h2', h1],
    ['--font-size-h2-mobile', '28px'],
    ['--font-size-h3', h3],
    ['--font-size-h3-mobile', '24px'],
    ['--font-size-h4', h4],
    ['--font-size-h4-mobile', '18px'],
    ['--font-size-welcome', welcome],
    ['--font-size-welcome-mobile', '20px'],
    ['--font-size-slogan', slogan],
    ['--font-size-slogan-mobile', '14px'],
    ['--font-size-b1', b1],
    ['--font-size-b1-mobile', '18px'],
    ['--font-size-b2', b1],
    ['--font-size-b2-mobile', '18px'],
    ['--font-size-card', card],
    ['--font-size-card-mobile', '16px'],
  ];
  const lineHeight = fontLineHeight(vars, 'Desktop/B1-20');
  if (lineHeight) {
    sizes.push(
      ['--line-height-b1', lineHeight],
      ['--line-height-b1-mobile', '32px']
    );
  }
  css = upsertFontSizes(css, sizes);

  fs.writeFileSync(TOKENS_PATH, css, 'utf8');
  console.log('Wrote', TOKENS_PATH);
}

main();
