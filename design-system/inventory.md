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
  (трек), `--font-body` з `font-variant-numeric: tabular-nums`/
  `--text-display-md` (число — окремого моно-шрифту більше нема,
  DESIGN.md → «Шрифти — третя ітерація»).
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

## Випадаючий список (`.select`)

Кастомна заміна нативного `<select>` — відкритий список нативного
select рендериться рівнем OS/браузера й не стилізується жодним CSS
(DESIGN.md → «Кастомний dropdown»). Патерн — APG "Collapsible
Dropdown Listbox" (select-only combobox): фокус лишається на кнопці,
підсвічування в списку веде `aria-activedescendant`.

- **Класи:** `.select` (контейнер, `data-select`), `.select-trigger`
  (кнопка — видиме значення + `.select-caret`), `.select-list`
  (`role="listbox"`, `[role="option"]`, `.select-check` — іконка
  позначки обраного, прихована opacity, крім обраної опції).
- **Токени:** `--color-border`/`--color-surface`/`--color-ink`
  (тригер), `--color-accent-soft` (підсвічена опція),
  `--color-accent` (обрана опція, текст і `.select-check`),
  `--radius-sm`, `--shadow-sm` (панель списку), `--font-body`.
- **Поведінка:** `design-system/select.js` — без фреймворків, один
  скрипт ініціалізує всі `[data-select]` на сторінці. Прогресивного
  фолбеку на справжній `<select>` нема навмисно: вайрфрейми без
  бекенду, значення ніде насправді не надсилаються.
- **Де стоїть:** `wireframes/catalog.html`, `wireframes/catalog-
  empty.html` (поля «Region / country of origin» і «Variety /
  specialty»), демо на `concept/home-concept.html` → «Компоненти».
- **Чого НЕ зачепило (на момент додавання):** чекбокси `fieldset`
  «Certifications» на Списку виноробень лишались нативними — заміну
  на `.checkbox` зроблено окремим кроком нижче, за прямим проханням.

## Чекбокс (`.checkbox`) і радіокнопка (`.radio`)

Кастомний візуальний шар над нативним `<input type="checkbox">`/
`<input type="radio">` — сам `<input>` лишається (перемикання,
клавіатура, доступність — повністю нативні), прихований лише
візуально (`sr-only`, фокусованість і скрінрідер не втрачають);
видимий квадрат/коло — сусідній `<span>`, перемикається через CSS
`:checked + span`. На відміну від `.select`, повної заміни нативного
контролу тут не знадобилось — відкритий стан `<select>` рендериться
рівнем OS (DESIGN.md → «Кастомний dropdown»), а в чекбокса/радіо
такої панелі нема, усе лежить у звичайному потоці сторінки.

- **Класи:** `.checkbox`/`.radio` (обгортка-`<label>`),
  `.checkbox-box` (квадрат, `--radius-sm`, іконка `bi-check`,
  непрозорість 0→1), `.radio-dot` (коло, внутрішня крапка
  `::after`), `.checkbox-label`/`.radio-label`.
- **Токени:** `--color-border`/`--color-surface` (стан off),
  `--color-accent` (стан on — фон чекбокса, бордер і крапка радіо),
  `--radius-sm`, `--font-body`, `--text-small`.
- **Де стоїть:** `wireframes/catalog.html`, `wireframes/catalog-
  empty.html` (`fieldset` «Certifications» — `.checkbox`); демо
  `.checkbox` і `.radio` на `concept/home-concept.html` →
  «Компоненти». `.radio` поки не використано на жодному реальному
  екрані — у реєстрі зафіксовано чесно, не вигадуючи під нього поле.
