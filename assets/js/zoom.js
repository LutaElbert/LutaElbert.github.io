// Click (or Enter/Space) on a screenshot to see it full size in a dialog.
(() => {
  const imgs = document.querySelectorAll('main img');
  if (!imgs.length || !window.HTMLDialogElement) return;

  const dlg = document.createElement('dialog');
  dlg.className = 'zoom';
  dlg.setAttribute('aria-label', 'Enlarged screenshot');
  dlg.innerHTML = '<button type="button" class="zoom-close"><span aria-hidden="true">←</span> Back</button><img alt=""><p class="zoom-cap"></p>';
  document.body.appendChild(dlg);
  const big = dlg.querySelector('img');
  const cap = dlg.querySelector('.zoom-cap');
  let opener = null;

  const open = (img) => {
    opener = img;
    big.src = img.src;            // the full-resolution JPEG
    big.alt = img.alt;
    cap.textContent = img.alt;
    dlg.showModal();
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

  dlg.querySelector('.zoom-close').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('close', () => { big.removeAttribute('src'); opener && opener.focus(); });
})();
