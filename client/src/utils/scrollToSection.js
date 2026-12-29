/**
 * Smoothly scrolls to a target section ID on the page and updates the URL hash cleanly.
 */
export function scrollToSection(sectionId) {
  const cleanId = sectionId.replace(/^#/, '');
  const element = document.getElementById(cleanId);

  if (!element) {
    return false;
  }

  element.scrollIntoView({ behavior: 'smooth', block: 'start' });

  if (window.history?.replaceState) {
    window.history.replaceState(null, '', `#${cleanId}`);
  }

  return true;
}
