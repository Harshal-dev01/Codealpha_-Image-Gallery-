const filterButtons = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxTitle = document.getElementById('lightboxTitle');
const lightboxDescription = document.getElementById('lightboxDescription');
const closeLightbox = document.getElementById('closeLightbox');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const galleryStatus = document.getElementById('galleryStatus');

let activeIndex = 0;
let visibleItems = Array.from(galleryItems);

function updateGalleryStatus(filter, count) {
  const label = filter === 'all' ? 'All' : filter.charAt(0).toUpperCase() + filter.slice(1);
  galleryStatus.textContent = `Showing ${count} image${count === 1 ? '' : 's'} in "${label}"`;
}

function updateLightbox(index) {
  const item = visibleItems[index];
  if (!item) return;
  const img = item.querySelector('img');
  const title = item.dataset.title;
  const description = item.dataset.description;

  lightboxImage.src = img.src;
  lightboxImage.alt = img.alt;
  lightboxTitle.textContent = title;
  lightboxDescription.textContent = description;
  activeIndex = index;
}

function openLightbox(clickedItem) {
  visibleItems = Array.from(galleryItems).filter(item => item.style.display !== 'none');
  if (!visibleItems.length) return;
  const index = visibleItems.findIndex(item => item === clickedItem);
  if (index === -1) return;
  updateLightbox(index);
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
}

function closeLightboxView() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
}

function showNext() {
  activeIndex = (activeIndex + 1) % visibleItems.length;
  updateLightbox(activeIndex);
}

function showPrev() {
  activeIndex = (activeIndex - 1 + visibleItems.length) % visibleItems.length;
  updateLightbox(activeIndex);
}

galleryItems.forEach(item => {
  item.addEventListener('click', () => openLightbox(item));
  item.addEventListener('keydown', event => {
    if (event.key === 'Enter') openLightbox(item);
  });
  item.tabIndex = 0;
});

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    document.querySelector('.filter-btn.active').classList.remove('active');
    button.classList.add('active');
    const filter = button.dataset.filter;

    visibleItems = Array.from(galleryItems).filter(item => {
      const match = filter === 'all' || item.dataset.category === filter;
      item.style.display = match ? 'block' : 'none';
      return match;
    });

    updateGalleryStatus(filter, visibleItems.length);
  });
});

updateGalleryStatus('all', visibleItems.length);

closeLightbox.addEventListener('click', closeLightboxView);
nextBtn.addEventListener('click', showNext);
prevBtn.addEventListener('click', showPrev);

lightbox.addEventListener('click', event => {
  if (event.target === lightbox) closeLightboxView();
});

document.addEventListener('keydown', event => {
  if (!lightbox.classList.contains('open')) return;
  if (event.key === 'Escape') closeLightboxView();
  if (event.key === 'ArrowRight') showNext();
  if (event.key === 'ArrowLeft') showPrev();
});
