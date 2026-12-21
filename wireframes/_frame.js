// Перемикач станів усередині однієї сторінки (wireframes/_conventions.md,
// розділ 1а) — на пряме прохання користувача 2026-12-21: стани більше не
// окремі .html-файли, а data-state-панелі в тому самому <main>.
(function () {
  function activate(shell, target) {
    var main = shell.querySelector('main');
    if (!main) return;
    main.querySelectorAll(':scope > [data-state]').forEach(function (panel) {
      var isActive = panel.getAttribute('data-state') === target;
      panel.hidden = !isActive;
      if (isActive && panel.dataset.title) document.title = panel.dataset.title;
    });
    shell.querySelectorAll('.state-switch li').forEach(function (li) {
      var link = li.querySelector('[data-state-target]');
      li.classList.toggle('current', !!link && link.getAttribute('data-state-target') === target);
    });
  }

  document.addEventListener('click', function (e) {
    var link = e.target.closest('[data-state-target]');
    if (!link) return;
    var shell = link.closest('.shell');
    if (!shell) return;
    e.preventDefault();
    activate(shell, link.getAttribute('data-state-target'));
  });

  // Прихід з іншого маршруту може просити одразу показати не-базову
  // панель, напр. catalog.html -> winery.html#loading (flows.md,
  // вузол L -> M0).
  var hash = window.location.hash.slice(1);
  if (hash) {
    document.querySelectorAll('.shell').forEach(function (shell) {
      if (shell.querySelector('main > [data-state="' + hash + '"]')) {
        activate(shell, hash);
      }
    });
  }
})();
