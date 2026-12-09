// ---------- Selectors ----------
const navbar = document.getElementById('navbar');
const navLinks = document.getElementById('nav-links');
const menuBtn = document.getElementById('menu-btn');
const themeBtn = document.getElementById('theme-btn');
const greetingEl = document.getElementById('greeting');
const typedEl = document.getElementById('typed');
const projectsGrid = document.getElementById('projects-grid');
const filterBtns = document.querySelectorAll('.filter-btn');
const repoList = document.getElementById('repo-list');
const contactForm = document.getElementById('contact-form');
const formMessage = document.getElementById('form-message');
const toTopBtn = document.getElementById('to-top');
const yearEl = document.getElementById('year');

const githubUser = 'amranmesfin';

// ---------- Project data ----------
// Each project is an object, so adding a new one only takes one line
const projects = [
  {
    title: 'Build a Piano',
    emoji: '🎹',
    description: 'A playable piano where each key plays its own note on click.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Audio'],
    category: 'media',
    repo: 'Build-A-Piano',
    color: '#8e4585',
  },
  {
    title: 'Sound Board',
    emoji: '🎛️',
    description: 'Six sound buttons made with a loop. Press keys 1 to 6 to play them too.',
    tags: ['Audio', 'Arrays', 'Keyboard Events'],
    category: 'media',
    repo: 'sound-board',
    color: '#b0254f',
  },
  {
    title: 'Music Player',
    emoji: '🎧',
    description: 'A burgundy music player with play, pause, skip, and a progress bar.',
    tags: ['Audio API', 'DOM', 'Events'],
    category: 'media',
    repo: 'music-player',
    color: '#7a1f3d',
  },
  {
    title: 'Dad Jokes',
    emoji: '😆',
    description: 'A "don\'t laugh" challenge that fetches a new dad joke from an API.',
    tags: ['Fetch', 'Async/Await', 'API'],
    category: 'api',
    repo: 'dad-jokes',
    color: '#ec6f9a',
  },
  {
    title: 'Speak Number Game',
    emoji: '🎰',
    description: 'Guess a number between 1 and 100 by saying it out loud.',
    tags: ['Speech Recognition', 'Logic'],
    category: 'game api',
    repo: 'speak-number-game',
    color: '#b0254f',
  },
  {
    title: 'Chrome Extension',
    emoji: '🛜',
    description: 'An extension that finds a word on any website and gives it a pink color animation.',
    tags: ['Recursion', 'DOM', 'Manifest V3'],
    category: 'tool',
    repo: 'chrome-extension',
    color: '#8e4585',
  },
  {
    title: 'Canvas Galaxy',
    emoji: '🌌',
    description: 'A spiral galaxy drawn with ctx.arc(). Click to make a new one.',
    tags: ['Canvas API', 'Animation'],
    category: 'api',
    repo: 'canvas-galaxy',
    color: '#4d1630',
  },
  {
    title: 'Sweet Catch',
    emoji: '🍓',
    description: 'My take on the insect catch game with hearts, bows, cherries, and strawberries.',
    tags: ['DOM', 'Timers', 'Animation'],
    category: 'game',
    repo: 'sweet-catch-game',
    color: '#ec6f9a',
  },
  {
    title: 'Video Player',
    emoji: '📺',
    description: 'A custom video player with play, pause, stop, scrubbing, and a timestamp.',
    tags: ['Video API', 'Range Input', 'Events'],
    category: 'media',
    repo: 'video-player',
    color: '#7a1f3d',
  },
  {
    title: 'Lyric Lounge',
    emoji: '🎤',
    description: 'Search any artist and read song lyrics, with album covers and pagination.',
    tags: ['Fetch', 'Async/Await', 'API'],
    category: 'api media',
    repo: 'lyric-lounge',
    color: '#5c1a33',
  },
];

// ---------- Greeting based on the time of day ----------
function setGreeting() {
  const hour = new Date().getHours();
  let greeting;

  if (hour < 12) {
    greeting = 'Good morning!';
  } else if (hour < 18) {
    greeting = 'Good afternoon!';
  } else {
    greeting = 'Good evening!';
  }

  greetingEl.textContent = greeting;
}

// ---------- Typing effect ----------
const roles = ['CS student', 'web designer', 'future security analyst', 'AI enthusiast'];
let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeRole() {
  const currentRole = roles[roleIndex];

  if (deleting) {
    charIndex--;
  } else {
    charIndex++;
  }

  typedEl.textContent = currentRole.slice(0, charIndex);

  let delay = deleting ? 50 : 100;

  if (!deleting && charIndex === currentRole.length) {
    // Pause on the full word, then start deleting
    deleting = true;
    delay = 1500;
  } else if (deleting && charIndex === 0) {
    // Move on to the next role, looping back to the start
    deleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    delay = 300;
  }

  setTimeout(typeRole, delay);
}

// ---------- Show project cards ----------
function showProjects(filter) {
  projectsGrid.innerHTML = '';

  const filtered = projects.filter(
    (project) => filter === 'all' || project.category.includes(filter)
  );

  filtered.forEach((project) => {
    const card = document.createElement('article');
    card.className = 'project-card';

    const banner = document.createElement('div');
    banner.className = 'project-banner';
    banner.style.backgroundColor = project.color;
    banner.textContent = project.emoji;

    const body = document.createElement('div');
    body.className = 'project-body';

    const title = document.createElement('h3');
    title.textContent = project.title;

    const description = document.createElement('p');
    description.textContent = project.description;

    const tags = document.createElement('div');
    tags.className = 'tags';
    project.tags.forEach((tag) => {
      const span = document.createElement('span');
      span.textContent = tag;
      tags.appendChild(span);
    });

    const links = document.createElement('div');
    links.className = 'project-links';

    const liveLink = document.createElement('a');
    liveLink.href = `https://${githubUser}.github.io/${project.repo}/`;
    liveLink.target = '_blank';
    liveLink.textContent = 'Live site →';

    const codeLink = document.createElement('a');
    codeLink.href = `https://github.com/${githubUser}/${project.repo}`;
    codeLink.target = '_blank';
    codeLink.textContent = 'Code';

    links.append(liveLink, codeLink);
    body.append(title, description, tags, links);
    card.append(banner, body);
    projectsGrid.appendChild(card);
  });
}

// ---------- Live repos from the GitHub API ----------
async function getRepos() {
  try {
    const res = await fetch(
      `https://api.github.com/users/${githubUser}/repos?sort=updated&per_page=6`
    );

    if (!res.ok) {
      throw new Error('GitHub did not respond');
    }

    const repos = await res.json();
    repoList.innerHTML = '';

    repos.forEach((repo) => {
      const link = document.createElement('a');
      link.className = 'repo';
      link.href = repo.html_url;
      link.target = '_blank';

      const name = document.createElement('strong');
      name.textContent = repo.name;

      const updated = new Date(repo.updated_at).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      });

      const info = document.createElement('small');
      info.textContent = `${repo.language || 'Code'} · updated ${updated}`;

      link.append(name, info);
      repoList.appendChild(link);
    });
  } catch (err) {
    repoList.innerHTML = '';
    const message = document.createElement('p');
    message.className = 'loading';
    message.textContent = 'Could not load repositories right now. Check back soon!';
    repoList.appendChild(message);
  }
}

// ---------- Count-up numbers in the About section ----------
function countUp(el) {
  const target = Number(el.dataset.target);
  const step = Math.ceil(target / 40);
  let current = 0;

  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = current;
  }, 30);
}

// ---------- Reveal sections as you scroll ----------
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        entry.target.querySelectorAll('.stat-number').forEach(countUp);
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll('.reveal').forEach((section) => observer.observe(section));

// ---------- Light / dark theme ----------
function applyTheme(theme) {
  if (theme === 'light') {
    document.body.classList.add('light');
    themeBtn.textContent = '☀';
  } else {
    document.body.classList.remove('light');
    themeBtn.textContent = '☾';
  }
}

themeBtn.addEventListener('click', () => {
  const newTheme = document.body.classList.contains('light') ? 'dark' : 'light';
  applyTheme(newTheme);

  // Remember the choice for next time
  try {
    localStorage.setItem('theme', newTheme);
  } catch (err) {
    // Storage can be blocked in private browsing, so just skip saving
  }
});

// ---------- Mobile menu ----------
menuBtn.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  menuBtn.textContent = navLinks.classList.contains('open') ? '✕' : '☰';
});

navLinks.addEventListener('click', (e) => {
  if (e.target.tagName === 'A') {
    navLinks.classList.remove('open');
    menuBtn.textContent = '☰';
  }
});

// ---------- Project filter buttons ----------
filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterBtns.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    showProjects(btn.dataset.filter);
  });
});

// ---------- Scroll effects: navbar, active link, back-to-top ----------
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
  toTopBtn.classList.toggle('show', window.scrollY > 500);

  document.querySelectorAll('main section').forEach((section) => {
    const link = navLinks.querySelector(`a[href="#${section.id}"]`);
    if (!link) return;

    const top = section.offsetTop - 120;
    const bottom = top + section.offsetHeight;
    link.classList.toggle('active', window.scrollY >= top && window.scrollY < bottom);
  });
});

toTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ---------- Contact form validation ----------
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById('name');
  const email = document.getElementById('email');
  const message = document.getElementById('message');
  const fields = [name, email, message];

  fields.forEach((field) => field.classList.remove('error'));

  const emptyFields = fields.filter((field) => field.value.trim() === '');
  emptyFields.forEach((field) => field.classList.add('error'));

  if (emptyFields.length > 0) {
    formMessage.textContent = 'Please fill out every field.';
  } else if (!isValidEmail(email.value.trim())) {
    email.classList.add('error');
    formMessage.textContent = 'That email doesn’t look quite right.';
  } else {
    formMessage.textContent = `Thanks, ${name.value.trim()}! This form doesn't send messages yet, so please reach me on GitHub for now.`;
    contactForm.reset();
  }
});

// ---------- Start everything ----------
let savedTheme = null;
try {
  savedTheme = localStorage.getItem('theme');
} catch (err) {
  savedTheme = null;
}

applyTheme(savedTheme);
setGreeting();
typeRole();
showProjects('all');
getRepos();
yearEl.textContent = new Date().getFullYear();
