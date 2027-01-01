const photoDialog = document.querySelector('.photo-dialog');
const photoTitle = photoDialog.querySelector('#photo-title');
const photoImage = photoDialog.querySelector('.photo-dialog-image');
const photoCaption = photoDialog.querySelector('.photo-dialog-caption');

if (typeof photoDialog.showModal === 'function') {
  document.querySelectorAll('[data-gallery-photo]').forEach((link) => {
    link.addEventListener('click', (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

      event.preventDefault();
      const card = link.closest('figure');
      photoTitle.textContent = card.querySelector('h2').textContent;
      photoImage.alt = link.querySelector('img').alt;
      photoImage.src = link.href;
      photoCaption.textContent = card.querySelector('figcaption p').textContent;
      photoDialog.showModal();
    });
  });
}
