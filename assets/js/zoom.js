// Click (or Enter/Space) on a screenshot to see it larger over a blurred page.
// Click anywhere or press Esc to close.
(() => {
  const imgs = document.querySelectorAll('main img');
  if (!imgs.length || !window.HTMLDialogElement) return;

  const dlg = document.createElement('dialog');
  dlg.className = 'zoom';
  dlg.tabIndex = -1;
  dlg.setAttribute('aria-label', 'Enlarged screenshot. Press Escape or click to close.');
  dlg.innerHTML = '<button type="button" class="zoom-close">Close</button><img alt="">';
  document.body.appendChild(dlg);
  const big = dlg.querySelector('img');
  let opener = null;

  const open = (img) => {
    opener = img;
    big.src = img.src;
    big.alt = img.alt;
    dlg.showModal();
    dlg.focus();
  };

  imgs.forEach((img) => {
    img.classList.add('zoomable');
    img.tabIndex = 0;
    img.setAttribute('role', 'button');
    img.setAttribute('aria-label', 'Enlarge: ' + img.alt);
    img.addEventListener('click', () => open(img));
    img.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(img); }
    });
  });

  dlg.addEventListener('click', () => dlg.close());
  dlg.querySelector('.zoom-close').addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); dlg.close(); } });
  dlg.addEventListener('close', () => { big.removeAttribute('src'); opener && opener.focus(); });
})();
