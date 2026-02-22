/* eslint-disable */
/* global WebImporter */

export default function parse(element, { document }) {
  const cells = [];

  // Find carousel slides - each swiper-slide contains an image/video and optional link
  const slides = element.querySelectorAll('.swiper-slide.swiper-lazy');
  if (!slides.length) return;

  slides.forEach((slide) => {
    const link = slide.querySelector('a');
    const img = slide.querySelector('img');
    const video = slide.querySelector('video source');
    const heading = slide.querySelector('.mkv-texts-title, h2, h3');
    const text = slide.querySelector('.mkv-texts-text, .mkv-texts p');
    const cta = slide.querySelector('.mkv-texts a, .mkv-cta a');

    // Image cell - prefer img, fall back to video poster
    const imageCell = document.createElement('div');
    if (img) {
      const clonedImg = img.cloneNode(true);
      imageCell.appendChild(clonedImg);
    } else if (video) {
      const placeholder = document.createElement('p');
      placeholder.textContent = video.getAttribute('src') || '';
      imageCell.appendChild(placeholder);
    }

    // Content cell - heading, text, CTA
    const contentCell = document.createElement('div');
    if (heading) {
      const h = document.createElement('h2');
      h.textContent = heading.textContent.trim();
      contentCell.appendChild(h);
    }
    if (text) {
      const p = document.createElement('p');
      p.textContent = text.textContent.trim();
      contentCell.appendChild(p);
    }
    if (cta || link) {
      const ctaLink = cta || link;
      const a = document.createElement('a');
      a.href = ctaLink.href;
      a.textContent = ctaLink.textContent.trim() || 'Saiba mais';
      const p = document.createElement('p');
      p.appendChild(a);
      contentCell.appendChild(p);
    }

    cells.push([imageCell, contentCell]);
  });

  if (cells.length === 0) return;

  const block = WebImporter.Blocks.createBlock(document, {
    name: 'Carousel',
    cells,
  });
  element.replaceWith(block);
}
