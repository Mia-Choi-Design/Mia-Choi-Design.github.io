(() => {
  const progress = document.getElementById('scroll-progress');
  const updateScroll = () => {
    if (!progress) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = `${max > 0 ? window.scrollY / max * 100 : 0}%`;
  };
  window.addEventListener('scroll', updateScroll, {passive:true});
  window.addEventListener('resize', updateScroll, {passive:true});
  updateScroll();

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const items = document.querySelectorAll('.reveal');
  if (reduced || !('IntersectionObserver' in window)) {
    items.forEach(item => item.classList.add('in-view'));
  } else {
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if(entry.isIntersecting){entry.target.classList.add('in-view');io.unobserve(entry.target)}
      });
    }, {rootMargin:'0px 0px -30px 0px', threshold:.08});
    items.forEach(item => io.observe(item));
  }

  const dialog=document.getElementById('image-dialog');
  const large=document.getElementById('lightbox-image');
  const caption=document.getElementById('lightbox-caption');
  const close=document.getElementById('lightbox-close');
  let trigger=null;
  document.querySelectorAll('[data-image]').forEach(button => {
    button.addEventListener('click', () => {
      if(!dialog?.showModal) return;
      trigger=button;
      large.src=button.dataset.image;
      large.alt=button.dataset.alt || '';
      caption.textContent=button.dataset.alt || '';
      dialog.showModal();
    });
  });
  if(close){close.addEventListener('click',()=>dialog.close())}
  if(dialog){
    dialog.addEventListener('click',e=>{if(e.target===dialog) dialog.close()});
    dialog.addEventListener('close',()=>{large.removeAttribute('src');if(trigger)trigger.focus()});
  }
  const year=document.getElementById('year');
  if(year)year.textContent=new Date().getFullYear();
})();
