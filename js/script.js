/* ===============
   script.js
   =============== */

/* ---------- Basic helpers ---------- */
const $ = selector => document.querySelector(selector);
const $$ = selector => Array.from(document.querySelectorAll(selector));

/* ---------- Data: Add your projects here ---------- */
const projects = [
  {
    id: 'proj-1',
    title: 'Interactive Portfolio (This Project)',
    desc: 'A polished, animated, and responsive personal portfolio with project filtering and modal details.',
    image: 'assets/img/project1.png',
    tech: ['HTML','CSS','JavaScript','GSAP'],
    tags: ['web','uiux']
  },
  {
    id: 'proj-2',
    title: 'Fitness tracking and Nutrition system',
    desc: 'Developed a cross-platform fitness tracking app to provide users with real-time exercise recommendations,personalized diet plans',
    image: 'assets/img/project2.png',
    tech: ['AI','Flutter','Python'],
    tags: ['MobileApp','api']
  },
  {
    id: 'proj-3',
    title: 'Phishing Detection System Using Hybrid Machine Learning',
    desc: 'Designed and implemented a hybrid ML-based system combining Random Forest and SVM to detect phishing URLs with high accuracy.',
    image: 'assets/img/project3.png',
    tech: ['Vue','Python','ML'],
    tags: ['cyber']
  }
];

/* ---------- Events attended data ---------- */
const events = [
  {
    id: 'event-1',
    title: 'Techgyan Ethical Hacking Workshop',
    desc: 'Hands-on learning on penetration testing, malware analysis, and social engineering techniques.',
    date: 'Feb 2025',
    image: 'img/techgyan.jpg'
  },
  {
    id: 'event-2',
    title: 'Idea Sprint Bootcamp at AIC Mahindra',
    desc: 'Innovative bootcamp focused on ideation, prototyping, and pitching new product ideas.',
    date: 'Mar 2025',
    image: 'img/idea_sprint.jpg'
  },
  {
    id: 'event-3',
    title: 'Evolve 2025 at Microsoft Office',
    desc: 'Technology and innovation event exploring AI, cloud computing, and modern development trends.',
    date: 'Apr 2025',
    image: 'img/evolve2025.jpg'
  }
];

/* ---------- Coding profiles data ---------- */
const profiles = [
  {
    id: 'profile-leetcode',
    title: 'LeetCode',
    desc: 'Algorithm practice Questions & DSA Coding problems.',
    iconHtml: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><path fill="currentColor" d="M12 2l3.3 6.85L22 10l-6 4 1.4 7L12 16l-5.4 5L8 14 2 10l6-1.15L12 2z"/></svg>',
    url: 'https://leetcode.com/Gampavaishnavi'
  },
  {
    id: 'profile-hackerrank',
    title: 'HackerRank',
    desc: 'Challenge-based practice in Python, C++ & SQL.',
    iconClass: 'fab fa-hackerrank',
    url: 'https://www.hackerrank.com/Gampavaishnavi'
  },
  {
    id: 'profile-gfg',
    title: 'GeeksforGeeks',
    desc: 'Articles, problem solving & interview prep.',
    iconHtml: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><path fill="currentColor" d="M12 2C8 2 3 4 3 8c0 4 4 6 9 12 5-6 9-8 9-12 0-4-5-6-9-6z"/></svg>',
    url: 'https://auth.geeksforgeeks.org/user/Gampavaishnavi/practice'
  },
  {
    id: 'profile-tryhackme',
    title: 'TryHackMe',
    desc: 'Hands-on cybersecurity labs and CTF challenges.',
    iconHtml: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="28" height="28" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="currentColor"/></svg>',
    url: 'https://tryhackme.com/p/Gampavaishnavi'
  }
];



/* ---------- Render project cards ---------- */
function renderProjects(list){
  const grid = $('#projectsGrid');
  grid.innerHTML = '';
  if(!list.length){
    grid.innerHTML = `<p style="grid-column:1/-1;color:var(--muted)">No projects found.</p>`;
    return;
  }
  list.forEach(p=>{
    const card = document.createElement('article');
    card.className = 'project-card';
    card.tabIndex = 0;
    card.setAttribute('data-id', p.id);
    card.innerHTML = `
      <img src="${p.image}" alt="${p.title}">
      <div>
        <h3>${p.title}</h3>
        <p class="muted">${p.desc}</p>
        <div class="project-tags">${p.tags.map(t=>`<span>#${t}</span>`).join(' ')}</div>
      </div>
    `;
    card.addEventListener('click', ()=>openModal(p.id));
    card.addEventListener('keydown', (e)=>{ if(e.key === 'Enter') openModal(p.id) });
    grid.appendChild(card);
  });
}

/* ---------- Render event cards ---------- */
function renderEvents(list){
  const grid = document.querySelector('#events .events-grid');
  if(!grid) return;
  grid.innerHTML = '';

  list.forEach(ev=>{
    const card = document.createElement('div');
    card.className = 'event-card';
    card.innerHTML = `
      <img src="${ev.image}" alt="${ev.title}">
      <h4>${ev.title}</h4>
      <p>${ev.desc}</p>
      <span class="event-date">${ev.date}</span>
    `;
    grid.appendChild(card);
  });
}

/* ---------- Render coding profiles ---------- */
function renderProfiles(list){
  const grid = document.querySelector('#profiles .profiles-grid');
  if(!grid) return;
  grid.innerHTML = '';

  list.forEach(p => {
    const card = document.createElement('div');
    card.className = 'profile-card';
    // build icon HTML (prefer iconHtml then iconClass)
    const icon = p.iconHtml ? p.iconHtml : `<i class="${p.iconClass}" aria-hidden="true"></i>`;
    card.innerHTML = `
      <div class="profile-icon">${icon}</div>
      <h4>${p.title}</h4>
      <p>${p.desc}</p>
      <a class="btn small" href="${p.url}" target="_blank" rel="noopener">${p.title} →</a>
    `;
    grid.appendChild(card);
  });
}


/* ---------- Modal controls ---------- */
const modal = $('#projectModal');
const modalBody = $('#modalBody');
const modalClose = $('#modalClose');

function openModal(id){
  const p = projects.find(x=>x.id===id);
  if(!p) return;
  modalBody.innerHTML = `
    <img src="${p.image}" alt="${p.title}">
    <h3 id="modalTitle">${p.title}</h3>
    <p>${p.desc}</p>
    <p><strong>Tech:</strong> ${p.tech.join(', ')}</p>
    <div class="links">
      <a class="btn" href="https://github.com/Gampavaishnavi/${p.id}" target="_blank">View Code</a>
      <a class="btn ghost" href="#" onclick="return false;">Live Demo</a>
    </div>
  `;
  modal.classList.add('show');
  modal.setAttribute('aria-hidden','false');
  document.body.style.overflow = 'hidden';
}

function closeModal(){
  modal.classList.remove('show');
  modal.setAttribute('aria-hidden','true');
  document.body.style.overflow = '';
}

modalClose.addEventListener('click', closeModal);
modal.addEventListener('click', (e)=>{
  if(e.target === modal) closeModal();
});
document.addEventListener('keydown', (e)=>{ if(e.key === 'Escape') closeModal(); });

/* ---------- Filters & search ---------- */
const filters = $$('#projectFilters .filter');
const searchInput = $('#projectSearch');

filters.forEach(btn=>{
  btn.addEventListener('click', ()=>{
    filters.forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    applyFilters();
  });
});

searchInput.addEventListener('input', applyFilters);

function applyFilters(){
  const active = $('#projectFilters .filter.active')?.dataset?.filter ?? 'all';
  const q = searchInput.value.trim().toLowerCase();
  let filtered = projects.slice();

  if(active !== 'all'){
    filtered = filtered.filter(p => p.tags.includes(active));
  }
  if(q){
    filtered = filtered.filter(p => (p.title + ' ' + p.desc + ' ' + p.tech.join(' ')).toLowerCase().includes(q));
  }
  renderProjects(filtered);
}

/* ---------- Smooth nav toggle for mobile ---------- */
const navToggle = $('#navToggle');
const navLinks = $('#navLinks');
navToggle.addEventListener('click', ()=> navLinks.classList.toggle('show'));
$$('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', e=>{
    const href = a.getAttribute('href');
    if(href.startsWith('#')){
      e.preventDefault();
      const el = document.querySelector(href);
      if(el) el.scrollIntoView({behavior:'smooth', block:'start'});
      // close nav on mobile
      navLinks.classList.remove('show');
    }
  });
});

/* ---------- Progress bars animation when in view ---------- */
const progressEls = $$('.progress');
const observer = new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      const el = entry.target;
      const value = el.dataset.value || 60;
      const bar = el.querySelector('.progress-bar');
      bar.style.width = value + '%';
      observer.unobserve(el);
    }
  });
},{threshold:0.35});
progressEls.forEach(p=>observer.observe(p));

/* ---------- Theme toggle with localStorage ---------- */
const themeToggle = $('#themeToggle');
const storedTheme = localStorage.getItem('theme');
if(storedTheme === 'light') document.body.classList.add('light');

themeToggle.addEventListener('click', ()=>{
  document.body.classList.toggle('light');
  const isLight = document.body.classList.contains('light');
  themeToggle.textContent = isLight ? '☀️' : '🌙';
  localStorage.setItem('theme', isLight ? 'light' : 'dark');
});
/* set initial icon */
themeToggle.textContent = document.body.classList.contains('light') ? '☀️' : '🌙';

/* ---------- Typed.js hero line ---------- */
document.addEventListener('DOMContentLoaded', ()=>{
  const typedEl = document.getElementById('typed');
  if(typedEl && window.Typed){
    new Typed('#typed', {
      strings: ['Frontend Developer', 'UI/UX Enthusiast', 'Cybersecurity Learner'],
      typeSpeed: 60,
      backSpeed: 35,
      backDelay: 1400,
      startDelay: 300,
      loop: true
    });
  }

  // initial project render
  renderProjects(projects);

  renderProfiles(profiles);


  // Basic GSAP scroll animations if GSAP loaded
  if(window.gsap && window.ScrollTrigger){
    gsap.registerPlugin(ScrollTrigger);
    gsap.utils.toArray('.section').forEach(sec=>{
      gsap.from(sec, {
        y: 20, autoAlpha: 0, duration: .7, ease: 'power2.out',
        scrollTrigger: {trigger: sec, start: 'top 90%'}
      });
    });
    // hero fade-in
    gsap.from('.hero-left h1', {y: 8, autoAlpha: 0, delay: .2, duration: .6});
    gsap.from('.profile-card', {scale: .98, autoAlpha: 0, duration: .8});
  }
});

/* ---------- Contact form (optional improvement) ---------- */
/* If you use Formspree, update action in HTML with your form id. We just add a small success message here. */
const contactForm = $('#contactForm');
if(contactForm){
  contactForm.addEventListener('submit', (e)=>{
    // Let Formspree handle POST; we can show a small inline message
    setTimeout(()=>{
      alert('Thanks! Your message was submitted (if using Formspree).');
    }, 500);
  });
}

/* ---------- Small easter egg: press "y" to toggle accent color theme ---------- */
let accentToggle = false;
document.addEventListener('keydown', (e)=>{
  if(e.key.toLowerCase() === 'y'){
    accentToggle = !accentToggle;
    document.documentElement.style.setProperty('--accent', accentToggle ? '#ffd76b' : '#5dd6ff');
    document.documentElement.style.setProperty('--accent-2', accentToggle ? '#ff6b6b' : '#6a11cb');
  }
});

