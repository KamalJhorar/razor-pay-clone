function createEl(tag, className, html){
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (html) el.innerHTML = html;
  return el;
}

function renderSocialLinks(links){
  const wrap = document.getElementById('social-links');
  const items = [
    { key: 'linkedin', label: 'LinkedIn' },
    { key: 'github', label: 'GitHub' },
    { key: 'leetcode', label: 'LeetCode' }
  ];
  items.forEach(({key, label}) => {
    if (!links[key]) return;
    const a = createEl('a', '', label);
    a.href = links[key];
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    wrap.appendChild(a);
  })
}

function renderProjects(projects){
  const grid = document.getElementById('projects-grid');
  projects.forEach(p => {
    const card = createEl('article', 'card');
    const img = createEl('img');
    img.src = p.image;
    img.alt = `${p.title} cover`;
    img.style.width = '100%';
    img.style.borderRadius = '10px';
    img.style.border = '1px solid var(--border)';
    card.appendChild(img);

    card.appendChild(createEl('h3', '', p.title));
    card.appendChild(createEl('div', 'meta', p.period));
    card.appendChild(createEl('p', '', p.description));

    const tags = createEl('div', 'tags');
    p.tech.forEach(t => tags.appendChild(createEl('span', 'tag', t)));
    card.appendChild(tags);

    const actions = createEl('div', 'actions');
    const live = createEl('a', 'btn btn-outline', 'Live Demo');
    live.href = p.liveDemo || '#';
    live.target = '_blank';
    live.rel = 'noopener';
    actions.appendChild(live);
    card.appendChild(actions);

    const wrapper = createEl('div');
    wrapper.className = 'card';
    card.className = '';

    wrapper.appendChild(card);
    wrapper.style.gridColumn = 'span 6';

    grid.appendChild(wrapper);
  })
}

function renderExperience(experience){
  const list = document.getElementById('experience-list');
  experience.forEach(e => {
    const item = createEl('div', 'item');
    item.appendChild(createEl('h3', '', `${e.role} — ${e.company}`));
    item.appendChild(createEl('div', 'meta', e.period));
    const ul = createEl('ul');
    e.bullets.forEach(b => ul.appendChild(createEl('li', '', b)));
    item.appendChild(ul);
    list.appendChild(item);
  })
}

function renderSkills(skills){
  const wrap = document.getElementById('skills-wrapper');
  const entries = [
    ['Languages', skills.languages],
    ['Frameworks', skills.frameworks],
    ['Databases', skills.databases],
    ['Coursework', skills.coursework],
    ['Soft skills', skills.softSkills],
    ['Interests', skills.interests],
  ];
  entries.forEach(([title, arr]) => {
    if (!arr || arr.length === 0) return;
    const card = createEl('div', 'skill-group');
    card.appendChild(createEl('h3', '', title));
    const chips = createEl('div', 'chips');
    arr.forEach(x => chips.appendChild(createEl('span', 'chip', x)));
    card.appendChild(chips);
    wrap.appendChild(card);
  })
}

function renderEducation(education){
  const list = document.getElementById('education-list');
  education.forEach(ed => {
    const card = createEl('div', 'educard');
    card.appendChild(createEl('h3', '', ed.school));
    card.appendChild(createEl('div', 'meta', `${ed.degree} • ${ed.period}`));
    if (ed.score) card.appendChild(createEl('div', 'meta', ed.score));
    list.appendChild(card);
  })
}

function renderAchievements(achievements){
  const ul = document.getElementById('achievements-list');
  achievements.forEach(a => ul.appendChild(createEl('li', '', a)));
}

function renderContact({ email, phone, location }){
  const e = document.getElementById('contact-email');
  e.textContent = email;
  e.href = `mailto:${email}`;

  const p = document.getElementById('contact-phone');
  const tel = phone.replace(/\s+/g, '');
  p.textContent = phone;
  p.href = `tel:${tel}`;

  document.getElementById('contact-location').textContent = location;

  document.getElementById('email-link').href = `mailto:${email}`;
}

function init(){
  const data = window.resumeData;
  document.getElementById('year').textContent = new Date().getFullYear();
  document.getElementById('hero-name').textContent = data.name;
  document.getElementById('hero-tagline').textContent = `${data.title} • ${data.summary}`;

  renderSocialLinks(data.links || {});
  renderProjects(data.projects || []);
  renderExperience(data.experience || []);
  renderSkills(data.skills || {});
  renderEducation(data.education || []);
  renderAchievements(data.achievements || []);
  renderContact({ email: data.email, phone: data.phone, location: data.location });
}

init();