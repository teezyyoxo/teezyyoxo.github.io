const header = document.querySelector('header');
const menu = document.querySelector('#menu');
const nav = document.querySelector('nav');
const sections = [...nav.querySelectorAll('a')].map(link => ({
  link, section: document.querySelector(link.hash),
}));

header.classList.add('enhanced');
menu.hidden = false;
function closeMenu() {
  menu.setAttribute('aria-expanded', 'false');
}
menu.addEventListener('click', () => {
  const opening = menu.getAttribute('aria-expanded') === 'false';
  menu.setAttribute('aria-expanded', String(opening));
  if (opening) sections[0].link.focus({ preventScroll: true });
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menu.focus();
  }
});
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) closeMenu();
});
// Touch WebKit can blur the focused link before dispatching its click.
document.addEventListener('focusin', event => {
  if (!header.contains(event.target)) closeMenu();
});
matchMedia('(max-width: 760px)').addEventListener('change', closeMenu);

function updateNavigation() {
  header.classList.toggle('clear', scrollY < 12);
  const atEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
  const offset = header.offsetHeight;
  // On tall screens several anchors can share the same final scroll position.
  const destination = atEnd && sections.find(({link, section}) =>
    link.hash === location.hash && section.getBoundingClientRect().top >= offset - 3
  );
  const active = destination || (atEnd && scrollY > 0 ? sections.at(-1) :
    sections.findLast(({section}) => section.getBoundingClientRect().top <= offset + 64));
  for (const entry of sections) {
    if (entry === active) entry.link.setAttribute('aria-current', 'location');
    else entry.link.removeAttribute('aria-current');
  }
}
updateNavigation();
window.addEventListener('scroll', updateNavigation, {passive: true});
window.addEventListener('resize', updateNavigation);
window.addEventListener('hashchange', updateNavigation);

// A small local demo, with no background work off screen.
const playback = document.querySelector('#playback');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
let paused = motion.matches;
let visible = false;
let timer;
let step = 0;
function sample() {
  step++;
  const altitude = 35000 + Math.round(3 * Math.sin(step / 4)) * 10;
  document.querySelector('#alt').textContent = altitude.toLocaleString('en-US') + ' FT';
  document.querySelector('#speed').textContent = (482 + Math.round(4 * Math.sin(step / 3))) + ' KT';
  document.querySelector('#heading').textContent = '0' + (78 + Math.round(3 * Math.sin(step / 6))) + '°';
}
function updatePlayback() {
  clearInterval(timer);
  if (!paused && visible && !document.hidden) timer = setInterval(sample, 2400);
  const action = (paused ? 'Play' : 'Pause') + ' simulated flight data';
  playback.title = action;
  playback.setAttribute('aria-label', action);
  playback.classList.toggle('paused', paused);
}
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  updatePlayback();
}).observe(playback.parentElement);
playback.addEventListener('click', () => {
  paused = !paused;
  updatePlayback();
});
motion.addEventListener('change', () => {
  paused = motion.matches;
  updatePlayback();
});
document.addEventListener('visibilitychange', updatePlayback);
updatePlayback();
playback.hidden = false;

const feed = document.querySelector('#feed');
const labels = {
  PushEvent: 'Pushed to', CreateEvent: 'Created in', DeleteEvent: 'Deleted in',
  PullRequestEvent: 'Pull request', IssuesEvent: 'Issue', IssueCommentEvent: 'Comment',
  ReleaseEvent: 'Release', ForkEvent: 'Forked', WatchEvent: 'Starred',
};
const dates = new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', year: 'numeric' });
function notice(message) {
  const li = document.createElement('li');
  li.className = 'notice';
  li.textContent = message;
  feed.replaceChildren(li);
}
async function loadActivity() {
  notice('Checking public activity…');
  try {
    const response = await fetch('https://api.github.com/users/teezyyoxo/events/public', {
      signal: AbortSignal.timeout(6000), credentials: 'omit',
    });
    if (!response.ok) throw new Error();
    const events = await response.json();
    if (!Array.isArray(events)) throw new Error();
    const rows = [];
    for (const event of events) {
      const name = event?.repo?.name;
      const date = new Date(event?.created_at);
      if (!/^[\w.-]+\/[\w.-]+$/.test(name) || isNaN(date.getTime())) continue;
      const li = document.createElement('li');
      const link = document.createElement('a');
      link.className = 'event';
      link.href = 'https://github.com/' + name;
      const time = document.createElement('time');
      time.dateTime = date.toISOString();
      time.textContent = dates.format(date);
      const repo = document.createElement('strong');
      repo.title = name;
      repo.textContent = name.replace(/^teezyyoxo\//i, '');
      const action = document.createElement('span');
      action.textContent = labels[event.type] || 'Activity';
      link.append(action, time, repo);
      li.append(link);
      rows.push(li);
      if (rows.length === 4) break;
    }
    if (rows.length) feed.replaceChildren(...rows);
    else notice('No recent public events.');
  } catch {
    notice('Recent activity is unavailable. You can still browse my projects on GitHub.');
  }
  updateNavigation();
}
// Reserve space before a visitor follows an anchor below the lazy feed.
feed.classList.add('enabled');
const observer = new IntersectionObserver(([entry]) => {
  if (entry.isIntersecting) {
    observer.disconnect();
    loadActivity();
  }
}, { rootMargin: '300px' });
observer.observe(feed.parentElement);

// Each screenshot is also a normal image link for browsers without dialog support.
const gallery = document.querySelector('#gallery');
if (gallery && typeof gallery.showModal === 'function') {
  const cards = document.querySelector('.cards');
  const picture = gallery.querySelector('img');
  let shots;
  let current;

  function showShot(index) {
    current = (index + shots.length) % shots.length;
    const shot = shots[current];
    picture.alt = shot.dataset.alt;
    picture.src = shot.href;
    for (const link of gallery.querySelectorAll('a')) link.href = shot.href;
    gallery.querySelector('figcaption').textContent = shot.dataset.caption;
    gallery.querySelector('.counter').textContent = (current + 1) + ' / ' + shots.length;
  }

  cards.classList.add('has-gallery');
  for (const cover of cards.querySelectorAll('.cover')) {
    const card = cover.closest('article');
    const name = card.querySelector('h3').textContent.trim();
    cover.setAttribute('aria-haspopup', 'dialog');
    cover.setAttribute('aria-label', cover.querySelector('span').textContent.trim() + ' of ' + name);
    cover.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
      event.preventDefault();
      shots = card.querySelectorAll('[data-caption]');
      gallery.querySelector('h3').textContent = name;
      showShot(0);
      gallery.showModal();
    });
  }
  gallery.querySelector('[data-close]').addEventListener('click', () => gallery.close());
  gallery.querySelector('[data-prev]').addEventListener('click', () => showShot(current - 1));
  gallery.querySelector('[data-next]').addEventListener('click', () => showShot(current + 1));
  gallery.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') showShot(current - 1);
    if (event.key === 'ArrowRight') showShot(current + 1);
  });
  gallery.addEventListener('click', event => {
    if (event.target === gallery) gallery.close();
  });

  let start;
  const figure = gallery.querySelector('figure');
  figure.addEventListener('touchstart', event => {
    start = event.touches.length === 1 ? event.touches[0] : null;
  }, { passive: true });
  figure.addEventListener('touchend', event => {
    if (!start || event.touches.length) return;
    const end = event.changedTouches[0];
    const dx = end.clientX - start.clientX;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(end.clientY - start.clientY) * 1.5) {
      showShot(current + (dx < 0 ? 1 : -1));
    }
    start = null;
  }, { passive: true });
}
