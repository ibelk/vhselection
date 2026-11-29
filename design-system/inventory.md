# Реєстр компонентів VH Selection

Імена компонентів беруться звідси, не вигадуються в промптах
(`CLAUDE.md` → «Імена»). З уроку 9 — повні сторінки компонентів у
`design-system/docs/`; поки їх немає, цей реєстр — єдине джерело
імені й опису.

## Рядок даних (`.chart-row`)

Іконка + підпис + число в один рядок, під ним тонка смуга
(`.chart-track`/`.chart-fill`). Заміняє сіру заглушку-таблицю там, де
є факт-числа без готового графіка.

- **Класи:** `.chart-rows` (контейнер), `.chart-row`, `.chart-icon`,
  `.chart-label`, `.chart-value`, `.chart-track`, `.chart-fill`.
- **Токени:** `--color-accent` (іконка, число, смуга), `--chart-grid`
  (трек), `--font-mono`/`--text-display-md` (число).
- **Де стоїть:** `wireframes/home.html`, `wireframes/home-empty.html`
  (зона «Воронка відбору»).
- **Правило ширини смуги:** усі `.chart-fill` — однакової ширини
  (65%), доки в research.md немає підтверджених цифр (DESIGN.md →
  «Перенесення на Головний екран»). Не читається як порівняння,
  лише стильовий елемент.

## Іконка стану (`.state-icon`)

Підписана іконка над текстом порожнього чи помилкового стану —
заміна сірого плейсхолдера. Набір і стиль іконок — Bootstrap Icons,
лінійні (без `-fill`), DESIGN.md → «Напрями і вибір».

- **Класи:** `.state-icon` (порожній стан, `--color-ink-soft`),
  `.state-icon.state-icon--error` (стан помилки, `--color-error-bg`,
  більший розмір).
- **Де стоїть:**
  - `wireframes/home-empty.html` — `bi-chat-square-quote` (блок
    довіри), `bi-clipboard-x` (чекліст критеріїв)
  - `wireframes/home-error.html` — `bi-exclamation-triangle`
  - `wireframes/catalog-empty.html` — `bi-shop` (каталог порожній),
    `bi-funnel` (фільтри без результату)
  - `wireframes/catalog-error.html` — `bi-exclamation-triangle`
- **Правило:** та сама іконка помилки (`bi-exclamation-triangle`) на
  обох екранах — Головний і Каталог виглядають як один продукт
  (DESIGN.md → «Порівняння»).
