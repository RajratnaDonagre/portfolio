const grid = document.getElementById("projectsGrid");
const modal = document.getElementById("projectModal");
const contactForm = document.getElementById("contactForm");
const FORMSPREE_ENDPOINT = "https://formspree.io/f/REPLACE_WITH_YOUR_FORM_ID";

let currentProject = null;
let currentSlide = 0;
let previouslyFocusedElement = null;

const revealObserver = "IntersectionObserver" in window
  ? new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 })
  : null;

document.body.classList.add("js-reveal");

function observeReveals(root = document) {
  const elements = root.querySelectorAll(".reveal:not([data-reveal-observed])");
  elements.forEach(element => {
    element.dataset.revealObserved = "true";
    if (revealObserver) {
      revealObserver.observe(element);
    } else {
      element.classList.add("is-visible");
    }
  });
}

function renderProjects() {
  grid.innerHTML = PROJECTS.map(project => `
    <div class="card reveal">
      <div class="project-body">
        <h3>${project.title}</h3>
        <p>${project.shortSummary}</p>
        <div class="project-actions">
          <button class="btn btn-primary" onclick="openModal('${project.id}')">View Details</button>
        </div>
      </div>
    </div>
  `).join("");
  observeReveals(grid);
}

function openModal(id) {
  currentProject = PROJECTS.find(p => p.id === id);
  if (!currentProject) return;
  currentSlide = 0;
  previouslyFocusedElement = document.activeElement;
  document.getElementById("modalTitle").textContent = currentProject.title;
  document.getElementById("modalTech").innerHTML = currentProject.tech.map(t => `<span>${t}</span>`).join("");
  document.getElementById("modalProblem").textContent = currentProject.problem;
  document.getElementById("modalFeatures").innerHTML = currentProject.features.map(f => `<li>${f}</li>`).join("");
  document.getElementById("modalResults").textContent = currentProject.results;
  document.getElementById("modalGithub").href = currentProject.github;
  updateSlide();
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  document.getElementById("closeModal").focus();
}

function updateSlide() {
  const shot = currentProject.screenshots[currentSlide];
  const img = document.getElementById("modalImage");
  img.src = shot.src;
  img.onerror = () => { img.src = "https://placehold.co/800x450/111827/06b6d4?text=Screenshot+Preview"; };
  document.getElementById("modalCaption").textContent = `${shot.caption} (${currentSlide + 1}/${currentProject.screenshots.length})`;
}

function previousSlide() {
  if (!currentProject) return;
  currentSlide = (currentSlide - 1 + currentProject.screenshots.length) % currentProject.screenshots.length;
  updateSlide();
}

function nextSlide() {
  if (!currentProject) return;
  currentSlide = (currentSlide + 1) % currentProject.screenshots.length;
  updateSlide();
}

function closeModal() {
  if (!modal.classList.contains("open")) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
  if (previouslyFocusedElement) previouslyFocusedElement.focus();
}

document.getElementById("prevSlide").addEventListener("click", previousSlide);
document.getElementById("nextSlide").addEventListener("click", nextSlide);
document.getElementById("closeModal").addEventListener("click", closeModal);
modal.addEventListener("click", event => {
  if (event.target === modal) closeModal();
});
document.addEventListener("keydown", event => {
  if (!modal.classList.contains("open")) return;
  if (event.key === "Escape") {
    closeModal();
  } else if (event.key === "ArrowLeft") {
    event.preventDefault();
    previousSlide();
  } else if (event.key === "ArrowRight") {
    event.preventDefault();
    nextSlide();
  }
});

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

function closeMenu() {
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
  navLinks.classList.remove("open");
}

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation menu" : "Close navigation menu");
  navLinks.classList.toggle("open", !isExpanded);
});
navLinks.addEventListener("click", event => {
  if (event.target.closest("a")) closeMenu();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeMenu();
});
window.addEventListener("resize", () => {
  if (window.innerWidth > 680) closeMenu();
});

contactForm.addEventListener("submit", async event => {
  event.preventDefault();
  const status = document.getElementById("contactStatus");
  const submitButton = document.getElementById("contactSubmit");
  status.className = "form-status";
  status.textContent = "";

  if (!contactForm.reportValidity()) return;

  const name = contactForm.elements.name.value.trim();
  const email = contactForm.elements.email.value.trim();
  const message = contactForm.elements.message.value.trim();
  if (!name || !email || !message) {
    status.classList.add("error");
    status.textContent = "Please complete all fields before sending.";
    return;
  }

  if (FORMSPREE_ENDPOINT.includes("REPLACE_WITH_YOUR_FORM_ID")) {
    status.classList.add("error");
    status.textContent = "Contact form setup is incomplete. Add your Formspree endpoint in Port.js.";
    return;
  }

  submitButton.disabled = true;
  submitButton.textContent = "Sending...";
  try {
    const response = await fetch(FORMSPREE_ENDPOINT, {
      method: "POST",
      body: new FormData(contactForm),
      headers: { Accept: "application/json" }
    });
    if (!response.ok) throw new Error(`Formspree returned HTTP ${response.status}.`);
    contactForm.reset();
    status.classList.add("success");
    status.textContent = "Thanks for your message. I'll be in touch soon.";
  } catch (error) {
    console.error("Contact form submission failed:", error);
    status.classList.add("error");
    status.textContent = "Your message could not be sent. Please try again or email me directly.";
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = "Send Message";
  }
});

renderProjects();
observeReveals();