/* ==========================================================================
   FUTURISTIC CYBER / TECH PORTFOLIO INTERACTIVE CONTROLLER
   Tailored for Bachelor of Computer Applications (BCA) Specialist - Pragathi G
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  applyUserConfig();
  initParticleBackground();
  initTypewriter();
  initTerminal();
  renderProjects('all');
  initProjectFilters();
  initSkillsObserver();
  initNavigation();
  initContactForm();
  initQuickEditModal();
  initButterflyMascot();
});



/* --------------------------------------------------------------------------
   0. Apply User Configuration across UI Elements
   -------------------------------------------------------------------------- */
function applyUserConfig() {
  if (typeof userConfig === 'undefined') return;

  const heroNameEl = document.getElementById('user-hero-name');
  if (heroNameEl) heroNameEl.textContent = userConfig.name;

  const logoNameEl = document.getElementById('user-logo-name');
  if (logoNameEl) logoNameEl.textContent = userConfig.name.split(' ')[0].toUpperCase();

  const emailEl = document.getElementById('user-contact-email');
  if (emailEl) {
    emailEl.textContent = userConfig.email;
    emailEl.href = `mailto:${userConfig.email}`;
  }

  const locationEl = document.getElementById('user-contact-location');
  if (locationEl) locationEl.textContent = userConfig.location;

  const degreeEl = document.getElementById('user-contact-degree');
  if (degreeEl) degreeEl.textContent = userConfig.degree;

  const githubBtns = document.querySelectorAll('.btn-social-github');
  githubBtns.forEach(btn => btn.href = userConfig.github);

  const linkedinBtns = document.querySelectorAll('.btn-social-linkedin');
  linkedinBtns.forEach(btn => btn.href = userConfig.linkedin);

  const twitterBtns = document.querySelectorAll('.btn-social-twitter');
  twitterBtns.forEach(btn => btn.href = userConfig.twitter || '#');

  const mailBtns = document.querySelectorAll('.btn-social-email');
  mailBtns.forEach(btn => btn.href = `mailto:${userConfig.email}`);
}

/* --------------------------------------------------------------------------
   1. Interactive HTML5 Canvas Cyber Particle Background
   -------------------------------------------------------------------------- */
function initParticleBackground() {
  const canvas = document.getElementById('canvas-bg');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const mouse = { x: null, y: null, radius: 150 };
  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });
  window.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
  });

  const particleCount = Math.min(Math.floor(window.innerWidth / 18), 75);
  const particles = [];

  for (let i = 0; i < particleCount; i++) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.8,
      vy: (Math.random() - 0.5) * 0.8,
      radius: Math.random() * 2 + 1,
      color: Math.random() > 0.4 ? 'rgba(0, 240, 255, ' : 'rgba(138, 43, 226, '
    });
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i++) {
      let p = particles[i];

      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = p.color + '0.7)';
      ctx.fill();

      if (mouse.x !== null && mouse.y !== null) {
        let dx = mouse.x - p.x;
        let dy = mouse.y - p.y;
        let dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < mouse.radius) {
          let alpha = (1 - dist / mouse.radius) * 0.5;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(0, 240, 255, ${alpha})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }

      for (let j = i + 1; j < particles.length; j++) {
        let p2 = particles[j];
        let dx = p.x - p2.x;
        let dy = p.y - p2.y;
        let dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 130) {
          let alpha = (1 - dist / 130) * 0.25;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = `rgba(0, 240, 255, ${alpha})`;
          ctx.lineWidth = 0.6;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(animate);
  }

  animate();
}

/* --------------------------------------------------------------------------
   2. Cyber Typewriter Title Animator
   -------------------------------------------------------------------------- */
function initTypewriter() {
  const target = document.getElementById('typewriter-text');
  if (!target) return;

  const roles = [
    userConfig ? userConfig.title : "Full-Stack Web Developer & BCA Specialist",
    "Building Scalable Web Apps",
    "Data Structures & Algorithms Enthusiast",
    "Database Systems & Software Engineer"
  ];

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typeSpeed = 80;

  function type() {
    const currentRole = roles[roleIndex];

    if (isDeleting) {
      target.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
      typeSpeed = 40;
    } else {
      target.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
      typeSpeed = 80;
    }

    if (!isDeleting && charIndex === currentRole.length) {
      typeSpeed = 2200;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      typeSpeed = 400;
    }

    setTimeout(type, typeSpeed);
  }

  type();
}

/* --------------------------------------------------------------------------
   3. Interactive Cyber Terminal CLI Widget
   -------------------------------------------------------------------------- */
function initTerminal() {
  const terminalBody = document.getElementById('terminal-body');
  const terminalInput = document.getElementById('terminal-input');
  if (!terminalBody || !terminalInput) return;

  const commands = {
    help: `Available Cyber Commands:
  - <span class="prompt-host">about</span>    : View BCA profile & career objective
  - <span class="prompt-host">skills</span>   : Output core languages, databases, & frameworks
  - <span class="prompt-host">bca</span>      : View BCA academic course specializations
  - <span class="prompt-host">projects</span> : View highlight software & system projects
  - <span class="prompt-host">butterfly</span>: Launch secret Cyber Butterfly assistant 🦋
  - <span class="prompt-host">contact</span>  : Display direct contact & social handles
  - <span class="prompt-host">clear</span>    : Clear terminal screen output
  - <span class="prompt-host">date</span>     : Output current cyber system timestamp`,
    
    butterfly: `HELLOO! 🦋 Pragathi's Cyber Butterfly Assistant Status: ONLINE!
  /\\   /\\
 (  .o.  )  <-- Glowing Neon Cyber Wings
  \\/   \\/
System Status: 100% Bug Free & Transforming Logic into Magic! 🌸`,

    flutter: `🦋 FLUTTER! 🌸 Cyber wings active! Type <span class="prompt-host">projects</span> to inspect Pragathi's code repositories.`,

    
    about: () => `Developer: ${userConfig.name}
Role     : ${userConfig.title}
Degree   : ${userConfig.degree}
Focus    : Computer Science, Data Structures (C++/Java), Relational Databases (MySQL), Full-Stack Web Architecture.`,

    skills: `LANGUAGES : C, C++, Java, Python, JavaScript (ES6+), SQL
DATABASES : MySQL, MongoDB, Relational Schema Design
WEB TECH  : HTML5, CSS3, JavaScript, React, Node.js, Express, REST APIs
TOOLS     : Git, GitHub, VS Code, Linux CLI, Postman`,

    bca: `BCA CORE CURRICULUM SPECIALIZATIONS:
[01] Data Structures & Algorithms (DSA)
[02] Object-Oriented Programming (OOP in C++ & Java)
[03] Database Management Systems (DBMS & SQL)
[04] Computer Networks & Security Protocols
[05] Web Development & Software Engineering
[06] Operating Systems & Unix Shell Architecture`,

    projects: `FEATURED BCA PROJECTS:
1. CyberPath: Graph Algorithm Visualizer (Dijkstra, A*, BFS)
2. Nexus DBMS: Student Auth & SQL Information System
3. NetSentinel: Multithreaded C++/Python Port Scanner
4. EduCampus: Full-Stack React/Node Learning Vault`,

    contact: () => `REACH OUT DIRECTLY:
- LinkedIn : <a href="${userConfig.linkedin}" target="_blank" style="color:#00f0ff;">${userConfig.linkedin}</a>
- GitHub   : <a href="${userConfig.github}" target="_blank" style="color:#00f0ff;">${userConfig.github}</a>
- Email    : <a href="mailto:${userConfig.email}" style="color:#00f0ff;">${userConfig.email}</a>`
  };

  terminalInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const inputVal = terminalInput.value.trim().toLowerCase();
      if (!inputVal) return;

      appendTerminalLine(`<span class="prompt-user">guest@bca-terminal</span>:<span class="prompt-dir">~</span>$ ${inputVal}`);

      if (inputVal === 'clear') {
        const lines = terminalBody.querySelectorAll('.terminal-line');
        lines.forEach(l => l.remove());
      } else if (commands[inputVal]) {
        const res = typeof commands[inputVal] === 'function' ? commands[inputVal]() : commands[inputVal];
        appendTerminalLine(res);
      } else if (inputVal === 'date') {
        appendTerminalLine(`SYSTEM TIMESTAMP: ${new Date().toISOString()}`);
      } else {
        appendTerminalLine(`bash: command not found: ${inputVal}. Type <span class="prompt-host">help</span> for list of commands.`);
      }

      terminalInput.value = '';
      terminalBody.scrollTop = terminalBody.scrollHeight;
    }
  });
}

function appendTerminalLine(content) {
  const terminalBody = document.getElementById('terminal-body');
  const inputRow = terminalBody.querySelector('.terminal-input-row');
  const line = document.createElement('div');
  line.className = 'terminal-line';
  line.innerHTML = content;
  terminalBody.insertBefore(line, inputRow);
}

/* --------------------------------------------------------------------------
   4. Filterable Project Gallery & Modal Handler
   -------------------------------------------------------------------------- */
function renderProjects(category = 'all') {
  const container = document.getElementById('projects-container');
  if (!container || typeof projectsData === 'undefined') return;

  const filtered = category === 'all' 
    ? projectsData 
    : projectsData.filter(p => p.category === category);

  container.innerHTML = filtered.map(p => `
    <div class="glass-card project-card" data-category="${p.category}">
      <div class="project-header">
        <span class="project-badge">${p.badge}</span>
        <div class="project-links">
          <a href="${p.githubUrl}" target="_blank" class="icon-link btn-social-github" title="GitHub Source Code"><i class="fab fa-github"></i></a>
          <a href="${p.demoUrl}" target="_blank" class="icon-link" title="Live Preview"><i class="fas fa-arrow-up-right-from-square"></i></a>
        </div>
      </div>
      <h3 class="project-title">${p.title}</h3>
      <p class="project-desc">${p.description}</p>
      <div class="project-tags">
        ${p.tags.map(t => `<span class="project-tag">${t}</span>`).join('')}
      </div>
      <div class="project-footer">
        <button class="btn btn-primary btn-sm" onclick="openProjectModal(${p.id})">
          <i class="fas fa-layer-group"></i> Details
        </button>
      </div>
    </div>
  `).join('');
}

function initProjectFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderProjects(btn.getAttribute('data-filter'));
    });
  });
}

window.openProjectModal = function(id) {
  if (typeof projectsData === 'undefined') return;
  const project = projectsData.find(p => p.id === id);
  if (!project) return;

  const modal = document.getElementById('project-modal');
  const modalBody = document.getElementById('modal-body');
  if (!modal || !modalBody) return;

  modalBody.innerHTML = `
    <span class="project-badge" style="margin-bottom: 0.8rem; display:inline-block;">${project.badge}</span>
    <h2 class="section-title" style="text-align:left; font-size:1.75rem; margin-bottom:1rem;">${project.title}</h2>
    <p style="color:var(--text-secondary); margin-bottom:1.5rem; font-size:0.95rem;">${project.longDescription}</p>
    
    <div style="background:rgba(10, 14, 28, 0.7); border:1px solid var(--border-cyber); padding:1rem; border-radius:8px; margin-bottom:1.5rem;">
      <h4 style="font-family:var(--font-code); color:var(--neon-cyan); font-size:0.85rem; margin-bottom:0.75rem; text-transform:uppercase;">Key Performance Metrics</h4>
      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(140px, 1fr)); gap:1rem; font-family:var(--font-code); font-size:0.8rem;">
        ${Object.entries(project.metrics).map(([key, val]) => `
          <div>
            <div style="color:var(--text-muted);">${key}</div>
            <div style="color:var(--neon-green); font-weight:bold; font-size:0.95rem;">${val}</div>
          </div>
        `).join('')}
      </div>
    </div>

    <div style="display:flex; gap:1rem; flex-wrap:wrap;">
      <a href="${project.githubUrl}" target="_blank" class="btn btn-primary btn-sm btn-social-github">
        <i class="fab fa-github"></i> Inspect Source Code
      </a>
      <a href="${project.demoUrl}" target="_blank" class="btn btn-secondary btn-sm">
        <i class="fas fa-play"></i> Launch Demo
      </a>
    </div>
  `;

  modal.classList.add('active');
};

window.closeProjectModal = function() {
  const modal = document.getElementById('project-modal');
  if (modal) modal.classList.remove('active');
};

/* --------------------------------------------------------------------------
   5. Scroll Observer & Navigation
   -------------------------------------------------------------------------- */
function initSkillsObserver() {
  const skillBars = document.querySelectorAll('.skill-bar-fill');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const level = entry.target.getAttribute('data-level');
        entry.target.style.width = level + '%';
      }
    });
  }, { threshold: 0.2 });

  skillBars.forEach(bar => observer.observe(bar));
}

function initNavigation() {
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
    });
  }

  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      if (navMenu) navMenu.classList.remove('active');
    });
  });
}

/* --------------------------------------------------------------------------
   6. Contact Form & Toast Handler
   -------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('SYSTEM NOTICE: Message dispatched successfully! I will reply shortly.');
    form.reset();
  });
}

/* --------------------------------------------------------------------------
   7. Interactive Quick Edit Profile Modal System
   -------------------------------------------------------------------------- */
function initQuickEditModal() {
  const editBtn = document.getElementById('quick-edit-trigger');
  const editModal = document.getElementById('quick-edit-modal');
  const editForm = document.getElementById('quick-edit-form');
  if (!editBtn || !editModal || !editForm) return;

  document.getElementById('edit-name').value = userConfig.name || '';
  document.getElementById('edit-title').value = userConfig.title || '';
  document.getElementById('edit-email').value = userConfig.email || '';
  document.getElementById('edit-github').value = userConfig.github || '';
  document.getElementById('edit-linkedin').value = userConfig.linkedin || '';
  document.getElementById('edit-location').value = userConfig.location || '';

  editBtn.addEventListener('click', () => {
    editModal.classList.add('active');
  });

  window.closeQuickEditModal = function() {
    editModal.classList.remove('active');
  };

  editForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    userConfig.name = document.getElementById('edit-name').value.trim() || userConfig.name;
    userConfig.title = document.getElementById('edit-title').value.trim() || userConfig.title;
    userConfig.email = document.getElementById('edit-email').value.trim() || userConfig.email;
    userConfig.github = document.getElementById('edit-github').value.trim() || userConfig.github;
    userConfig.linkedin = document.getElementById('edit-linkedin').value.trim() || userConfig.linkedin;
    userConfig.location = document.getElementById('edit-location').value.trim() || userConfig.location;

    saveConfig(userConfig);
    applyUserConfig();
    closeQuickEditModal();
    showToast('SYSTEM UPDATE: Portfolio links & profile saved successfully!');
  });
}

function showToast(message) {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<i class="fas fa-circle-check" style="color:var(--neon-green);"></i> <span>${message}</span>`;
  
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transition = '0.4s ease';
    setTimeout(() => toast.remove(), 400);
  }, 4000);
}

/* --------------------------------------------------------------------------
   8. Miniature Cyber Butterfly Mascot & Floating Particles
   -------------------------------------------------------------------------- */
function initButterflyMascot() {
  const widget = document.getElementById('butterfly-widget');
  const speech = document.getElementById('butterfly-speech');
  if (!widget || !speech) return;

  const quotes = [
    "Hello! 🦋 Welcome to Pragathi's portfolio!",
    "Transforming complex logic into elegant code! ✨",
    "Fluttering through Web Apps & Data Structures! 💻",
    "System Status: 100% bug-free & beautiful! 🌸",
    "Hope you enjoy exploring Pragathi's work!"
  ];

  let quoteIdx = 0;

  widget.addEventListener('click', (e) => {
    quoteIdx = (quoteIdx + 1) % quotes.length;
    speech.innerHTML = quotes[quoteIdx];
    speech.classList.add('active');

    // Spawn floating butterfly particle
    spawnFloatingButterfly(e.clientX || 50, e.clientY || (window.innerHeight - 50));

    setTimeout(() => {
      speech.classList.remove('active');
    }, 3800);
  });
}

function spawnFloatingButterfly(x, y) {
  const butterfly = document.createElement('div');
  butterfly.className = 'floating-butterfly-particle';
  const symbols = ['🦋', '✨', '🌸', '💫'];
  butterfly.innerHTML = symbols[Math.floor(Math.random() * symbols.length)];
  butterfly.style.left = `${x}px`;
  butterfly.style.top = `${y}px`;
  document.body.appendChild(butterfly);

  setTimeout(() => {
    butterfly.remove();
  }, 1600);
}


