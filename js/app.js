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
      "I am highly motivated, detail-oriented, and always eager to explore modern tools and best practices in software development.",

          // ===== Projects =====
    projects_title: "My Projects",

    // ===== Skills =====
    skills_title: "My Skills",
    skills_prog_title: "Programming Skills",
    skills_prof_title: "Professional & Personal Skills",

    skill_csharp_title: "C# / .NET",
    skill_csharp_desc: "Object Oriented Programming, Windows Forms, OOP principles.",

    skill_web_title: "Web Development",
    skill_web_desc: "HTML, CSS, JavaScript, Responsive Design.",

    skill_linux_title: "Linux & Shell",
    skill_linux_desc: "Shell scripting, automation, and system tasks.",

    skill_problem_title: "Problem Solving",
    skill_problem_desc: "Strong analytical thinking and structured problem-solving.",

    skill_info_title: "Information Systems",
    skill_info_desc: "System thinking, data awareness, and process understanding.",

    skill_learn_title: "Motivation & Learning",
    skill_learn_desc: "Curiosity, continuous learning, and passion to improve.",

    // ===== Contact =====
    contact_title: "Contact Me",
    contact_name: "Name",
    contact_email: "Email",
    contact_message: "Message",
    contact_send: "Send",
    contact_success: "Your message has been sent successfully!"

  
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
      "Motivasyonu yüksek, detaylara önem veren ve yazılım geliştirmede modern araçları keşfetmeye hevesliyim.",

          // ===== Projects =====
    projects_title: "Projelerim",

    // ===== Skills =====
    skills_title: "Yeteneklerim",
    skills_prog_title: "Programlama Yetenekleri",
    skills_prof_title: "Profesyonel ve Kişisel Yetenekler",

    skill_csharp_title: "C# / .NET",
    skill_csharp_desc: "Nesne yönelimli programlama, Windows Forms, OOP prensipleri.",

    skill_web_title: "Web Geliştirme",
    skill_web_desc: "HTML, CSS, JavaScript, Responsive Tasarım.",

    skill_linux_title: "Linux & Shell",
    skill_linux_desc: "Shell script yazımı, otomasyon ve sistem görevleri.",

    skill_problem_title: "Problem Çözme",
    skill_problem_desc: "Güçlü analitik düşünme ve yapılandırılmış problem çözme.",

    skill_info_title: "Bilgi Sistemleri",
    skill_info_desc: "Sistem düşüncesi, veri farkındalığı ve süreç anlayışı.",

    skill_learn_title: "Motivasyon & Öğrenme",
    skill_learn_desc: "Merak, sürekli öğrenme ve gelişme isteği.",

    // ===== Contact =====
    contact_title: "İletişim",
    contact_name: "İsim",
    contact_email: "E-posta",
    contact_message: "Mesaj",
    contact_send: "Gönder",
    contact_success: "Mesajınız başarıyla gönderildi!"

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
  <section class="hero" id="home">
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
  <section class="about" id="about">
    <h1 data-i18n="about_title"></h1>

    <div class="about-main">
      <p data-i18n="about_p1"></p>
      <p data-i18n="about_p2"></p>
      <p data-i18n="about_p3"></p>
    </div>

    <div class="about-grid">
      <div class="about-card">
        <h3>Education</h3>
        <p>Sakarya University – Information Systems Engineering student.</p>
      </div>

      <div class="about-card">
        <h3>Interests</h3>
        <p>Web development, user-friendly interfaces, and problem solving.</p>
      </div>

      <div class="about-card">
        <h3>Goals</h3>
        <p>To build modern, efficient, and well-designed software projects.</p>
      </div>
    </div>
  </section>
`,


projects: `
  <section class="projects" id="projects">
    <h1 data-i18n="projects_title"></h1>
    <div class="projects-grid" id="projectsGrid"></div>
  </section>
`,


skills: `
<section class="skills" id="skills">
  <h1 data-i18n="skills_title"></h1>

  <h2 class="skill-title" data-i18n="skills_prog_title"></h2>
  <div class="skills-grid">

    <div class="skill-card">
      <span class="skill-icon">💻</span>
      <h3 data-i18n="skill_csharp_title"></h3>
      <p data-i18n="skill_csharp_desc"></p>
    </div>

    <div class="skill-card">
      <span class="skill-icon">🌐</span>
      <h3 data-i18n="skill_web_title"></h3>
      <p data-i18n="skill_web_desc"></p>
    </div>

    <div class="skill-card">
      <span class="skill-icon">🐧</span>
      <h3 data-i18n="skill_linux_title"></h3>
      <p data-i18n="skill_linux_desc"></p>
    </div>

  </div>

  <h2 class="skill-title" data-i18n="skills_prof_title"></h2>

  <div class="skills-grid">
    <div class="skill-card">
      <span class="skill-icon">🧠</span>
      <h3 data-i18n="skill_problem_title"></h3>
      <p data-i18n="skill_problem_desc"></p>
    </div>

    <div class="skill-card">
      <span class="skill-icon">📊</span>
      <h3 data-i18n="skill_info_title"></h3>
      <p data-i18n="skill_info_desc"></p>
    </div>

    <div class="skill-card">
      <span class="skill-icon">🚀</span>
      <h3 data-i18n="skill_learn_title"></h3>
      <p data-i18n="skill_learn_desc"></p>
    </div>
  </div>
</section>
`,


contact: `
<section id="contact">
  <h1 data-i18n="contact_title"></h1>

  <form id="contactForm">
    <input type="text" placeholder="" data-i18n="contact_name" required />
    <input type="email" placeholder="" data-i18n="contact_email" required />
    <textarea placeholder="" data-i18n="contact_message" required></textarea>
    <button type="submit" data-i18n="contact_send"></button>
  </form>

  <p id="message"></p>
</section>
`,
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
      card.className = "card project-card";

      const techList = project.technologies
        .map(t => `<span class="tech">${t}</span>`)
        .join("");

      card.innerHTML = `
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <div class="tech-list">${techList}</div>
      `;

      // افتح البوب أب مع تفاصيل هذا المشروع
      card.addEventListener("click", () => {
        openPopup(project);
      });

      grid.appendChild(card);
    });

  } catch (err) {
    console.log("Projects load error:", err);
  }
}

function openPopup(project) {
  const popup = document.getElementById("popup");
  const popupTitle = document.getElementById("popupTitle");
  const popupDesc = document.getElementById("popupDescription");
  const popupFeatures = document.getElementById("popupFeatures");
  const popupTech = document.getElementById("popupTech");

  popupTitle.textContent = project.title;

  popupDesc.textContent =
    project.fullDescription || project.description;

  popupFeatures.innerHTML = project.features
    ? project.features.map(f => `<li>${f}</li>`).join("")
    : "";

  popupTech.innerHTML = project.technologies
    .map(t => `<span class="tech">${t}</span>`)
    .join("");

  popup.classList.add("show");
} 

const popupElement = document.getElementById("popup");
const closePopupBtn = document.getElementById("closePopup");

if (closePopupBtn) {
  closePopupBtn.addEventListener("click", () => {
    popupElement.classList.remove("show");
  });
}

window.addEventListener("click", e => {
  if (e.target === popupElement) {
    popupElement.classList.remove("show");
  }
});

 


/* ================= CONTACT FORM ================= */
document.addEventListener("submit", e => {
  if (e.target.id === "contactForm") {
    e.preventDefault();
   document.getElementById("message").textContent =
      translations[currentLang].contact_success;
  }
});

document.addEventListener("submit", e => {
  if (e.target.id === "contactForm") {
    e.preventDefault();

    const name = e.target.querySelector("input[type='text']");
    const email = e.target.querySelector("input[type='email']");
    const messageBox = e.target.querySelector("textarea");
    const msg = document.getElementById("message");

    if (!name.value.trim() || !email.value.trim() || !messageBox.value.trim()) {
      msg.style.color = "red";
      msg.textContent = currentLang === "en"
        ? "Please fill all fields!"
        : "Lütfen tüm alanları doldurun!";
      return;
    }

    msg.style.color = "green";
    msg.textContent = currentLang === "en"
      ? "Your message has been sent successfully!"
      : "Mesajınız başarıyla gönderildi!";

    // Clear form
    name.value = "";
    email.value = "";
    messageBox.value = "";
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

/* ===== Scroll Reveal ===== */
function revealElements() {
  const elements = document.querySelectorAll(".reveal");
  elements.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 80) {
      el.classList.add("show");
    }
  });
}

window.addEventListener("scroll", revealElements);
