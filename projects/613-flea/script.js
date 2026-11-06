(() => {
  const box = document.getElementById('lightbox');
  if (!box) return;
  const image = box.querySelector('img');
  const close = box.querySelector('.lightbox-close');
  let opener = null;
  function hide(){ box.classList.remove('open'); box.setAttribute('aria-hidden','true'); document.body.style.overflow=''; image.removeAttribute('src'); if(opener)opener.focus(); }
  document.querySelectorAll('[data-zoom]').forEach(button => button.addEventListener('click',() => {
    opener=button; image.src=button.dataset.zoom; image.alt=button.dataset.alt||'';
    box.classList.add('open'); box.setAttribute('aria-hidden','false'); document.body.style.overflow='hidden'; close.focus();
  }));
  close.addEventListener('click',hide);
  box.addEventListener('click', event => {if(event.target === box || event.target === image) hide();});
  document.addEventListener('keydown', event => {if(event.key === 'Escape' && box.classList.contains('open')) hide();});
})();
