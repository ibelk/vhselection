/*
  Кастомний випадаючий список (.select) — заміна нативного <select>.
  Причина: відкритий список нативного select рендериться рівнем
  OS/браузера (DESIGN.md → «Кастомний dropdown») і не піддається
  стилізації жодним CSS — колір, шрифт і форма напряму F на нього
  не переносились. Візуальний шар — wireframes/screens.css (.select,
  .select-trigger, .select-list), токени — design-system/tokens.css.

  Патерн поведінки — APG "Collapsible Dropdown Listbox": фокус
  лишається на кнопці-тригері, підсвічування в списку веде
  aria-activedescendant, не DOM-фокус (https://www.w3.org/WAI/ARIA/apg/
  patterns/combobox/, варіант select-only).

  Прогресивного фолбеку на справжній <select> немає навмисно —
  вайрфрейми без бекенду, значення ніде насправді не надсилаються
  (wireframes/catalog.html: «вайрфрейм фільтрів без бекенду»).
*/
(function () {
  function initSelect(root) {
    var trigger = root.querySelector('.select-trigger');
    var list = root.querySelector('.select-list');
    var valueEl = root.querySelector('.select-value');
    var hidden = root.querySelector('input[type="hidden"]');
    var options = Array.prototype.slice.call(list.querySelectorAll('[role="option"]'));
    if (!trigger || !list || !options.length) return;

    var activeIndex = options.findIndex(function (o) {
      return o.getAttribute('aria-selected') === 'true';
    });
    if (activeIndex < 0) activeIndex = 0;

    function isOpen() {
      return trigger.getAttribute('aria-expanded') === 'true';
    }

    function open() {
      list.hidden = false;
      trigger.setAttribute('aria-expanded', 'true');
      highlight(activeIndex, { scroll: true });
      document.addEventListener('click', onDocClick);
    }

    function close(returnFocus) {
      list.hidden = true;
      trigger.setAttribute('aria-expanded', 'false');
      trigger.removeAttribute('aria-activedescendant');
      document.removeEventListener('click', onDocClick);
      if (returnFocus) trigger.focus();
    }

    function highlight(index, opts) {
      opts = opts || {};
      activeIndex = (index + options.length) % options.length;
      options.forEach(function (o, i) {
        o.classList.toggle('is-active', i === activeIndex);
      });
      trigger.setAttribute('aria-activedescendant', options[activeIndex].id);
      if (opts.scroll) options[activeIndex].scrollIntoView({ block: 'nearest' });
    }

    function commit(index) {
      options.forEach(function (o, i) {
        o.setAttribute('aria-selected', i === index ? 'true' : 'false');
      });
      var chosen = options[index];
      valueEl.textContent = chosen.getAttribute('data-label') || chosen.textContent.trim();
      if (hidden) hidden.value = chosen.getAttribute('data-value') || '';
      root.dispatchEvent(new CustomEvent('select-change', {
        bubbles: true,
        detail: { value: hidden ? hidden.value : null }
      }));
    }

    function onDocClick(e) {
      if (!root.contains(e.target)) close(false);
    }

    trigger.addEventListener('click', function () {
      if (isOpen()) { close(true); } else { open(); }
    });

    trigger.addEventListener('keydown', function (e) {
      switch (e.key) {
        case 'ArrowDown':
          e.preventDefault();
          if (!isOpen()) { open(); } else { highlight(activeIndex + 1, { scroll: true }); }
          break;
        case 'ArrowUp':
          e.preventDefault();
          if (!isOpen()) { open(); } else { highlight(activeIndex - 1, { scroll: true }); }
          break;
        case 'Home':
          if (isOpen()) { e.preventDefault(); highlight(0, { scroll: true }); }
          break;
        case 'End':
          if (isOpen()) { e.preventDefault(); highlight(options.length - 1, { scroll: true }); }
          break;
        case 'Enter':
        case ' ':
          e.preventDefault();
          if (isOpen()) { commit(activeIndex); close(true); } else { open(); }
          break;
        case 'Escape':
          if (isOpen()) { e.preventDefault(); close(true); }
          break;
        case 'Tab':
          if (isOpen()) close(false);
          break;
        default:
          if (e.key.length === 1 && /[a-z0-9]/i.test(e.key)) {
            var letter = e.key.toLowerCase();
            var start = (activeIndex + 1) % options.length;
            for (var n = 0; n < options.length; n++) {
              var i = (start + n) % options.length;
              if (options[i].textContent.trim().toLowerCase().indexOf(letter) === 0) {
                if (!isOpen()) open();
                highlight(i, { scroll: true });
                break;
              }
            }
          }
      }
    });

    options.forEach(function (o, i) {
      o.addEventListener('click', function () {
        commit(i);
        close(true);
      });
      o.addEventListener('mouseenter', function () {
        highlight(i);
      });
    });

    close(false);
    valueEl.textContent = options[activeIndex].getAttribute('data-label') || options[activeIndex].textContent.trim();
  }

  document.addEventListener('DOMContentLoaded', function () {
    Array.prototype.forEach.call(document.querySelectorAll('[data-select]'), initSelect);
  });
})();
