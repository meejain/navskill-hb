/* eslint-disable */
/* global WebImporter */

export default function parse(element, { document }) {
  const cells = [];

  // Handle vehicle showroom
  if (element.classList.contains('vehicle-showroom')) {
    const vehicleItems = element.querySelectorAll('.vs-vehicle-item, .swiper-slide');
    vehicleItems.forEach((item) => {
      const img = item.querySelector('img');
      const name = item.querySelector('.vs-vehicle-name, h3, h4, strong');
      const category = item.querySelector('.vs-vehicle-category, .vs-category, p');
      const link = item.querySelector('a');

      const imageCell = document.createElement('div');
      if (img) imageCell.appendChild(img.cloneNode(true));

      const contentCell = document.createElement('div');
      if (name) {
        const strong = document.createElement('strong');
        strong.textContent = name.textContent.trim();
        const p = document.createElement('p');
        p.appendChild(strong);
        contentCell.appendChild(p);
      }
      if (category) {
        const p = document.createElement('p');
        p.textContent = category.textContent.trim();
        contentCell.appendChild(p);
      }
      if (link) {
        const a = document.createElement('a');
        a.href = link.href;
        a.textContent = link.textContent.trim() || 'Saiba mais';
        const p = document.createElement('p');
        p.appendChild(a);
        contentCell.appendChild(p);
      }

      if (imageCell.hasChildNodes() || contentCell.hasChildNodes()) {
        cells.push([imageCell, contentCell]);
      }
    });
  }

  // Handle mosaic grids
  if (element.classList.contains('mosaic')) {
    const items = element.querySelectorAll('.mosaic-item, .mosaic-dual-item, .mosaic-additional-item');
    items.forEach((item) => {
      const link = item.querySelector('a');
      const img = item.querySelector('img');

      const imageCell = document.createElement('div');
      if (img) imageCell.appendChild(img.cloneNode(true));

      const contentCell = document.createElement('div');
      if (img && img.alt) {
        const strong = document.createElement('strong');
        strong.textContent = img.alt;
        const p = document.createElement('p');
        p.appendChild(strong);
        contentCell.appendChild(p);
      }
      if (link) {
        const a = document.createElement('a');
        a.href = link.href;
        a.textContent = 'Saiba mais';
        const p = document.createElement('p');
        p.appendChild(a);
        contentCell.appendChild(p);
      }

      if (imageCell.hasChildNodes()) {
        cells.push([imageCell, contentCell]);
      }
    });
  }

  if (cells.length === 0) return;

  const block = WebImporter.Blocks.createBlock(document, {
    name: 'Cards',
    cells,
  });
  element.replaceWith(block);
}
