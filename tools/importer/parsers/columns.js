/* eslint-disable */
/* global WebImporter */

export default function parse(element, { document }) {
  const cells = [];

  // Handle call-page (offers CTA - image + text)
  if (element.classList.contains('call-page')) {
    const img = element.querySelector('.cp-image img');
    const title = element.querySelector('.cp-title');
    const text = element.querySelector('.cp-text');
    const cta = element.querySelector('.cp-link a, a.hyundai-button');

    const imageCell = document.createElement('div');
    if (img) imageCell.appendChild(img.cloneNode(true));

    const contentCell = document.createElement('div');
    if (title) {
      const h = document.createElement('h3');
      h.textContent = title.textContent.trim();
      contentCell.appendChild(h);
    }
    if (text) {
      const p = document.createElement('p');
      p.textContent = text.textContent.trim();
      contentCell.appendChild(p);
    }
    if (cta) {
      const a = document.createElement('a');
      a.href = cta.href;
      a.textContent = cta.textContent.trim();
      const p = document.createElement('p');
      p.appendChild(a);
      contentCell.appendChild(p);
    }

    cells.push([imageCell, contentCell]);
  }

  // Handle link-hub (services section - links + image)
  if (element.classList.contains('link-hub')) {
    const heading = element.querySelector('.lh-title');
    const subtitle = element.querySelector('.lh-subtitle');
    const links = element.querySelectorAll('.lb-link');
    const img = element.querySelector('.lh-image img');

    const linksCell = document.createElement('div');
    if (heading) {
      const h = document.createElement('h2');
      h.textContent = heading.textContent.trim();
      linksCell.appendChild(h);
    }
    if (subtitle) {
      const h3 = document.createElement('h3');
      h3.textContent = subtitle.textContent.trim();
      linksCell.appendChild(h3);
    }
    if (links.length) {
      const ul = document.createElement('ul');
      links.forEach((link) => {
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.href = link.href;
        const linkText = link.querySelector('.lh-link-text');
        a.textContent = linkText ? linkText.textContent.trim() : link.textContent.trim();
        li.appendChild(a);
        ul.appendChild(li);
      });
      linksCell.appendChild(ul);
    }

    const imageCell = document.createElement('div');
    if (img) imageCell.appendChild(img.cloneNode(true));

    cells.push([linksCell, imageCell]);
  }

  if (cells.length === 0) return;

  const block = WebImporter.Blocks.createBlock(document, {
    name: 'Columns',
    cells,
  });
  element.replaceWith(block);
}
