/* eslint-disable */
/* global WebImporter */

const TransformHook = {
  beforeTransform: 'beforeTransform',
  afterTransform: 'afterTransform',
};

export default function transform(hookName, element, payload) {
  if (hookName === TransformHook.beforeTransform) {
    // Remove cookie consent banner
    const cookieBanner = element.querySelector('#onetrust-consent-sdk');
    if (cookieBanner) cookieBanner.remove();

    // Remove cookie icon button
    const cookieIcon = element.querySelector('.cookies-icon');
    if (cookieIcon) cookieIcon.remove();

    // Remove side buttons (WhatsApp, close)
    const sideButtons = element.querySelector('.side-buttons');
    if (sideButtons) sideButtons.remove();

    // Remove header navigation (handled separately)
    const header = element.querySelector('.hyundai-header');
    if (header) header.remove();

    // Remove footer (handled separately)
    const footer = element.querySelector('.hyundai-footer');
    if (footer) footer.remove();

    // Remove MUI skeleton loaders (dynamic content placeholders)
    element.querySelectorAll('.MuiSkeleton-root').forEach((skeleton) => {
      skeleton.remove();
    });

    // Remove empty divs that are just spacers
    element.querySelectorAll('div:empty').forEach((emptyDiv) => {
      if (!emptyDiv.id && !emptyDiv.className) {
        emptyDiv.remove();
      }
    });
  }

  if (hookName === TransformHook.afterTransform) {
    // Remove any remaining tracking pixels or analytics elements
    element.querySelectorAll('img[src*="demdex.net"], img[src*="omtrdc.net"], img[src*="pagead"]').forEach((tracker) => {
      tracker.remove();
    });

    // Remove empty paragraphs
    element.querySelectorAll('p:empty').forEach((p) => {
      p.remove();
    });
  }
}
