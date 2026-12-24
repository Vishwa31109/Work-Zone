const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const locationFilter = document.getElementById("locationFilter");
const jobCards = [...document.querySelectorAll(".job-card")];
const noResults = document.getElementById("noResults");
const jobsSection = document.getElementById("jobs");
const applicationMessage = document.getElementById("applicationMessage");
const modals = [...document.querySelectorAll(".modal")];
let previouslyFocusedElement = null;

function filterJobs() {
  const query = searchInput.value.trim().toLowerCase();
  const category = categoryFilter.value;
  const location = locationFilter.value;
  let visibleJobs = 0;

  for (const card of jobCards) {
    const matchesText = card.textContent.toLowerCase().includes(query);
    const matchesCategory = category === "all" || card.dataset.category === category;
    const matchesLocation = location === "all" || card.dataset.location === location;
    const shouldShow = matchesText && matchesCategory && matchesLocation;

    card.hidden = !shouldShow;
    if (shouldShow) visibleJobs += 1;
  }

  noResults.style.display = visibleJobs === 0 ? "block" : "none";
  updateActiveChip();
}

function updateActiveChip() {
  for (const chip of document.querySelectorAll(".chip")) {
    const active = chip.dataset.filter === categoryFilter.value;
    chip.classList.toggle("active", active);
    chip.setAttribute("aria-pressed", String(active));
  }
}

function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (!modal) return;

  const hasOpenModal = modals.some((item) => item.style.display === "flex");
  if (!hasOpenModal) previouslyFocusedElement = document.activeElement;
  closeModals();
  modal.style.display = "flex";
  modal.setAttribute("aria-hidden", "false");
  modal.querySelector("input")?.focus();
}

function closeModals() {
  for (const modal of modals) {
    modal.style.display = "none";
    modal.setAttribute("aria-hidden", "true");
  }
}

function closeActiveModal() {
  const activeModal = modals.find((modal) => modal.style.display === "flex");
  if (!activeModal) return;

  closeModals();
  previouslyFocusedElement?.focus();
}

document.querySelectorAll("[data-open-modal]").forEach((control) => {
  control.addEventListener("click", (event) => {
    event.preventDefault();
    openModal(control.dataset.openModal);
  });
});

document.querySelectorAll("[data-close-modal]").forEach((control) => {
  control.addEventListener("click", closeActiveModal);
});

for (const modal of modals) {
  modal.setAttribute("aria-hidden", "true");
  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeActiveModal();
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeActiveModal();
});

document.querySelector("[data-search]").addEventListener("click", () => {
  filterJobs();
  jobsSection.scrollIntoView({ behavior: "smooth" });
});

searchInput.addEventListener("input", filterJobs);
searchInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    filterJobs();
    jobsSection.scrollIntoView({ behavior: "smooth" });
  }
});

categoryFilter.addEventListener("change", filterJobs);
locationFilter.addEventListener("change", filterJobs);

document.querySelectorAll(".chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    categoryFilter.value = chip.dataset.filter;
    filterJobs();
  });
});

document.querySelectorAll("[data-apply-job]").forEach((button) => {
  button.addEventListener("click", () => {
    applicationMessage.textContent =
      `Applying for ${button.dataset.applyJob} requires a connected account service. This demo does not submit applications.`;
  });
});

document.querySelectorAll("[data-auth-form]").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const action = form.dataset.authForm === "login" ? "Sign-in" : "Account creation";
    form.querySelector(".form-message").textContent =
      `${action} requires a connected authentication service. This demo does not send or store your credentials.`;
  });
});

filterJobs();
