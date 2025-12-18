/* ==============================
   SPA Portfolio - JavaScript
   Author: Student
   ============================== */

/* ===== Main content container ===== */
const content = document.getElementById("content");

/* ===== Navigation links ===== */
const links = document.querySelectorAll(".nav-links a");


/* ===== Pages content (SPA) ===== */
const pages = {
  home: `
    <section class="hero">
      <h1>Hello, I'm <span>Hajar</span></h1>
<p>
  An Information Systems Engineering student at Sakarya University,
  passionate about building modern, efficient, and user-friendly web solutions.
</p>

      <button onclick="location.hash='projects'">View Projects</button>
      <button class="button-pink" onclick="location.hash='contact'">
        Contact Me
      </button>
    </section>
  `,

  about: `
    <section>
     <section>
  <h1>About Me</h1>
  <p>
    I am an Information Systems Engineering student at Sakarya University
    with a strong interest in web development and system design.
  </p>

  <p>
    I enjoy learning new technologies, improving my problem-solving skills,
    and turning ideas into functional digital solutions.
  </p>

  <p>
    I am highly motivated, detail-oriented, and always eager to explore
    modern tools and best practices in software development.
  </p>
</section>

    </section>
  `,

  projects: `
    <section class="projects">
      <h1>My Projects</h1>
      <div class="projects-grid" id="projectsGrid">
        <!-- Projects will be loaded here dynamically -->
      </div>
    </section>
  `,

 skills: `
  <section class="skills">
    <h1>My Skills</h1>

    <div class="skills-grid">
      <div class="skill-card">
        <span class="skill-icon">💻</span>
        <h3>Software & Systems</h3>
        <p>Information systems analysis, software fundamentals, and system thinking.</p>
      </div>

      <div class="skill-card">
        <span class="skill-icon">🧠</span>
        <h3>Problem Solving</h3>
        <p>Analytical thinking and structured problem-solving approaches.</p>
      </div>

      <div class="skill-card">
        <span class="skill-icon">🌐</span>
        <h3>Web Fundamentals</h3>
        <p>HTML5, CSS3, responsive design, and basic front-end development.</p>
      </div>

      <div class="skill-card">
        <span class="skill-icon">⚙️</span>
        <h3>JavaScript</h3>
        <p>DOM manipulation, ES6+, and interactive web applications.</p>
      </div>

      <div class="skill-card">
        <span class="skill-icon">📊</span>
        <h3>Data Awareness</h3>
        <p>Basic understanding of data structures and information management.</p>
      </div>

      <div class="skill-card">
        <span class="skill-icon">🚀</span>
        <h3>Personal Skills</h3>
        <p>Curiosity, continuous learning, and strong motivation to improve.</p>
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

/* ===== Load page content dynamically ===== */
function loadPage(page) {
  // Load selected page or home by default
  content.innerHTML = pages[page] || pages.home;

  // If projects page is opened, load data from JSON
  if (page === "projects") {
    loadProjects();
  }

  // Simple fade animation on page change
  content.classList.remove("fade");
  void content.offsetWidth;
  content.classList.add("fade");
}

/* ===== Navigation click events ===== */
links.forEach(link => {
  link.addEventListener("click", event => {
    event.preventDefault();
    const page = link.dataset.page;
    window.location.hash = page;
    loadPage(page);
  });
});

/* ===== Load page based on URL hash ===== */
window.addEventListener("load", () => {
  const page = window.location.hash.replace("#", "") || "home";
  loadPage(page);
});

/* ===== Hamburger menu (mobile) ===== */
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

/* ===== Fetch projects from local JSON file ===== */
async function loadProjects() {
  try {
    // Fetch data from local JSON file
    const response = await fetch("projects.json");
    const projects = await response.json();

    const grid = document.getElementById("projectsGrid");
    if (!grid) return;

    grid.innerHTML = "";

    // Create project cards dynamically
    projects.forEach(project => {
      const card = document.createElement("div");
      card.className = "card";

      const techList = project.technologies
        .map(tech => `<span class="tech">${tech}</span>`)
        .join("");

      card.innerHTML = `
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <div class="tech-list">${techList}</div>
      `;

      grid.appendChild(card);
    });

  } catch (error) {
    console.error("Failed to load projects:", error);
  }
}

/* ===== Contact form submit (no backend) ===== */
document.addEventListener("submit", event => {
  if (event.target.id === "contactForm") {
    event.preventDefault();
    document.getElementById("message").textContent =
      "Your message has been sent successfully!";
  }
});

/* ===== Theme Toggle ===== */
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

