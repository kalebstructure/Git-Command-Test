const ADMIN_CODE_KEY = 'tesfa_admin_code';
const ADMIN_LOCK_KEY = 'tesfa_admin_unlocked';
const DEFAULT_ADMIN_CODE = 'Tesfa@0986';

const initialData = {
  name: 'Tesfatsion Degu Abide',
  title: 'Civil Engineer | Highway Design Engineer',
  location: 'Addis Ababa, Ethiopia',
  email: 'tesfatsiondegugmail.com',
  phone: '+251 911 720932',
  phone2: '+251 916 754025',
  profileImage:
    'https://zsec3.netlify.app/images/Tesfatsion%20Degu.jpg',
  bio:
    'Civil Engineer with strong design, supervision, and project delivery experience in highway, telecom infrastructure, and site engineering.',
  links: {
    facebook: 'https://www.facebook.com/profile.php?id=61574434667686',
    youtube: 'http://www.youtube.com/@waxtech09',
    portfolio: 'https://kalebstructure.github.io/portfolio/'
  },
  about: [
    'Experienced in road design, site supervision, quantity surveying, and infrastructure delivery.',
    'Focused on quality, safety, productivity, and professional project coordination.'
  ],
  projects: [
    {
      title: 'Durbete – Kunzila – Gelago – Metema Lot 1',
      type: 'Highway Design',
      detail: 'Plan/profile drawings, alignment review, optimization, and earthwork estimation.'
    },
    {
      title: 'Safaricom Ethiopia Network Expansion',
      type: 'Telecom Civil Works',
      detail: 'Site supervision for tower installation, greenfield rooftop RDU and civil works.'
    }
  ],
  experience: [
    {
      role: 'Junior Laboratory Technician',
      period: 'Feb 2021 - Sep 2021',
      org: 'FAL General Contractor plc',
      detail: 'Sampling material, recording data, and preparing laboratory test reports.'
    },
    {
      role: 'Junior Highway Engineer',
      period: 'Sep 2021 - Jun 2022',
      org: 'China Railway Seventh Group Ethiopia with DNH Engineering plc',
      detail: 'Plan/profile drawings, cross sections, culvert drawings, and quantity survey.'
    },
    {
      role: 'Civil Work Site Engineer',
      period: 'Jun 2022 - Apr 2023',
      org: 'ADIU Communication Service plc',
      detail: 'Telecom site supervision and civil works for tower installation.'
    },
    {
      role: 'Highway Design Engineer',
      period: 'Apr 2023 - Present',
      org: 'Zhejiang Communications Construction Group Co., Ltd',
      detail: 'Design optimization, realignment review, drawing production, and cost estimation.'
    }
  ],
  research: [
    {
      title: 'Road Design and Earthwork Optimization',
      detail: 'Practical highway design experience with alignment refinement and quantity control.'
    },
    {
      title: 'Telecom Infrastructure Civil Works',
      detail: 'Experience supporting telecom tower foundations and site execution.'
    }
  ],
  personal: [
    { label: 'Nationality', value: 'Ethiopian' },
    { label: 'Languages', value: 'Amharic, Hadiyisa, English' },
    { label: 'Hobbies', value: 'Music, reading, internet browsing, volunteering' }
  ],
  gallery: [
    {
      src: 'https://zsec3.netlify.app/images/Tesfatsion%20Degu.jpg',
      alt: 'Tesfatsion Degu portrait'
    }
  ],
  skills: ['ETABS', 'SAP', 'SAFE', 'STAAD Pro', 'Civil 3D', 'InfraWorks', 'Revit', 'Archicad', 'Prota Structure', 'Quantity Surveying']
};

const stored = JSON.parse(localStorage.getItem('portfolio_data') || 'null');
let data = stored || initialData;
let current = 'home';

const app = document.getElementById('app');

function escapeHTML(v) {
  return String(v).replace(/[&<>"']/g, m => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[m]));
}

function saveData() {
  localStorage.setItem('portfolio_data', JSON.stringify(data));
}

function isUnlocked() {
  return localStorage.getItem(ADMIN_LOCK_KEY) === 'true';
}

function lockAdmin() {
  localStorage.removeItem(ADMIN_LOCK_KEY);
}

function setSection(section) {
  current = section;
  render();
}

function headerNav() {
  return `
    <nav class="section-nav" aria-label="Site sections">
      ${[
        ['home', 'Home'],
        ['about', 'About'],
        ['projects', 'Projects'],
        ['experience', 'Experience'],
        ['research', 'Research'],
        ['personal', 'Personal'],
        ['gallery', 'Gallery'],
        ['contact', 'Contact'],
        ['admin', 'Admin'],
        ['application Letter', 'Application Letter']

      ].map(([key, label]) => `
        <button class="btn" data-nav="${key}" aria-current="${current === key ? 'page' : 'false'}">${label}</button>
      `).join('')}
    </nav>
  `;
}

function publicView() {
  return `
  <div class="shell">
    <aside class="sidebar">
      <div class="brand">
        <img class="avatar" src="${escapeHTML(data.profileImage)}" alt="${escapeHTML(data.name)} portrait" />
        <div>
          <strong>${escapeHTML(data.name)}</strong><br />
          <span class="muted">${escapeHTML(data.title)}</span>
        </div>
      </div>
      <p class="muted small">${escapeHTML(data.location)}</p>
      ${headerNav()}
      <hr />
      <div class="notice small">
        <strong>Contact</strong><br />
        ${escapeHTML(data.phone)}<br />
        ${escapeHTML(data.phone2)}<br />
        ${escapeHTML(data.email)}
      </div>
    </aside>

    <main id="mainContent" class="main">
      <section class="panel hero">
        <div>
          <span class="badge">Professional Portfolio</span>
          <h1>${escapeHTML(data.name)}</h1>
          <p>${escapeHTML(data.bio)}</p>
          <div class="toolbar">
            <a class="btn" href="${escapeHTML(data.links.portfolio)}" target="_blank" rel="noreferrer">Portfolio</a>
            <a class="btn" href="${escapeHTML(data.links.facebook)}" target="_blank" rel="noreferrer">Facebook</a>
            <a class="btn" href="${escapeHTML(data.links.youtube)}" target="_blank" rel="noreferrer">YouTube</a>
          </div>
        </div>
        <img class="avatar" style="width:100%;height:360px;border-radius:24px" src="${escapeHTML(data.profileImage)}" alt="${escapeHTML(data.name)} profile photo" />
      </section>

      <section id="about" class="panel">
        <h2>About</h2>
        <div class="grid cards">
          ${data.about.map(item => `<article class="item">${escapeHTML(item)}</article>`).join('')}
        </div>
      </section>

      <section id="projects" class="panel">
        <h2>Projects</h2>
        <div class="grid cards">
          ${data.projects.map(p => `
            <article class="item">
              <span class="pill">${escapeHTML(p.type)}</span>
              <h3>${escapeHTML(p.title)}</h3>
              <p>${escapeHTML(p.detail)}</p>
            </article>
          `).join('')}
        </div>
      </section>

      <section id="experience" class="panel">
        <h2>Experience</h2>
        <div class="list">
          ${data.experience.map(x => `
            <article class="item">
              <strong>${escapeHTML(x.role)}</strong>
              <div class="muted">${escapeHTML(x.period)} · ${escapeHTML(x.org)}</div>
              <p>${escapeHTML(x.detail)}</p>
            </article>
          `).join('')}
        </div>
      </section>

      <section id="research" class="panel">
        <h2>Research</h2>
        <div class="grid cards">
          ${data.research.map(r => `
            <article class="item">
              <h3>${escapeHTML(r.title)}</h3>
              <p>${escapeHTML(r.detail)}</p>
            </article>
          `).join('')}
        </div>
      </section>

      <section id="personal" class="panel">
        <h2>Personal</h2>
        <div class="grid cards">
          ${data.personal.map(p => `
            <article class="item">
              <strong>${escapeHTML(p.label)}</strong>
              <p>${escapeHTML(p.value)}</p>
            </article>
          `).join('')}
        </div>
      </section>

      <section id="gallery" class="panel">
        <h2>Gallery</h2>
        <div class="gallery">
          ${data.gallery.map(g => `
            <figure>
              <img src="${escapeHTML(g.src)}" alt="${escapeHTML(g.alt)}" />
              <figcaption>${escapeHTML(g.alt)}</figcaption>
            </figure>
          `).join('')}
        </div>
      </section>

      <section class="panel">
        <h2>Skills</h2>
        <div class="toolbar">
          ${data.skills.map(s => `<span class="badge">${escapeHTML(s)}</span>`).join('')}
        </div>
      </section>

      <section id="contact" class="panel">
        <h2>Contact</h2>
        <p>
          ${escapeHTML(data.location)}<br />
          ${escapeHTML(data.phone)}<br />
          ${escapeHTML(data.phone2)}<br />
          ${escapeHTML(data.email)}
        </p>
      </section>
    </main>
  </div>`;
}

function adminLoginView() {
  return `
  <div class="shell">
    <aside class="sidebar">
      <div class="brand">
        <img class="avatar" src="${escapeHTML(data.profileImage)}" alt="${escapeHTML(data.name)} portrait" />
        <div>
          <strong>Admin Access</strong><br />
          <span class="muted">Protected Area</span>
        </div>
      </div>
      ${headerNav()}
      <hr />
      <div class="notice small danger">
        Admin access is protected by code.
      </div>
    </aside>

    <main id="mainContent" class="main">
      <section class="panel">
        <h1>Admin Login</h1>
        <p class="helper">Enter the admin code to access the dashboard.</p>
        <form id="loginForm" class="form">
          <label for="adminCode">Admin code
            <input id="adminCode" name="adminCode" type="password" required autocomplete="current-password" />
          </label>
          <button class="btn" type="submit">Unlock Admin</button>
        </form>
      </section>
    </main>
  </div>`;
}

function adminDashboardView() {
  return `
  <div class="shell">
    <aside class="sidebar">
      <div class="brand">
        <img class="avatar" src="${escapeHTML(data.profileImage)}" alt="${escapeHTML(data.name)} portrait" />
        <div>
          <strong>Admin Dashboard</strong><br />
          <span class="muted">Content Manager</span>
        </div>
      </div>
      ${headerNav()}
      <button class="btn" id="logoutBtn" style="margin-top:14px">Lock Admin</button>
      <p class="muted small">Update content, image, gallery, and admin code without changing source code.</p>
    </aside>

    <main id="mainContent" class="main">
      <section class="panel">
        <h1>Dashboard</h1>
        <p class="helper">All forms are keyboard-friendly and labeled for accessibility.</p>
      </section>

      <section class="panel">
        <h2>Change Admin Code</h2>
        <form id="codeForm" class="form">
          <label for="currentCode">Current admin code
            <input id="currentCode" name="currentCode" type="password" required />
          </label>
          <label for="newCode">New admin code
            <input id="newCode" name="newCode" type="password" required />
          </label>
          <label for="confirmCode">Confirm new code
            <input id="confirmCode" name="confirmCode" type="password" required />
          </label>
          <button class="btn" type="submit">Update Admin Code</button>
        </form>
      </section>

      <section class="panel">
        <h2>Profile</h2>
        <form id="profileForm" class="form">
          <div class="two">
            <label for="name">Name
              <input id="name" name="name" value="${escapeHTML(data.name)}" required />
            </label>
            <label for="title">Title
              <input id="title" name="title" value="${escapeHTML(data.title)}" required />
            </label>
          </div>

          <div class="two">
            <label for="location">Location
              <input id="location" name="location" value="${escapeHTML(data.location)}" required />
            </label>
            <label for="email">Email
              <input id="email" name="email" value="${escapeHTML(data.email)}" required />
            </label>
          </div>

          <div class="two">
            <label for="phone">Phone 1
              <input id="phone" name="phone" value="${escapeHTML(data.phone)}" required />
            </label>
            <label for="phone2">Phone 2
              <input id="phone2" name="phone2" value="${escapeHTML(data.phone2)}" required />
            </label>
          </div>

          <label for="bio">Bio
            <textarea id="bio" name="bio" rows="4" required>${escapeHTML(data.bio)}</textarea>
          </label>

          <label for="profileImage">Profile image URL
            <input id="profileImage" name="profileImage" value="${escapeHTML(data.profileImage)}" />
          </label>

          <label for="profileFile">Upload profile image file
            <input id="profileFile" name="profileFile" type="file" accept="image/*,.jpg,.jpeg,.png,.webp,.gif,.avif,.svg" />
          </label>

          <button class="btn" type="submit">Save Profile</button>
        </form>
      </section>

      <section class="panel">
        <h2>Links</h2>
        <form id="linksForm" class="form">
          <label for="facebook">Facebook
            <input id="facebook" name="facebook" value="${escapeHTML(data.links.facebook)}" />
          </label>
          <label for="youtube">YouTube
            <input id="youtube" name="youtube" value="${escapeHTML(data.links.youtube)}" />
          </label>
          <label for="portfolio">Portfolio
            <input id="portfolio" name="portfolio" value="${escapeHTML(data.links.portfolio)}" />
          </label>
          <button class="btn" type="submit">Save Links</button>
        </form>
      </section>

      <section class="panel">
        <h2>Projects</h2>
        <form id="projectForm" class="form">
          <div class="two">
            <label for="projectTitle">Project title
              <input id="projectTitle" name="projectTitle" required />
            </label>
            <label for="projectType">Project type
              <input id="projectType" name="projectType" required />
            </label>
          </div>
          <label for="projectDetail">Project detail
            <textarea id="projectDetail" name="projectDetail" rows="3" required></textarea>
          </label>
          <button class="btn" type="submit">Add Project</button>
        </form>
        <div class="list" style="margin-top:16px">
          ${data.projects.map((p, i) => `
            <article class="item">
              <strong>${escapeHTML(p.title)}</strong>
              <div class="muted">${escapeHTML(p.type)}</div>
              <p>${escapeHTML(p.detail)}</p>
              <button class="btn" data-del-project="${i}">Delete</button>
            </article>
          `).join('')}
        </div>
      </section>

      <section class="panel">
        <h2>Experience</h2>
        <form id="expForm" class="form">
          <div class="two">
            <label for="expRole">Role
              <input id="expRole" name="expRole" required />
            </label>
            <label for="expPeriod">Period
              <input id="expPeriod" name="expPeriod" required />
            </label>
          </div>
          <label for="expOrg">Organization
            <input id="expOrg" name="expOrg" required />
          </label>
          <label for="expDetail">Detail
            <textarea id="expDetail" name="expDetail" rows="3" required></textarea>
          </label>
          <button class="btn" type="submit">Add Experience</button>
        </form>
        <div class="list" style="margin-top:16px">
          ${data.experience.map((x, i) => `
            <article class="item">
              <strong>${escapeHTML(x.role)}</strong>
              <div class="muted">${escapeHTML(x.period)} · ${escapeHTML(x.org)}</div>
              <p>${escapeHTML(x.detail)}</p>
              <button class="btn" data-del-exp="${i}">Delete</button>
            </article>
          `).join('')}
        </div>
      </section>

      <section class="panel">
        <h2>Research</h2>
        <form id="researchForm" class="form">
          <label for="researchTitle">Research title
            <input id="researchTitle" name="researchTitle" required />
          </label>
          <label for="researchDetail">Research detail
            <textarea id="researchDetail" name="researchDetail" rows="3" required></textarea>
          </label>
          <button class="btn" type="submit">Add Research</button>
        </form>
        <div class="list" style="margin-top:16px">
          ${data.research.map((r, i) => `
            <article class="item">
              <strong>${escapeHTML(r.title)}</strong>
              <p>${escapeHTML(r.detail)}</p>
              <button class="btn" data-del-research="${i}">Delete</button>
            </article>
          `).join('')}
        </div>
      </section>

      <section class="panel">
        <h2>Personal</h2>
        <form id="personalForm" class="form">
          <div class="two">
            <label for="personalLabel">Label
              <input id="personalLabel" name="personalLabel" required />
            </label>
            <label for="personalValue">Value
              <input id="personalValue" name="personalValue" required />
            </label>
          </div>
          <button class="btn" type="submit">Add Personal Item</button>
        </form>
        <div class="list" style="margin-top:16px">
          ${data.personal.map((p, i) => `
            <article class="item">
              <strong>${escapeHTML(p.label)}</strong>
              <p>${escapeHTML(p.value)}</p>
              <button class="btn" data-del-personal="${i}">Delete</button>
            </article>
          `).join('')}
        </div>
      </section>

      <section class="panel">
        <h2>Gallery</h2>
        <form id="galleryForm" class="form">
          <div class="two">
            <label for="galleryUrl">Image URL
              <input id="galleryUrl" name="galleryUrl" placeholder="https://..." />
            </label>
            <label for="galleryAlt">Alt text
              <input id="galleryAlt" name="galleryAlt" placeholder="Describe the image" />
            </label>
          </div>
          <label for="galleryFile">Upload gallery image file
            <input id="galleryFile" name="galleryFile" type="file" accept="image/*,.jpg,.jpeg,.png,.webp,.gif,.avif,.svg" />
          </label>
          <button class="btn" type="submit">Add Gallery Image</button>
        </form>
        <div class="gallery" style="margin-top:16px">
          ${data.gallery.map((g, i) => `
            <figure>
              <img src="${escapeHTML(g.src)}" alt="${escapeHTML(g.alt)}" />
              <figcaption>
                ${escapeHTML(g.alt)}
                <div style="margin-top:8px"><button class="btn" data-del-gallery="${i}">Delete</button></div>
              </figcaption>
            </figure>
          `).join('')}
        </div>
      </section>

      <section class="panel">
        <h2>Skills</h2>
        <form id="skillForm" class="form">
          <label for="skill">Add skill
            <input id="skill" name="skill" placeholder="WCAG" required />
          </label>
          <button class="btn" type="submit">Add Skill</button>
        </form>
        <div class="toolbar" style="margin-top:16px">
          ${data.skills.map((s, i) => `
            <span class="badge">
              ${escapeHTML(s)}
              <button class="btn" data-del-skill="${i}" style="padding:4px 8px">x</button>
            </span>
          `).join('')}
        </div>
      </section>
    </main>
  </div>`;
}

function arrayBufferToBase64(buffer) {
  let binary = '';
  const bytes = new Uint8Array(buffer);
  const len = bytes.byteLength;
  for (let i = 0; i < len; i++) binary += String.fromCharCode(bytes[i]);
  return btoa(binary);
}

async function fileToDataURL(file) {
  const buf = await file.arrayBuffer();
  return `data:${file.type};base64,${arrayBufferToBase64(buf)}`;
}

function bindPublicNav() {
  document.querySelectorAll('[data-nav]').forEach(btn => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-nav');
      if (key === 'admin') {
        current = 'admin';
        render();
      } else {
        setSection(key);
        setTimeout(() => {
          const target = document.getElementById(key);
          if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 0);
      }
    });
  });
}

function bindLogin() {
  const form = document.getElementById('loginForm');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const code = form.adminCode.value.trim();
    const storedCode = localStorage.getItem(ADMIN_CODE_KEY) || DEFAULT_ADMIN_CODE;
    if (code === storedCode) {
      localStorage.setItem(ADMIN_LOCK_KEY, 'true');
      current = 'admin';
      render();
    } else {
      alert('Invalid admin code.');
    }
  });
}

function bindAdmin() {
  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      lockAdmin();
      current = 'home';
      render();
    });
  }

  const codeForm = document.getElementById('codeForm');
  if (codeForm) {
    codeForm.addEventListener('submit', e => {
      e.preventDefault();
      const currentCode = codeForm.currentCode.value.trim();
      const newCode = codeForm.newCode.value.trim();
      const confirmCode = codeForm.confirmCode.value.trim();
      const storedCode = localStorage.getItem(ADMIN_CODE_KEY) || DEFAULT_ADMIN_CODE;

      if (currentCode !== storedCode) {
        alert('Current admin code is incorrect.');
        return;
      }
      if (!newCode || newCode !== confirmCode) {
        alert('New code and confirm code must match.');
        return;
      }
      localStorage.setItem(ADMIN_CODE_KEY, newCode);
      alert('Admin code updated.');
      codeForm.reset();
    });
  }

  const profileForm = document.getElementById('profileForm');
  if (profileForm) {
    profileForm.addEventListener('submit', async e => {
      e.preventDefault();
      const fd = new FormData(profileForm);
      let image = String(fd.get('profileImage') || '').trim();

      const file = profileForm.profileFile.files[0];
      if (file) image = await fileToDataURL(file);

      data = {
        ...data,
        name: fd.get('name'),
        title: fd.get('title'),
        location: fd.get('location'),
        email: fd.get('email'),
        phone: fd.get('phone'),
        phone2: fd.get('phone2'),
        bio: fd.get('bio'),
        profileImage: image || data.profileImage
      };
      saveData();
      render();
    });
  }

  const linksForm = document.getElementById('linksForm');
  if (linksForm) {
    linksForm.addEventListener('submit', e => {
      e.preventDefault();
      const fd = new FormData(linksForm);
      data.links = {
        facebook: fd.get('facebook'),
        youtube: fd.get('youtube'),
        portfolio: fd.get('portfolio')
      };
      saveData();
      render();
    });
  }

  const projectForm = document.getElementById('projectForm');
  if (projectForm) {
    projectForm.addEventListener('submit', e => {
      e.preventDefault();
      const fd = new FormData(projectForm);
      data.projects.unshift({
        title: fd.get('projectTitle'),
        type: fd.get('projectType'),
        detail: fd.get('projectDetail')
      });
      projectForm.reset();
      saveData();
      render();
    });
  }

  const expForm = document.getElementById('expForm');
  if (expForm) {
    expForm.addEventListener('submit', e => {
      e.preventDefault();
      const fd = new FormData(expForm);
      data.experience.unshift({
        role: fd.get('expRole'),
        period: fd.get('expPeriod'),
        org: fd.get('expOrg'),
        detail: fd.get('expDetail')
      });
      expForm.reset();
      saveData();
      render();
    });
  }

  const researchForm = document.getElementById('researchForm');
  if (researchForm) {
    researchForm.addEventListener('submit', e => {
      e.preventDefault();
      const fd = new FormData(researchForm);
      data.research.unshift({
        title: fd.get('researchTitle'),
        detail: fd.get('researchDetail')
      });
      researchForm.reset();
      saveData();
      render();
    });
  }

  const personalForm = document.getElementById('personalForm');
  if (personalForm) {
    personalForm.addEventListener('submit', e => {
      e.preventDefault();
      const fd = new FormData(personalForm);
      data.personal.unshift({
        label: fd.get('personalLabel'),
        value: fd.get('personalValue')
      });
      personalForm.reset();
      saveData();
      render();
    });
  }

  const galleryForm = document.getElementById('galleryForm');
  if (galleryForm) {
    galleryForm.addEventListener('submit', async e => {
      e.preventDefault();
      const fd = new FormData(galleryForm);
      let src = String(fd.get('galleryUrl') || '').trim();
      const alt = String(fd.get('galleryAlt') || '').trim() || 'Gallery image';

      const file = galleryForm.galleryFile.files[0];
      if (file) src = await fileToDataURL(file);

      if (!src) {
        alert('Add an image URL or upload a file.');
        return;
      }

      data.gallery.unshift({ src, alt });
      galleryForm.reset();
      saveData();
      render();
    });
  }

  const skillForm = document.getElementById('skillForm');
  if (skillForm) {
    skillForm.addEventListener('submit', e => {
      e.preventDefault();
      const fd = new FormData(skillForm);
      const skill = String(fd.get('skill') || '').trim();
      if (!skill) return;
      data.skills.unshift(skill);
      skillForm.reset();
      saveData();
      render();
    });
  }

  document.querySelectorAll('[data-del-project]').forEach(btn => {
    btn.addEventListener('click', () => {
      data.projects.splice(Number(btn.dataset.delProject), 1);
      saveData();
      render();
    });
  });

  document.querySelectorAll('[data-del-exp]').forEach(btn => {
    btn.addEventListener('click', () => {
      data.experience.splice(Number(btn.dataset.delExp), 1);
      saveData();
      render();
    });
  });

  document.querySelectorAll('[data-del-research]').forEach(btn => {
    btn.addEventListener('click', () => {
      data.research.splice(Number(btn.dataset.delResearch), 1);
      saveData();
      render();
    });
  });

  document.querySelectorAll('[data-del-personal]').forEach(btn => {
    btn.addEventListener('click', () => {
      data.personal.splice(Number(btn.dataset.delPersonal), 1);
      saveData();
      render();
    });
  });

  document.querySelectorAll('[data-del-gallery]').forEach(btn => {
    btn.addEventListener('click', () => {
      data.gallery.splice(Number(btn.dataset.delGallery), 1);
      saveData();
      render();
    });
  });

  document.querySelectorAll('[data-del-skill]').forEach(btn => {
    btn.addEventListener('click', () => {
      data.skills.splice(Number(btn.dataset.delSkill), 1);
      saveData();
      render();
    });
  });
}

function render() {
  const unlocked = isUnlocked();
  if (current === 'admin' && !unlocked) {
    app.innerHTML = adminLoginView();
    bindPublicNav();
    bindLogin();
    return;
  }

  if (current === 'admin' && unlocked) {
    app.innerHTML = adminDashboardView();
    bindPublicNav();
    bindAdmin();
    return;
  }

  app.innerHTML = publicView();
  bindPublicNav();
}

render();