// Shared behaviour for every page.

// Mobile menu: the burger button opens and closes the navigation.
document.addEventListener('click', function (e) {
  var burger = e.target.closest('.burger');
  if (burger) {
    var menu = document.getElementById('menu');
    var open = menu.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
    return;
  }

  // Abstract toggles: any <button data-abstract> opens the .abstract box in its entry.
  var btn = e.target.closest('[data-abstract]');
  if (btn) {
    var box = btn.closest('.entry, .card').querySelector('.abstract');
    var shown = box.classList.toggle('open');
    btn.setAttribute('aria-expanded', shown);
  }
});

// Footer year stays current automatically.
document.querySelectorAll('[data-year]').forEach(function (el) {
  el.textContent = new Date().getFullYear();
});
