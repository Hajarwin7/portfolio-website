/* ==============================
   SPA Portfolio - JavaScript
   ============================== */

/* ===== Main content container ===== */
const content = document.getElementById("content");

/* ===== Navigation links ===== */
const links = document.querySelectorAll(".nav-links a");

/* ================= TRANSLATION SYSTEM ================= */
let currentLang = localStorage.getItem("language") || "en";

const translations = {
  en: {
    nav_home: "Home",
    nav_about: "About",
    nav_projects: "Projects",
    nav_skills: "Skills",
    nav_contact: "Contact",

    home_title: "Hello, I'm",
    home_desc:
      "An Information Systems Engineering student at Sakarya University, passionate about building modern, efficient, and user-friendly web solutions.",
    home_projects_btn: "View Projects",
    home_contact_btn: "Contact Me",

    about_title: "About Me",
    about_p1:
      "I am an Information Systems Engineering student at Sakarya University with a strong interest in web development and system design.",
    about_p2:
      "I enjoy learning new technologies, improving my problem-solving skills, and turning ideas into functional digital solutions.",
    about_p3:
      "I am highly motivated, detail-oriented, and always eager to explore modern tools and best practices in software development."
  },

  tr: {
    nav_home: "Ana Sayfa",
    nav_about: "Hakkımda",
    nav_projects: "Projeler",
    nav_skills: "Yetenekler",
    nav_contact: "İletişim",

    home_title: "Merhaba, Ben",
    home_desc:
      "Sakarya Üniversitesi Bilgi Sistemleri Mühendisliği öğrencisiyim. Modern ve kullanıcı dostu yazılım çözümleri geliştirmeye ilgi duyuyorum.",
    home_projects_btn: "Projeleri Gör",
    home_contact_btn: "İletişime Geç",

    about_title: "Hakkımda",
    about_p1:
      "Sakarya Üniversitesi Bilgi Sistemleri Mühendisliği öğrencisiyim ve web geliştirme ile sistem tasarımına ilgi duyuyorum.",
    about_p2:
      "Yeni teknolojiler öğrenmeyi, problem çözme becerilerimi geliştirmeyi ve fikirleri dijital çözümlere dönüştürmeyi seviyorum.",
    about_p3:
      "Motivasyonu yüksek, detaylara önem veren ve yazılım geliştirmede modern araçları keşfetmeye hevesliyim."
  }
};

function translatePage() {
  const elements = document.querySelectorAll("[data-i18n]");
  elements.forEach(el => {
    const key = el.dataset.i18n;
    el.textContent = translations[currentLang][key];
  });
}

/* ====================== PAGES ====================== */
const pages = {
  home: `
  <section class="hero">
    <h1>
      <span data-i18n="home_title"></span>
      <span> Hajar</span>
    </h1>

    <p data-i18n="home_desc"></p>

    <button onclick="location.hash='projects'" data-i18n="home_projects_btn"></button>

    <button class="button-pink" onclick="location.hash='contact'"
      data-i18n="home_contact_btn"></button>
  </section>
  `,

  about: `
  <section class="about">
    <h1 data-i18n="about_title"></h1>
    <p data-i18n="about_p1"></p>
    <p data-i18n="about_p2"></p>
    <p data-i18n="about_p3"></p>
  </section>
  `,

  projects: `
    <section class="projects">
      <h1>My Projects</h1>
      <div class="projects-grid" id="projectsGrid"></div>
    </section>
  `,

skills: `
<section class="skills">
  <h1>My Skills</h1>

  <h2 class="skill-title">Programming Skills</h2>
  <div class="skills-grid">
    
    <div class="skill-card">
      <span class="skill-icon">💻</span>
      <h3>C# / .NET</h3>
      <p>Object Oriented Programming, Windows Forms, OOP principles.</p>
    </div>

    <div class="skill-card">
      <span class="skill-icon">🌐</span>
      <h3>Web Development</h3>
      <p>HTML, CSS, JavaScript, Responsive Design.</p>
    </div>

    <div class="skill-card">
      <span class="skill-icon">🐧</span>
      <h3>Linux & Shell</h3>
      <p>Shell scripting, automation, system tasks.</p>
    </div>

  </div>

  <h2 class="skill-title">Professional & Personal Skills</h2>
  <div class="skills-grid">

    <div class="skill-card">
      <span class="skill-icon">🧠</span>
      <h3>Problem Solving</h3>
      <p>Strong analytical thinking and structured problem-solving.</p>
    </div>

    <div class="skill-card">
      <span class="skill-icon">📊</span>
      <h3>Information Systems</h3>
      <p>System thinking, data awareness, process understanding.</p>
    </div>

    <div class="skill-card">
      <span class="skill-icon">🚀</span>
      <h3>Motivation & Learning</h3>
      <p>Curiosity, continuous learning, passion to improve.</p>
    </div>

  </div>
</section>
`,

  contact: `
  <section>
    <h1>Contact Me</h1>
    <form id="contactForm">
      <input type="text" placeholder="Name" required />
      <input type="email" placeholder="Email" required />
      <textarea placeholder="Message" required></textarea>
      <button type="submit">Send</button>
    </form>
    <p id="message"></p>
  </section>
  `
};

/* ================= LOAD PAGE ================= */
function loadPage(page) {
  const html = pages[page] || pages.home;
  content.innerHTML = html;

  translatePage();

  if (page === "projects") {
    loadProjects();
  }

  content.classList.remove("fade");
  void content.offsetWidth;
  content.classList.add("fade");
}

/* ================= NAVIGATION ================= */
links.forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    const page = link.dataset.page;
    window.location.hash = page;
    loadPage(page);
  });
});

/* ================= INITIAL LOAD ================= */
window.addEventListener("load", () => {
  // Restore language
  currentLang = localStorage.getItem("language") || "en";
  langBtn.textContent = currentLang === "en" ? "TR" : "EN";

  // Restore theme
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark") document.body.classList.add("dark");

  const page = window.location.hash.replace("#", "") || "home";
  loadPage(page);
});

/* ================= HAMBURGER ================= */
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

/* ================= PROJECTS JSON ================= */
async function loadProjects() {
  try {
    const res = await fetch("projects.json");
    const projects = await res.json();

    const grid = document.getElementById("projectsGrid");
    grid.innerHTML = "";

    projects.forEach(project => {
      const card = document.createElement("div");
      card.className = "card";

      const techList = project.technologies
        .map(t => `<span class="tech">${t}</span>`)
        .join("");

      card.innerHTML = `
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <div class="tech-list">${techList}</div>
      `;
      grid.appendChild(card);
    });

  } catch (err) {
    console.log("Projects load error:", err);
  }
}

/* ================= CONTACT FORM ================= */
document.addEventListener("submit", e => {
  if (e.target.id === "contactForm") {
    e.preventDefault();
    document.getElementById("message").textContent =
      "Your message has been sent successfully!";
  }
});

/* ================= THEME TOGGLE ================= */
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  const isDark = document.body.classList.contains("dark");
  localStorage.setItem("theme", isDark ? "dark" : "light");
});


/* ================= LANGUAGE SWITCH ================= */
const langBtn = document.getElementById("langBtn");

langBtn.addEventListener("click", () => {
  currentLang = currentLang === "en" ? "tr" : "en";
  localStorage.setItem("language", currentLang);
  langBtn.textContent = currentLang === "en" ? "TR" : "EN";
  translatePage();
});
