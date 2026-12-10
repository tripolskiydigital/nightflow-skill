// node init.mjs <рабочая папка> [--update]
// Раскладывает в рабочую папку шаблоны и скрипты скилла. Существующие файлы не трогает.
// --update перезаписывает только shared/lead-template и shared/tools (кроме node_modules).
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const SKILL = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const update = args.includes('--update');
const ws = args.find((a) => !a.startsWith('--'));
if (!ws) { console.log('node init.mjs <рабочая папка> [--update]'); process.exit(1); }
const W = path.resolve(ws);
fs.mkdirSync(W, { recursive: true });

const cfgPath = path.join(W, 'nightflow.json');
if (!fs.existsSync(cfgPath)) {
  fs.copyFileSync(path.join(SKILL, 'assets/nightflow.example.json'), cfgPath);
  console.log(`Создан ${cfgPath}. Заполни его (см. references/setup.md) и запусти init.mjs ещё раз.`);
  process.exit(0);
}
const cfg = JSON.parse(fs.readFileSync(cfgPath, 'utf8'));
if (!cfg.studio || /^<.*>$/.test(cfg.studio)) { console.log('В nightflow.json не задано поле studio: оно нужно для плашки демо и подписи.'); process.exit(1); }

const TEXT = /\.(md|json|tsx?|mjs|js|css|html|conf|sh|ya?ml)$|Dockerfile$|^\.\w+ignore$/;
const subst = (t) => t.replaceAll('{{STUDIO}}', cfg.studio).replaceAll('{{STAGE_ORIGIN}}', cfg.stage_origin || '').replaceAll('{{STAGE_BRANCH}}', cfg.stage_branch || 'stage/leads');
const made = [], kept = [];
function copy(src, dst, force, skip = () => false) {
  const st = fs.statSync(src);
  if (st.isDirectory()) {
    for (const e of fs.readdirSync(src)) if (!skip(e)) copy(path.join(src, e), path.join(dst, e), force, skip);
    return;
  }
  if (fs.existsSync(dst) && !force) { kept.push(path.relative(W, dst)); return; }
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  if (TEXT.test(path.basename(src))) fs.writeFileSync(dst, subst(fs.readFileSync(src, 'utf8')));
  else fs.copyFileSync(src, dst);
  if (path.basename(dst).endsWith('.sh')) fs.chmodSync(dst, 0o755);
  made.push(path.relative(W, dst));
}

copy(path.join(SKILL, 'assets/workspace'), W, false);
copy(path.join(SKILL, 'assets/lead-template'), path.join(W, 'shared/lead-template'), update);
copy(path.join(SKILL, 'scripts'), path.join(W, 'shared/tools'), update, (n) => n === 'node_modules' || n === 'init.mjs');
for (const d of ['logs', 'shared/components']) {
  fs.mkdirSync(path.join(W, d), { recursive: true });
  const keep = path.join(W, d, '.gitkeep');
  if (!fs.readdirSync(path.join(W, d)).length) fs.writeFileSync(keep, '');
}
const HEAD = (n) => `# Кандидаты: ${n}\n\nСтатусы: отобран, отброшен, в работе, готов, запас.\n\n| Дата | Домен | Запрос | CMS | Оценка 1–10 | Статус | Причина или slug |\n|---|---|---|---|---|---|---|\n`;
for (const n of cfg.niches || []) {
  const f = path.join(W, n, 'candidates.md');
  if (fs.existsSync(f)) continue;
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, HEAD(n));
  made.push(path.relative(W, f));
}

console.log(`Готово: ${W}\nСоздано или обновлено: ${made.length}${kept.length ? `, оставлено как было: ${kept.length}` : ''}`);
console.log('Дальше: cd shared/tools && pnpm install && pnpm exec playwright-core install chromium');
if (!fs.existsSync(path.join(W, '.git'))) console.log('Рабочая папка ещё не git-репозиторий: git init.');
