/* eslint-disable */
/* global WebImporter */

export default function parse(element, { document }) {
  // Extract background image or video
  const img = element.querySelector('.fvp-background img') ||
              element.querySelector('.fvp-car img') ||
              element.querySelector('img');
  const video = element.querySelector('video source');

  // Extract text content
  const heading = element.querySelector('.fvp-texts-title, h2, h3');
  const text = element.querySelector('.fvp-texts-text, p');
  const ctaLink = element.querySelector('.fvp-cta a, a.hyundai-button');

  // Image row
  const imageCell = document.createElement('div');
  if (img) {
    const clonedImg = img.cloneNode(true);
    imageCell.appendChild(clonedImg);
  }

  // Content row
  const contentCell = document.createElement('div');
  if (heading) {
    const h = document.createElement('h2');
    h.textContent = heading.textContent.trim();
    contentCell.appendChild(h);
  }
  if (text && text.textContent.trim()) {
    const p = document.createElement('p');
    p.textContent = text.textContent.trim();
    contentCell.appendChild(p);
  }
  if (ctaLink) {
    const a = document.createElement('a');
    a.href = ctaLink.href;
    a.textContent = ctaLink.textContent.trim();
    const p = document.createElement('p');
    p.appendChild(a);
    contentCell.appendChild(p);
  }

  const cells = [
    [imageCell],
    [contentCell],
  ];

  const block = WebImporter.Blocks.createBlock(document, {
    name: 'Hero',
    cells,
  });
  element.replaceWith(block);
}
