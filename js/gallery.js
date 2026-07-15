/* ==========================================================================
   GALLERY.JS — masonry filtering + custom lightbox for gallery.html
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {

  const filterButtons = document.querySelectorAll('.filter-btn');
  const items = document.querySelectorAll('.masonry-item');
  if (!items.length) return;

  /* ---------- FILTERING ---------- */
  filterButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      filterButtons.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');

      const category = btn.getAttribute('data-filter');

      items.forEach(function (item) {
        const match = category === 'all' || item.getAttribute('data-category') === category;
        item.style.display = match ? '' : 'none';
      });
    });
  });

  /* ---------- LIGHTBOX ---------- */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = lightbox ? lightbox.querySelector('img') : null;
  const lightboxCaption = lightbox ? lightbox.querySelector('.lightbox-caption') : null;
  const closeBtn = lightbox ? lightbox.querySelector('.lightbox-close') : null;
  const prevBtn = lightbox ? lightbox.querySelector('.lightbox-prev') : null;
  const nextBtn = lightbox ? lightbox.querySelector('.lightbox-next') : null;

  let visibleItems = [];
  let activeIndex = 0;

  function getVisibleItems() {
    return Array.prototype.filter.call(items, function (item) {
      return item.style.display !== 'none';
    });
  }

  function openLightbox(index) {
    visibleItems = getVisibleItems();
    activeIndex = index;
    updateLightbox();
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function updateLightbox() {
    const item = visibleItems[activeIndex];
    if (!item || !lightboxImg) return;
    const img = item.querySelector('img');
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    if (lightboxCaption) lightboxCaption.textContent = img.alt;
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }

  function showPrev() {
    activeIndex = (activeIndex - 1 + visibleItems.length) % visibleItems.length;
    updateLightbox();
  }
  function showNext() {
    activeIndex = (activeIndex + 1) % visibleItems.length;
    updateLightbox();
  }

  items.forEach(function (item, i) {
    item.addEventListener('click', function () {
      const currentVisible = getVisibleItems();
      const idx = currentVisible.indexOf(item);
      openLightbox(idx >= 0 ? idx : 0);
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
  if (prevBtn) prevBtn.addEventListener('click', showPrev);
  if (nextBtn) nextBtn.addEventListener('click', showNext);

  if (lightbox) {
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });
  }

  window.addEventListener('keydown', function (e) {
    if (!lightbox || !lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showPrev();
    if (e.key === 'ArrowRight') showNext();
  });

});
