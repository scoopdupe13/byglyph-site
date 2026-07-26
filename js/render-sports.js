fetch('../data/sports.json')
  .then(res => {
    if (!res.ok) throw new Error('Could not load sports.json');
    return res.json();
  })
  .then(data => {
    const grid = document.getElementById('galleryGrid');
    grid.innerHTML = '';

    data.items.forEach(item => {
      const el = document.createElement('div');
      el.className = 'gallery-item';
      el.setAttribute('data-reveal-card', '');
      el.innerHTML = `
        <div class="gallery-item-frame"><img src="../${item.image}" alt="${item.title}"></div>
        <div class="gallery-item-caption">
          <h3>${item.title}</h3>
          <p>${item.description}</p>
        </div>
      `;
      grid.appendChild(el);
    });

    if (window.initRevealCards) window.initRevealCards();
  })
  .catch(err => {
    document.getElementById('galleryGrid').innerHTML =
      '<p class="text-muted">Work could not be loaded right now. Refresh the page or check back shortly.</p>';
    console.error(err);
  });
