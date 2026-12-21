// Дерево сторінок репозиторію.
// Формат: масив гілок { branch, pages }.
// Сторінка: { title, path, children? } — path відносний від кореня репозиторію.
// path можна не вказувати для чистого розділу-групи (напр. групи
// екранів зі sitemap.md) — тоді пункт рендериться як підпис без
// посилання, а власні сторінки лежать у children.
// У дереві лише сторінки, які вже існують; гілка з'являється
// в дереві разом зі своєю першою сторінкою, розділ групи — разом зі
// своїм першим екраном.
window.NAV_TREE = [
  {
    branch: "Продукт",
    pages: [
      { title: "Головна", path: "index.html" }
    ]
  },
  {
    branch: "Ресерч",
    pages: [
      { title: "Дослідження", path: "research/research.html" }
    ]
  },
  {
    branch: "Персони",
    pages: [
      { title: "Персони та Jobs to be Done", path: "personas.html" }
    ]
  },
  {
    branch: "Структура",
    pages: [
      { title: "IA: sitemap, flows, трасування", path: "ia.html" }
    ]
  },
  {
    branch: "Екрани",
    pages: [
      { title: "Головний", path: "wireframes/home.html" },
      { title: "Контактна форма", path: "wireframes/contact.html" },
      {
        title: "Каталог",
        children: [
          { title: "Список виноробень", path: "wireframes/catalog.html" },
          { title: "Картка виноробні", path: "wireframes/winery.html" }
        ]
      }
    ]
  },
  {
    branch: "Концепт",
    pages: [
      { title: "Головний — концепт (обраний напрям)", path: "concept/home-concept.html" }
    ]
  },
  {
    branch: "Дизайн-система",
    pages: [
      { title: "Кіт компонентів", path: "design-system/docs/index.html" }
    ]
  }
];
