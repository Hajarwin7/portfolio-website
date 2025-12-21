/* ==============================
   SPA Portfolio - JavaScript
   ============================== */

/* ===== Main content container ===== */
const content = document.getElementById("content");

/* ===== Navigation links ===== */
const links = document.querySelectorAll(".nav-links a");
function highlightNav(page){
  links.forEach(link => {
    if(link.dataset.page === page){
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });
}
links.forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("show");
  });
});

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
   about_p1: "I am passionate about building modern, user-centered web applications and system solutions that provide real value.",
about_p2: "I enjoy exploring new technologies, improving my problem-solving skills, and continuously growing through practical projects.",
about_p3: "With strong attention to detail and motivation to learn, I aim to create reliable, intuitive, and well-designed digital experiences.",

      about_card_edu_title: "Education",
about_card_edu_text: "Sakarya University — ISE student.",

about_card_interest_title: "Interests",
about_card_interest_text: "Web development, UI/UX, problem solving, and modern software tools.",

about_card_goal_title: "Goals",
about_card_goal_text: "Build professional, efficient, well-designed systems and real projects.",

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
      "Sakarya Üniversitesi Bilişim Sistemleri Mühendisliği öğrencisiyim. Modern ve kullanıcı dostu yazılım çözümleri geliştirmeye ilgi duyuyorum.",
    home_projects_btn: "Projeleri Gör",
    home_contact_btn: "İletişime Geç",

    about_title: "Hakkımda",
   about_p1: "Modern ve kullanıcı odaklı web uygulamaları ile sistem çözümleri geliştirmeye tutkulu biriyim ve ürettiğim projelerle gerçek değer oluşturmayı önemsiyorum.",
about_p2: "Yeni teknolojiler keşfetmeyi, problem çözme becerilerimi geliştirmeyi ve pratik projelerle kendimi sürekli geliştirmeyi seviyorum.",
about_p3: "Detaylara önem veren ve öğrenmeye istekli biri olarak; güvenilir, sezgisel ve iyi tasarlanmış dijital deneyimler üretmeyi hedefliyorum.",

      about_card_edu_title: "Eğitim",
about_card_edu_text: "Sakarya Üniversitesi — Bilişim Sistemleri Mühendisliği öğrencisi.",

about_card_interest_title: "İlgi Alanları",
about_card_interest_text: "Web geliştirme, UI/UX, problem çözme ve modern yazılım araçları.",

about_card_goal_title: "Hedefler",
about_card_goal_text: "Profesyonel, verimli ve iyi tasarlanmış yazılım projeleri geliştirmek.",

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

    <div class="hero-content">
      <div>
        <h1>
          <span data-i18n="home_title"></span>
          <span id="typingName"> Hajar</span>
        </h1>

        <p data-i18n="home_desc"></p>

        <button onclick="navigateTo('projects')" data-i18n="home_projects_btn"></button>

<button class="button-pink"
        onclick="navigateTo('contact')"
        data-i18n="home_contact_btn"></button>
 </div>

      <div class="hero-image">
        <img src="assest/images/cosmos.png" alt="Cosmos Flower">
      </div>
    </div>

  </section>
`,



 about: `
<section class="about reveal" id="about">
  
  <h1 data-i18n="about_title"></h1>

  <div class="about-intro">
    <p data-i18n="about_p1"></p>
    <p data-i18n="about_p2"></p>
    <p data-i18n="about_p3"></p>
  </div>

  <div class="about-cards">
    
    <div class="about-box reveal">
      <span class="about-icon">🎓</span>
      <h3 data-i18n="about_card_edu_title"></h3>
      <p data-i18n="about_card_edu_text"></p>
    </div>

    <div class="about-box reveal">
      <span class="about-icon">💡</span>
      <h3 data-i18n="about_card_interest_title"></h3>
      <p data-i18n="about_card_interest_text"></p>
    </div>

    <div class="about-box reveal">
      <span class="about-icon">🚀</span>
      <h3 data-i18n="about_card_goal_title"></h3>
      <p data-i18n="about_card_goal_text"></p>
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

  <h2 class="skill-title reveal" data-i18n="skills_prog_title"></h2>
  <div class="skills-grid">

    <div class="skill-card reveal">
      <span class="skill-icon">💻</span>
      <h3 data-i18n="skill_csharp_title"></h3>
      <p data-i18n="skill_csharp_desc"></p>
    </div>

    <div class="skill-card reveal">
      <span class="skill-icon">🌐</span>
      <h3 data-i18n="skill_web_title"></h3>
      <p data-i18n="skill_web_desc"></p>
    </div>

    <div class="skill-card reveal">
      <span class="skill-icon">🐧</span>
      <h3 data-i18n="skill_linux_title"></h3>
      <p data-i18n="skill_linux_desc"></p>
    </div>

  </div>

  <h2 class="skill-title reveal" data-i18n="skills_prof_title"></h2>

  <div class="skills-grid">
    <div class="skill-card reveal">
      <span class="skill-icon">🧠</span>
      <h3 data-i18n="skill_problem_title"></h3>
      <p data-i18n="skill_problem_desc"></p>
    </div>

    <div class="skill-card reveal">
      <span class="skill-icon">📊</span>
      <h3 data-i18n="skill_info_title"></h3>
      <p data-i18n="skill_info_desc"></p>
    </div>

    <div class="skill-card reveal">
      <span class="skill-icon">🚀</span>
      <h3 data-i18n="skill_learn_title"></h3>
      <p data-i18n="skill_learn_desc"></p>
    </div>
  </div>
</section>
`,


contact: `
<section class="contact-sec" id="contact">

  <h1 data-i18n="contact_title"></h1>

  <div class="contact-card reveal">

  <form id="contactForm">

  <div class="contact-row">
    <input id="name" type="text" placeholder="Your Name" required>

    <input id="email" type="email" placeholder="Your Email" required>
  </div>

  <textarea id="messageBox" rows="5" placeholder="Write your message here..." required></textarea>

  <button type="submit" class="contact-btn">
    Send
  </button>

</form>

<p id="message"></p>

  </div>

</section>
`,
};

/* ================= LOAD PAGE ================= */
function loadPage(page) {
  highlightNav(page);
  const html = pages[page] || pages.home;
  content.innerHTML = html;

  translatePage();

  setTimeout(() => {
  document.querySelectorAll(".reveal").forEach(el => el.classList.remove("show"));
  revealElements();
}, 200);


  function typeEffect(text, elementId, speed = 170) {
  const el = document.getElementById(elementId);
  if (!el) return;

  el.textContent = "";
  let i = 0;

  const typing = setInterval(() => {
    el.textContent += text.charAt(i);
    i++;
    if (i === text.length) clearInterval(typing);
  }, speed);
}
if (page === "home") {
  typeEffect("Hajar Mohammed", "typingName");
}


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

/* ================= HASH CHANGE ================= */
window.addEventListener("hashchange", () => {
  console.log("Hash changed:", window.location.hash);
  const page = window.location.hash.replace("#", "") || "home";
  loadPage(page);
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

  const title = project.title[currentLang];
  const desc = project.description[currentLang];

  const techList = project.technologies
    .map(t => `<span class="tech">${t}</span>`)
    .join("");

 card.innerHTML = `
  <div class="project-content">
      <h3>${title}</h3>
      <p>${desc}</p>
      <div class="tech-list">${techList}</div>
  </div>

  <div class="card-arrow">➜</div>
`;

  card.addEventListener("click", () => openPopup(project));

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

  popupTitle.textContent = project.title[currentLang];

popupDesc.textContent =
  (project.fullDescription && project.fullDescription[currentLang])
  || project.description[currentLang];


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

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const messageBox = document.getElementById("messageBox").value.trim();
    const msg = document.getElementById("message");

    if (!name || !email || !messageBox) {
      msg.style.color = "red";
      msg.textContent =
        currentLang === "en"
          ? "Please fill in all fields!"
          : "Lütfen tüm alanları doldurun!";
      return;
    }

    msg.style.color = "green";
    msg.textContent =
      currentLang === "en"
        ? "Your message has been sent successfully!"
        : "Mesajınız başarıyla gönderildi!";

    
    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("messageBox").value = "";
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

  // if currently on projects page → reload JSON in selected language
  if (window.location.hash.includes("projects")) {
    loadProjects();
  }
});

function navigateTo(page){
  window.location.hash = page;
  highlightNav(page);
  loadPage(page);
}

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

/* ================= SERVICE WORKER (sw.js) ================= */
if ("serviceWorker" in navigator) {
  navigator.serviceWorker
    .register("sw.js")
    .then(() => console.log("Service Worker Registered"))
    .catch(err => console.log("SW Error:", err));
}
