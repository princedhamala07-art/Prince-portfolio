const $ = (selector) => document.querySelector(selector);

// Mobile navigation
const nav = $('#nav');
$('#menuToggle').addEventListener('click', () => nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => nav.classList.remove('open')));

// Theme toggle (saved only in this browser)
const themeToggle = $('#themeToggle');
const savedTheme = localStorage.getItem('prince-theme');
if (savedTheme === 'light') document.body.classList.add('light');
themeToggle.textContent = document.body.classList.contains('light') ? '☾' : '☼';
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('light');
  const isLight = document.body.classList.contains('light');
  themeToggle.textContent = isLight ? '☾' : '☼';
  localStorage.setItem('prince-theme', isLight ? 'light' : 'dark');
});

// Typing animation
const roles = ['student developer', 'creative builder', 'Python learner', 'future engineer'];
const typed = $('#typedRole');
let roleIndex = 0, charIndex = 0, deleting = false;
function typeRole() {
  const word = roles[roleIndex];
  typed.textContent = word.slice(0, charIndex);
  if (!deleting && charIndex < word.length) { charIndex++; setTimeout(typeRole, 85); }
  else if (!deleting) { deleting = true; setTimeout(typeRole, 1350); }
  else if (charIndex > 0) { charIndex--; setTimeout(typeRole, 42); }
  else { deleting = false; roleIndex = (roleIndex + 1) % roles.length; setTimeout(typeRole, 350); }
}
typeRole();

// Reveal sections as they enter the viewport
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// GitHub public repository integration
const githubUser = 'princedhamala07-art';
async function loadGitHubRepos() {
  const status = $('#githubStatus');
  const container = $('#githubRepos');
  try {
    const response = await fetch(`https://api.github.com/users/${githubUser}/repos?sort=updated&per_page=6`);
    if (!response.ok) throw new Error('GitHub API unavailable');
    const repos = await response.json();
    if (!repos.length) { status.textContent = 'No public repositories found yet.'; return; }
    status.innerHTML = '<span class="status-dot"></span> Latest public repositories from GitHub';
    container.innerHTML = repos.slice(0, 6).map(repo => `
      <article class="repo-item">
        <a href="${repo.html_url}" target="_blank" rel="noopener noreferrer">${escapeHTML(repo.name)} ↗</a>
        <p>${escapeHTML(repo.description || 'A project from my GitHub profile.')}</p>
        <div class="repo-meta">${escapeHTML(repo.language || 'CODE')} &nbsp;·&nbsp; ★ ${repo.stargazers_count} &nbsp;·&nbsp; Updated ${new Date(repo.updated_at).toLocaleDateString()}</div>
      </article>`).join('');
  } catch (error) {
    status.textContent = 'GitHub preview is unavailable right now. Visit my profile to see my repositories.';
  }
}
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
}
loadGitHubRepos();

// Download a starter CV as a text file — edit your details before sharing.
$('#downloadCv').addEventListener('click', () => {
  const cv = `PRINCE DHAMALA
Class 10 Student | Interested in Computer Engineering & Cybersecurity
Nepal

PROFILE
Curious student exploring software development and technology.
Interested in building useful digital experiences and continuously improving programming skills.

TECHNICAL INTERESTS
Python, HTML, CSS, and basic C++.

PROJECTS
Turtle Learning — https://github.com/${githubUser}/turtle-learning
Chapter 10 — HTML & CSS — https://github.com/${githubUser}/chapter-10-html-css

GOAL
To learn computer engineering and cybersecurity fundamentals through responsible study and practical projects.

CONTACT
GitHub: https://github.com/${githubUser}

Note: Add your email, education details, achievements and accurate project descriptions before using this CV.
`;
  const blob = new Blob([cv], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url; anchor.download = 'Prince-Dhamala-CV.txt';
  document.body.appendChild(anchor); anchor.click(); anchor.remove();
  URL.revokeObjectURL(url);
});

// Contact form: opens the visitor's email app; no server or personal data storage.
$('#contactForm').addEventListener('submit', event => {
  event.preventDefault();
  const name = $('#senderName').value.trim();
  const email = $('#senderEmail').value.trim();
  const message = $('#senderMessage').value.trim();
  if (!name || !email || !message) return;
  const subject = encodeURIComponent(`Portfolio message from ${name}`);
  const body = encodeURIComponent(`${message}\n\nFrom: ${name}\nReply to: ${email}`);
  // Replace this placeholder with an email address you choose to publish.
  const destination = 'scorphex.1337@gmail.com';
  $('#formNote').textContent = 'Opening your email app with the message details. Review and send it there.';
  window.location.href = `mailto:${destination}?subject=${subject}&body=${body}`;
});

$('#year').textContent = new Date().getFullYear();
