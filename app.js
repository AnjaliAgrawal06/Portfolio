/**
 * ============================================================================
 * PORTFOLIO UI RENDERER & INTERACTIVE ENGINE
 * ============================================================================
 */

// Retrieve data from window object (supports both file:// and http:// protocols)
const portfolioData = window.portfolioData;

// ----------------------------------------------------------------------------
// 1. Icon Helpers (SVG Generators)
// ----------------------------------------------------------------------------
function getIconSvg(name, extraClass = '') {
  const icons = {
    github: `<svg class="icon ${extraClass}" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg>`,
    linkedin: `<svg class="icon ${extraClass}" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>`,
    twitter: `<svg class="icon ${extraClass}" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>`,
    mail: `<svg class="icon ${extraClass}" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg>`,
    code: `<svg class="icon ${extraClass}" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>`,
    "book-open": `<svg class="icon ${extraClass}" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path></svg>`,
    "code-2": `<svg class="icon ${extraClass}" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m18 16 4-4-4-4"></path><path d="m6 8-4 4 4 4"></path><path d="m14.5 4-5 16"></path></svg>`,
    layout: `<svg class="icon ${extraClass}" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"></rect><line x1="3" x2="21" y1="9" y2="9"></line><line x1="9" x2="9" y1="21" y2="9"></line></svg>`,
    server: `<svg class="icon ${extraClass}" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="8" x="2" y="2" rx="2" ry="2"></rect><rect width="20" height="8" x="2" y="14" rx="2" ry="2"></rect><line x1="6" x2="6.01" y1="6" y2="6"></line><line x1="6" x2="6.01" y1="18" y2="18"></line></svg>`,
    zap: `<svg class="icon ${extraClass}" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>`,
    check: `<svg class="icon ${extraClass}" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>`,
    "external-link": `<svg class="icon ${extraClass}" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" x2="21" y1="14" y2="3"></line></svg>`,
    award: `<svg class="icon ${extraClass}" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="7"></circle><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline></svg>`,
    phone: `<svg class="icon ${extraClass}" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>`,
    "map-pin": `<svg class="icon ${extraClass}" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>`,
    user: `<svg class="icon ${extraClass}" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>`,
    briefcase: `<svg class="icon ${extraClass}" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="14" x="2" y="7" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>`,
    graduation: `<svg class="icon ${extraClass}" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"></path><path d="M6 12v5c3 3 9 3 12 0v-5"></path></svg>`,
    "arrow-up": `<svg class="icon ${extraClass}" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="19" x2="12" y2="5"></line><polyline points="5 12 12 5 19 12"></polyline></svg>`,
  };

  return icons[name] || icons["code"];
}

// ----------------------------------------------------------------------------
// 2. Component Render Functions
// ----------------------------------------------------------------------------

function renderNavbar() {
  const { personalInfo } = portfolioData;
  const navContainer = document.getElementById('navbar-container');

  navContainer.innerHTML = `
    <a href="#hero" class="nav-brand">
      <img src="${personalInfo.avatarUrl}" alt="${personalInfo.name}" class="nav-brand-avatar" />
      <span>${personalInfo.name}</span>
    </a>

    <ul class="nav-menu" id="nav-menu">
      <li><a href="#about" class="nav-link">About</a></li>
      <li><a href="#skills" class="nav-link">Skills</a></li>
      <li><a href="#projects" class="nav-link">Projects</a></li>
      <li><a href="#experience" class="nav-link">Experience</a></li>
      <li><a href="#services" class="nav-link">Services</a></li>
      <li><a href="#contact" class="nav-link">Contact</a></li>
    </ul>

    <div class="nav-actions">
      <select id="theme-selector" class="theme-select-dropdown" aria-label="Select Theme">
        <option value="dark">Dark Obsidian</option>
        <option value="cyberpunk">Cyberpunk</option>
        <option value="sunset">Sunset Glow</option>
        <option value="light">Clean Light</option>
      </select>

      <button class="mobile-nav-toggle" id="mobile-toggle" aria-label="Toggle Navigation">
        ☰
      </button>
    </div>
  `;
}

function renderHero() {
  const { personalInfo, socialLinks, stats } = portfolioData;
  const heroContainer = document.getElementById('hero-container');

  const socialButtonsHtml = socialLinks
    .map(
      (link) => `
    <a href="${link.url}" target="_blank" rel="noopener noreferrer" class="social-icon-btn" title="${link.name}">
      ${getIconSvg(link.icon)}
    </a>
  `
    )
    .join('');

  heroContainer.innerHTML = `
    <div class="hero-grid">
      <div class="hero-text-content">
        <div class="hero-status-pill">
          <span class="status-dot"></span>
          <span>${personalInfo.status}</span>
        </div>

        <h1 class="hero-name">
          Hi, I'm <span class="gradient-text">${personalInfo.name}</span>
        </h1>

        <h2 class="hero-title">${personalInfo.title}</h2>

        <p class="hero-bio">${personalInfo.bio}</p>

        <div class="hero-cta">
          <a href="#projects" class="btn btn-primary">
            <span>View Projects</span>
            ${getIconSvg('code')}
          </a>
          <a href="${personalInfo.resumeUrl}" class="btn btn-secondary" target="_blank">
            <span>Download CV</span>
            ${getIconSvg('external-link')}
          </a>
          <div class="social-links-row">
            ${socialButtonsHtml}
          </div>
        </div>
      </div>

      <div class="hero-image-card">
        <div class="avatar-wrapper">
          <img src="${personalInfo.avatarUrl}" alt="${personalInfo.name}" class="avatar-img" />
        </div>

        <div class="hero-floating-badge badge-top-left">
          <div class="floating-icon">${getIconSvg('code-2')}</div>
          <div>
            <div style="font-weight: 700; font-size: 0.9rem;">Python & SQL</div>
            <div style="font-size: 0.75rem; color: var(--text-secondary);">ETL Pipelines</div>
          </div>
        </div>

        <div class="hero-floating-badge badge-bottom-right">
          <div class="floating-icon">${getIconSvg('zap')}</div>
          <div>
            <div style="font-weight: 700; font-size: 0.9rem;">AI & ML</div>
            <div style="font-size: 0.75rem; color: var(--text-secondary);">GLA University</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Stats Bar -->
    <div class="stats-grid">
      ${stats
        .map(
          (stat) => `
        <div class="glass-card stat-card">
          <div class="stat-value">${stat.value}</div>
          <div class="stat-label">${stat.label}</div>
        </div>
      `
        )
        .join('')}
    </div>
  `;
}

function renderAbout() {
  const { personalInfo, about } = portfolioData;
  const aboutContainer = document.getElementById('about-container');

  aboutContainer.innerHTML = `
    <div class="section-header">
      <div class="section-tag">${getIconSvg('user')} Get To Know Me</div>
      <h2 class="section-title">About <span class="gradient-text">Me</span></h2>
      <p class="section-description">A glimpse into my background, technical philosophy, and passion for AI & Data Engineering.</p>
    </div>

    <div class="about-grid">
      <div class="glass-card">
        <h3 style="font-size: 1.5rem; font-weight: 800; margin-bottom: 1rem;">Who I Am</h3>
        <p style="color: var(--text-secondary); line-height: 1.8;">${about.summary}</p>
        
        <div style="margin-top: 1.5rem; display: flex; align-items: center; gap: 1rem; color: var(--accent-cyan); font-weight: 600;">
          ${getIconSvg('map-pin')}
          <span>${personalInfo.location}</span>
        </div>
      </div>

      <div class="glass-card">
        <h3 style="font-size: 1.5rem; font-weight: 800; margin-bottom: 1rem;">Key Highlights</h3>
        <ul class="about-highlights-list">
          ${about.highlights
            .map(
              (item) => `
            <li class="about-highlight-item">
              <span class="check-icon">${getIconSvg('check')}</span>
              <span>${item}</span>
            </li>
          `
            )
            .join('')}
        </ul>

        <div style="margin-top: 2rem;">
          <h4 style="font-size: 0.9rem; text-transform: uppercase; letter-spacing: 0.05em; color: var(--text-muted); font-weight: 700;">Interests & Passions</h4>
          <div class="interests-tags">
            ${about.interests.map((interest) => `<span class="interest-tag">${interest}</span>`).join('')}
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderSkills() {
  const { skills } = portfolioData;
  const skillsContainer = document.getElementById('skills-container');

  skillsContainer.innerHTML = `
    <div class="section-header">
      <div class="section-tag">${getIconSvg('code-2')} Technical Stack</div>
      <h2 class="section-title">Skills & <span class="gradient-text">Technologies</span></h2>
      <p class="section-description">The programming languages, database systems, and ML frameworks I work with.</p>
    </div>

    <div class="skills-grid">
      ${skills
        .map(
          (categoryGroup) => `
        <div class="glass-card">
          <h3 class="skill-category-title">
            <span class="skill-category-icon">${getIconSvg('code')}</span>
            <span>${categoryGroup.category}</span>
          </h3>

          <div class="skill-items-list">
            ${categoryGroup.items
              .map(
                (skill) => `
              <div>
                <div class="skill-item-header">
                  <span class="skill-name">${skill.name}</span>
                  <span class="badge">${skill.tag} • ${skill.level}%</span>
                </div>
                <div class="skill-bar-track">
                  <div class="skill-bar-fill" style="width: ${skill.level}%"></div>
                </div>
              </div>
            `
              )
              .join('')}
          </div>
        </div>
      `
        )
        .join('')}
    </div>
  `;
}

let activeFilter = 'all';

function renderProjects() {
  const { projects } = portfolioData;
  const projectsContainer = document.getElementById('projects-container');

  const filteredProjects =
    activeFilter === 'all' ? projects : projects.filter((p) => p.category === activeFilter);

  const categories = [
    { label: 'All Projects', value: 'all' },
    { label: 'ETL & Data Pipelines', value: 'fullstack' },
    { label: 'AI & Machine Learning', value: 'ai' },
    { label: 'SQL & Analytics', value: 'web' },
  ];

  const filterButtonsHtml = categories
    .map(
      (cat) => `
    <button class="filter-btn ${activeFilter === cat.value ? 'active' : ''}" data-filter="${cat.value}">
      ${cat.label}
    </button>
  `
    )
    .join('');

  const projectsGridHtml = filteredProjects
    .map(
      (proj) => `
    <div class="glass-card project-card">
      <div class="project-image-wrapper">
        <img src="${proj.image}" alt="${proj.title}" class="project-img" loading="lazy" />
        ${proj.featured ? `<span class="project-featured-badge">Featured</span>` : ''}
      </div>

      <div class="project-body">
        <h3 class="project-title">${proj.title}</h3>
        <p class="project-description">${proj.description}</p>

        <div class="project-tags">
          ${proj.tags.map((tag) => `<span class="tech-tag">${tag}</span>`).join('')}
        </div>

        <div class="project-links">
          ${
            proj.demoUrl
              ? `<a href="${proj.demoUrl}" target="_blank" rel="noopener noreferrer" class="project-link-btn">
                  ${getIconSvg('external-link')} Demo / Link
                </a>`
              : ''
          }
          ${
            proj.githubUrl
              ? `<a href="${proj.githubUrl}" target="_blank" rel="noopener noreferrer" class="project-link-btn">
                  ${getIconSvg('github')} Code Repository
                </a>`
              : ''
          }
        </div>
      </div>
    </div>
  `
    )
    .join('');

  projectsContainer.innerHTML = `
    <div class="section-header">
      <div class="section-tag">${getIconSvg('layout')} Practical Work</div>
      <h2 class="section-title">Featured <span class="gradient-text">Projects</span></h2>
      <p class="section-description">A selection of ETL pipelines, Machine Learning algorithms, and SQL analysis projects I've built.</p>
    </div>

    <div class="project-filters">
      ${filterButtonsHtml}
    </div>

    <div class="projects-grid">
      ${projectsGridHtml}
    </div>
  `;

  // Attach filter event listeners
  const filterBtns = projectsContainer.querySelectorAll('.filter-btn');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      activeFilter = e.target.getAttribute('data-filter');
      renderProjects();
    });
  });
}

function renderExperience() {
  const { experience, education } = portfolioData;
  const experienceContainer = document.getElementById('experience-container');

  const expTimelineHtml = experience
    .map(
      (exp) => `
    <div class="timeline-item">
      <div class="timeline-dot"></div>
      <div class="glass-card">
        <div class="timeline-header">
          <div>
            <h3 class="timeline-role">${exp.role}</h3>
            <div class="timeline-company">${exp.company} • ${exp.location}</div>
          </div>
          <span class="timeline-period">${exp.period}</span>
        </div>
        <p class="timeline-description">${exp.description}</p>
        <ul class="timeline-bullets">
          ${exp.achievements.map((item) => `<li>${item}</li>`).join('')}
        </ul>
      </div>
    </div>
  `
    )
    .join('');

  const eduTimelineHtml = education
    .map(
      (edu) => `
    <div class="timeline-item">
      <div class="timeline-dot"></div>
      <div class="glass-card">
        <div class="timeline-header">
          <div>
            <h3 class="timeline-role">${edu.degree}</h3>
            <div class="timeline-company">${edu.institution}</div>
          </div>
          <span class="timeline-period">${edu.period}</span>
        </div>
        <p class="timeline-description" style="margin-bottom: 0;">${edu.highlights} (<strong>${edu.grade}</strong>)</p>
      </div>
    </div>
  `
    )
    .join('');

  experienceContainer.innerHTML = `
    <div class="section-header">
      <div class="section-tag">${getIconSvg('briefcase')} Academic Roadmap</div>
      <h2 class="section-title">Education & <span class="gradient-text">Experience</span></h2>
      <p class="section-description">My academic journey and hands-on laboratory experience.</p>
    </div>

    <div style="max-width: 900px; margin: 0 auto;">
      <h3 style="font-size: 1.5rem; font-weight: 800; margin-bottom: 2rem; display: flex; align-items: center; gap: 0.75rem;">
        ${getIconSvg('graduation')} Academic Qualifications
      </h3>
      <div class="timeline-container">
        ${eduTimelineHtml}
      </div>

      <h3 style="font-size: 1.5rem; font-weight: 800; margin-top: 4rem; margin-bottom: 2rem; display: flex; align-items: center; gap: 0.75rem;">
        ${getIconSvg('briefcase')} Practical & Lab Projects
      </h3>
      <div class="timeline-container">
        ${expTimelineHtml}
      </div>
    </div>
  `;
}

function renderServicesAndCerts() {
  const { services, certifications } = portfolioData;
  const servicesContainer = document.getElementById('services-container');

  const servicesHtml = services
    .map(
      (srv) => `
    <div class="glass-card service-card">
      <div class="service-icon">${getIconSvg(srv.icon)}</div>
      <h3 class="service-title">${srv.title}</h3>
      <p style="color: var(--text-secondary); font-size: 0.9rem;">${srv.description}</p>
    </div>
  `
    )
    .join('');

  const certsHtml = certifications
    .map(
      (cert) => {
        const linkHtml = (cert.credentialUrl && cert.credentialUrl !== '#') 
          ? `<a href="${cert.credentialUrl}" target="_blank" rel="noopener noreferrer" style="display:inline-flex; align-items:center; gap:0.4rem; font-size:0.8rem; margin-top:0.5rem; color:var(--accent-primary); text-decoration:underline;">View Credential ${getIconSvg('external-link', 'w-4 h-4')}</a>` 
          : '';
        return `
    <div class="glass-card cert-card">
      <div class="cert-icon-wrapper">${getIconSvg('award')}</div>
      <div>
        <h4 style="font-weight: 700; font-size: 1rem; color: var(--text-primary);">${cert.title}</h4>
        <div style="font-size: 0.85rem; color: var(--accent-cyan); font-weight: 600;">${cert.issuer} • ${cert.date}</div>
        ${linkHtml}
      </div>
    </div>
  `
      }
    )
    .join('');

  servicesContainer.innerHTML = `
    <div class="section-header">
      <div class="section-tag">${getIconSvg('zap')} Core Competencies</div>
      <h2 class="section-title">What I Offer <span class="gradient-text">& Excel At</span></h2>
      <p class="section-description">Key data engineering & Machine Learning capabilities.</p>
    </div>

    <div class="services-grid">
      ${servicesHtml}
    </div>

    <div style="margin-top: 4rem;">
      <h3 style="text-align: center; font-size: 1.75rem; font-weight: 800; margin-bottom: 2rem;">
        Professional <span class="gradient-text">Certifications</span>
      </h3>
      <div class="certs-grid">
        ${certsHtml}
      </div>
    </div>
  `;
}

function renderContact() {
  const { personalInfo } = portfolioData;
  const contactContainer = document.getElementById('contact-container');

  contactContainer.innerHTML = `
    <div class="section-header">
      <div class="section-tag">${getIconSvg('mail')} Let's Connect</div>
      <h2 class="section-title">Get In <span class="gradient-text">Touch</span></h2>
      <p class="section-description">Have an internship opportunity or technical inquiry? Reach out!</p>
    </div>

    <div class="contact-grid">
      <div class="glass-card">
        <h3 style="font-size: 1.5rem; font-weight: 800; margin-bottom: 1.5rem;">Contact Information</h3>

        <div class="contact-info-list">
          <div class="contact-info-item">
            <div class="contact-icon">${getIconSvg('mail')}</div>
            <div>
              <div style="font-size: 0.8rem; color: var(--text-muted); text-transform: uppercase; font-weight: 700;">Email</div>
              <a href="mailto:${personalInfo.email}" style="font-weight: 600; color: var(--text-primary);">${personalInfo.email}</a>
            </div>
          </div>

          <div class="contact-info-item">
            <div class="contact-icon">${getIconSvg('phone')}</div>
            <div>
              <div style="font-size: 0.8rem; color: var(--text-muted); text-transform: uppercase; font-weight: 700;">Phone</div>
              <div style="font-weight: 600; color: var(--text-primary);">${personalInfo.phone}</div>
            </div>
          </div>

          <div class="contact-info-item">
            <div class="contact-icon">${getIconSvg('map-pin')}</div>
            <div>
              <div style="font-size: 0.8rem; color: var(--text-muted); text-transform: uppercase; font-weight: 700;">University Location</div>
              <div style="font-weight: 600; color: var(--text-primary);">${personalInfo.location}</div>
            </div>
          </div>
        </div>
      </div>

      <div class="glass-card">
        <form id="portfolio-contact-form" class="contact-form">
          <div class="form-group">
            <label class="form-label" for="sender-name">Your Name</label>
            <input type="text" id="sender-name" class="form-input" placeholder="e.g. Recruiter / Collaborator" required />
          </div>

          <div class="form-group">
            <label class="form-label" for="sender-email">Your Email</label>
            <input type="email" id="sender-email" class="form-input" placeholder="e.g. recruiter@company.com" required />
          </div>

          <div class="form-group">
            <label class="form-label" for="sender-message">Message</label>
            <textarea id="sender-message" class="form-textarea" placeholder="Write your message or project inquiry here..." required></textarea>
          </div>

          <button type="submit" class="btn btn-primary" style="width: 100%;">
            <span>Send Message</span>
            ${getIconSvg('mail')}
          </button>

          <div id="form-success" class="form-success-msg">
            ✨ Message sent successfully! I'll get back to you soon.
          </div>
        </form>
      </div>
    </div>
  `;

  // Attach contact form listener
  const form = document.getElementById('portfolio-contact-form');
  const successMsg = document.getElementById('form-success');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    successMsg.style.display = 'block';
    form.reset();
    setTimeout(() => {
      successMsg.style.display = 'none';
    }, 5000);
  });
}

function renderFooter() {
  const { personalInfo } = portfolioData;
  const footerContainer = document.getElementById('footer-container');

  footerContainer.innerHTML = `
    <div class="container footer-content">
      <button class="back-to-top-btn" id="back-to-top" aria-label="Back to Top">
        ${getIconSvg('arrow-up')}
      </button>

      <p style="color: var(--text-secondary); font-size: 0.9rem;">
        © ${new Date().getFullYear()} ${personalInfo.name} • B.Tech CS-AIML @ GLA University
      </p>
    </div>
  `;

  document.getElementById('back-to-top').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ----------------------------------------------------------------------------
// 3. Interactive Particle Canvas Background Engine
// ----------------------------------------------------------------------------
function initParticleCanvas() {
  const canvas = document.getElementById('canvas-bg');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  let particles = [];
  const numParticles = Math.min(Math.floor(width / 20), 60);

  class Particle {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.radius = Math.random() * 2 + 1;
      this.vx = (Math.random() - 0.5) * 0.5;
      this.vy = (Math.random() - 0.5) * 0.5;
      this.alpha = Math.random() * 0.5 + 0.2;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;

      if (this.x < 0 || this.x > width) this.vx *= -1;
      if (this.y < 0 || this.y > height) this.vy *= -1;
    }

    draw() {
      ctx.save();
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(99, 102, 241, ${this.alpha})`;
      ctx.shadowBlur = 10;
      ctx.shadowColor = '#6366f1';
      ctx.fill();
      ctx.restore();
    }
  }

  for (let i = 0; i < numParticles; i++) {
    particles.push(new Particle());
  }

  function connectParticles() {
    for (let a = 0; a < particles.length; a++) {
      for (let b = a + 1; b < particles.length; b++) {
        let dx = particles[a].x - particles[b].x;
        let dy = particles[a].y - particles[b].y;
        let dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 130) {
          ctx.beginPath();
          ctx.moveTo(particles[a].x, particles[a].y);
          ctx.lineTo(particles[b].x, particles[b].y);
          ctx.strokeStyle = `rgba(99, 102, 241, ${0.15 * (1 - dist / 130)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);
    particles.forEach((p) => {
      p.update();
      p.draw();
    });
    connectParticles();
    requestAnimationFrame(animate);
  }

  animate();

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });
}

// ----------------------------------------------------------------------------
// 4. Initialization & Event Handlers
// ----------------------------------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
  renderNavbar();
  renderHero();
  renderAbout();
  renderSkills();
  renderProjects();
  renderExperience();
  renderServicesAndCerts();
  renderContact();
  renderFooter();

  initParticleCanvas();

  // Navbar scroll behavior
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Mobile menu toggle
  const mobileBtn = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');
  if (mobileBtn && navMenu) {
    mobileBtn.addEventListener('click', () => {
      navMenu.classList.toggle('open');
    });

    // Close menu when clicking links
    navMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
      });
    });
  }

  // Theme switcher
  const themeSelector = document.getElementById('theme-selector');
  if (themeSelector) {
    themeSelector.addEventListener('change', (e) => {
      const selectedTheme = e.target.value;
      if (selectedTheme === 'dark') {
        document.documentElement.removeAttribute('data-theme');
      } else {
        document.documentElement.setAttribute('data-theme', selectedTheme);
      }
    });
  }
});
