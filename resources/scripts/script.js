const gallery = document.querySelector('.gallery');
  document.getElementById('nextBtn').addEventListener('click', () => {
    gallery.scrollLeft += 300; // Scrolls right by 300px
  });
  document.getElementById('prevBtn').addEventListener('click', () => {
    gallery.scrollLeft -= 300; // Scrolls left by 300px
  });