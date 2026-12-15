// Shared behaviour for every page.

document.addEventListener('click', function (e) {
  // Mobile menu: the burger button opens and closes the navigation.
  var burger = e.target.closest('.burger');
  if (burger) {
    var menu = document.getElementById('menu');
    var open = menu.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
    return;
  }

  // Toggles inside a paper: <button data-show="abstract"> opens the .abstract box,
  // <button data-show="talks"> opens the .talks box of the same entry.
  var btn = e.target.closest('[data-show]');
  if (btn) {
    var box = btn.closest('.entry, .card').querySelector('.' + btn.dataset.show);
    var shown = box.classList.toggle('open');
    btn.setAttribute('aria-expanded', shown);
  }
});

// Footer year stays current automatically.
document.querySelectorAll('[data-year]').forEach(function (el) {
  el.textContent = new Date().getFullYear();
});
