// Full-screen viewer for any .story gallery: click a photo, arrows/swipe to move, Esc to close.
(function () {
  var links = Array.prototype.slice.call(document.querySelectorAll('.story a.shot'));
  if (!links.length) return;

  var box = document.createElement('div');
  box.className = 'lb';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  box.setAttribute('aria-label', 'Photo viewer');
  box.innerHTML =
    '<img alt="">' +
    '<button class="lb-close" type="button">Close ✕</button>' +
    '<button class="lb-prev" type="button" aria-label="Previous">←</button>' +
    '<button class="lb-next" type="button" aria-label="Next">→</button>' +
    '<div class="lb-count"></div>';
  document.body.appendChild(box);

  var img = box.querySelector('img');
  var count = box.querySelector('.lb-count');
  var i = 0, opener = null;

  function show(n) {
    i = (n + links.length) % links.length;
    img.src = links[i].href;
    img.alt = links[i].querySelector('img').alt;
    count.textContent = String(i + 1).padStart(2, '0') + ' / ' + String(links.length).padStart(2, '0');
    // warm the next frame
    new Image().src = links[(i + 1) % links.length].href;
  }
  function open(n) {
    opener = document.activeElement;
    show(n);
    box.classList.add('open');
    document.body.classList.add('lb-on');
    box.querySelector('.lb-close').focus();
  }
  function close() {
    box.classList.remove('open');
    document.body.classList.remove('lb-on');
    img.removeAttribute('src');
    if (opener) opener.focus();
  }

  links.forEach(function (a, n) {
    a.addEventListener('click', function (e) { e.preventDefault(); open(n); });
  });
  box.querySelector('.lb-close').addEventListener('click', close);
  box.querySelector('.lb-prev').addEventListener('click', function () { show(i - 1); });
  box.querySelector('.lb-next').addEventListener('click', function () { show(i + 1); });
  box.addEventListener('click', function (e) { if (e.target === box) close(); });
  document.addEventListener('keydown', function (e) {
    if (!box.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft') show(i - 1);
    else if (e.key === 'ArrowRight') show(i + 1);
  });

  var x0 = null;
  box.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  box.addEventListener('touchend', function (e) {
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 40) show(dx < 0 ? i + 1 : i - 1);
    x0 = null;
  });
})();
