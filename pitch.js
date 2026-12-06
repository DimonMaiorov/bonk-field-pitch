const trailer = document.querySelector('#trailer');
const video = trailer.querySelector('video');
const poster = trailer.querySelector('[data-play-trailer]');

for (const link of document.querySelectorAll('[data-play-trailer]')) {
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    event.preventDefault();
    poster.hidden = true;
    video.hidden = false;
    trailer.scrollIntoView({block: 'start'});
    video.focus({preventScroll: true});
    video.play().catch(() => {
      // The visible player keeps its controls when autoplay is restricted.
    });
  });
}

const languageLink = document.querySelector('[data-language]');
languageLink.addEventListener('click', () => {
  const sections = Array.from(document.querySelectorAll('main section[id]'));
  const atEnd = document.documentElement.scrollHeight - window.scrollY - window.innerHeight < 12;
  const readingLine = window.innerHeight * .48;
  const current = sections.find(section => {
    const bounds = section.getBoundingClientRect();
    return bounds.top <= readingLine && bounds.bottom > readingLine;
  });
  languageLink.hash = (atEnd ? sections.at(-1) : current)?.id ?? '';
});
