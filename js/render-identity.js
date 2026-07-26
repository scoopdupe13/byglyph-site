fetch('../data/identity.json')
  .then(res => {
    if (!res.ok) throw new Error('Could not load identity.json');
    return res.json();
  })
  .then(data => {
    const container = document.getElementById('brandGroups');
    container.innerHTML = '';

    data.groups.forEach(group => {
      const groupEl = document.createElement('div');
      groupEl.className = 'brand-group';

      const imagesHTML = group.images.map(img => `
        <div class="gallery-item" data-reveal-card>
          <div class="gallery-item-frame${img.contain ? ' contain' : ''}"><img src="../${img.image}" alt="${img.title}"></div>
          <div class="gallery-item-caption"><h3>${img.title}</h3><p>${img.description}</p></div>
        </div>
      `).join('');

      groupEl.innerHTML = `
        <div class="brand-group-head">
          <div class="text-eyebrow">${group.label}</div>
          <h2 class="text-display">${group.name}</h2>
          <p>${group.description}</p>
        </div>
        <div class="gallery-grid">${imagesHTML}</div>
      `;

      container.appendChild(groupEl);
    });

    if (window.initRevealCards) window.initRevealCards();
  })
  .catch(err => {
    document.getElementById('brandGroups').innerHTML =
      '<p class="text-muted">Work could not be loaded right now. Refresh the page or check back shortly.</p>';
    console.error(err);
  });
