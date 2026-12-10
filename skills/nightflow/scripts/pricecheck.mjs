// node pricecheck.mjs <leadDir> <scratchDir>
// Сверяет числа от 1000 и телефоны из <leadDir>/site/content с текстами страниц клиента (<scratchDir>/pages/*.txt от facts.mjs).
// Всё, что не нашлось, проверить глазами: цена с картинки или из PDF, опечатка или выдуманный факт.
import fs from 'fs';
import path from 'path';

const [lead, scr] = process.argv.slice(2);
if (!lead || !scr) { console.log('node pricecheck.mjs <папка лида> <временная папка с pages/>'); process.exit(1); }

const walk = (d) => fs.existsSync(d) ? fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(d, e.name)) : /\.(ts|tsx|json|md)$/.test(e.name) ? [path.join(d, e.name)] : []) : [];
const contentFiles = walk(path.join(lead, 'site/content'));
const pagesDir = path.join(scr, 'pages');
if (!fs.existsSync(pagesDir)) { console.log(`Нет ${pagesDir}: сначала facts.mjs`); process.exit(1); }
const pages = fs.readdirSync(pagesDir).filter((f) => f.endsWith('.txt')).map((f) => fs.readFileSync(path.join(pagesDir, f), 'utf8')).join('\n');

// Разделители разрядов (пробел, неразрывный, узкий) между цифрами убираем, чтобы «12 500» и «12500» совпадали.
const SEP = /(\d)[   ](?=\d{3}(?!\d))/g;
const squash = (t) => { let p; do { p = t; t = t.replace(SEP, '$1'); } while (t !== p); return t; };
const pagesNum = squash(pages);
const pagesDigits = pages.replace(/\D/g, '');
const has = (n) => new RegExp(`(^|\\D)${n}(\\D|$)`).test(pagesNum);

const missing = [];
let total = 0;
for (const f of contentFiles) {
  const src = fs.readFileSync(f, 'utf8');
  const lines = src.split('\n');
  lines.forEach((line, i) => {
    // телефоны: последние 10 цифр должны встречаться на сайте клиента
    for (const m of line.matchAll(/(?:tel:|\+7|8[\s(-]*\d{3})[\d\s()+-]{9,}/g)) {
      const d = m[0].replace(/\D/g, '').slice(-10);
      if (d.length < 10) continue;
      total++;
      if (!pagesDigits.includes(d)) missing.push(`${path.relative(lead, f)}:${i + 1} телефон ${m[0].trim()}`);
    }
    // числа от 1000: цены, площади, годы, количество
    const noTel = line.replace(/(?:tel:|\+7)[\d\s()+-]{9,}/g, '');
    for (const m of squash(noTel).matchAll(/(?<![\d#.\-/])\d{4,}(?![\d.\-/])/g)) {
      const n = m[0];
      if (/^(19|20)\d{2}$/.test(n) && /©|год|редакц/i.test(line)) continue;
      total++;
      if (!has(n)) missing.push(`${path.relative(lead, f)}:${i + 1} ${n}  «${line.trim().slice(0, 90)}»`);
    }
  });
}
console.log(`Проверено чисел и телефонов: ${total}, не найдено на страницах клиента: ${missing.length}`);
missing.forEach((x) => console.log('  ' + x));
if (missing.length) console.log('Не найденное сверить глазами (картинки, PDF) и отметить в meta.json → notes, либо исправить.');
