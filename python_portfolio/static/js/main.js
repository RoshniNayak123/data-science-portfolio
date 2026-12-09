document.addEventListener("DOMContentLoaded", () => {
  // Mobile Menu
  const mobileBtn = document.getElementById("mobileMenuBtn");
  const mobileMenu = document.getElementById("mobileMenu");
  if (mobileBtn && mobileMenu) {
    mobileBtn.addEventListener("click", () => {
      const isHidden = mobileMenu.hasAttribute("hidden");
      if (isHidden) {
        mobileMenu.removeAttribute("hidden");
        mobileBtn.setAttribute("aria-expanded", "true");
      } else {
        mobileMenu.setAttribute("hidden", "");
        mobileBtn.setAttribute("aria-expanded", "false");
      }
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenu.setAttribute("hidden", "");
        mobileBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Skill Filters
  const skillButtons = document.querySelectorAll("[data-skill-filter]");
  const skillCards = document.querySelectorAll("[data-skill-category]");
  skillButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selected = btn.getAttribute("data-skill-filter");
      skillButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      skillCards.forEach((card) => {
        const category = card.getAttribute("data-skill-category");
        card.style.display = selected === "All" || category === selected ? "block" : "none";
      });
    });
  });

  // Project Filters
  const projectButtons = document.querySelectorAll("[data-project-filter]");
  const projectCards = document.querySelectorAll("[data-project-status]");
  projectButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selected = btn.getAttribute("data-project-filter");
      projectButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      projectCards.forEach((card) => {
        const status = card.getAttribute("data-project-status");
        card.style.display = selected === "All" || status === selected ? "flex" : "none";
      });
    });
  });

  // Project Detail Modal
  const projectModal = document.getElementById("projectModal");
  const closeProjectModal = document.getElementById("closeProjectModal");
  const detailButtons = document.querySelectorAll(".project-detail-btn");

  detailButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!projectModal) return;
      document.getElementById("modalDomain").textContent = `${btn.dataset.domain} · ${btn.dataset.status}`;
      document.getElementById("modalTitle").textContent = btn.dataset.title || "";
      document.getElementById("modalSummary").textContent = btn.dataset.summary || "";
      document.getElementById("modalTech").textContent = btn.dataset.tech || "";
      const githubEl = document.getElementById("modalGithub");
      if (githubEl) githubEl.setAttribute("href", btn.dataset.github || "#");

      const stepsList = document.getElementById("modalSteps");
      if (stepsList) {
        stepsList.innerHTML = "";
        (btn.dataset.steps || "").split("||").forEach((step, idx) => {
          if (!step) return;
          const li = document.createElement("li");
          const numSpan = document.createElement("span");
          numSpan.className = "mono accent";
          numSpan.textContent = `0${idx + 1}.`;
          const textSpan = document.createElement("span");
          textSpan.textContent = step;
          li.appendChild(numSpan);
          li.appendChild(textSpan);
          stepsList.appendChild(li);
        });
      }
      projectModal.removeAttribute("hidden");
    });
  });

  if (closeProjectModal && projectModal) {
    closeProjectModal.addEventListener("click", () => projectModal.setAttribute("hidden", ""));
    projectModal.addEventListener("click", (e) => {
      if (e.target === projectModal) projectModal.setAttribute("hidden", "");
    });
  }

  // Resume Preview Modal
  const resumeModal = document.getElementById("resumeModal");
  const openResumeBtn = document.getElementById("openResumeBtn");
  const closeResumeModal = document.getElementById("closeResumeModal");

  if (openResumeBtn && resumeModal) {
    openResumeBtn.addEventListener("click", () => resumeModal.removeAttribute("hidden"));
  }
  if (closeResumeModal && resumeModal) {
    closeResumeModal.addEventListener("click", () => resumeModal.setAttribute("hidden", ""));
    resumeModal.addEventListener("click", (e) => {
      if (e.target === resumeModal) resumeModal.setAttribute("hidden", "");
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (projectModal) projectModal.setAttribute("hidden", "");
      if (resumeModal) resumeModal.setAttribute("hidden", "");
    }
  });

  // Copy Email
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      const email = copyEmailBtn.getAttribute("data-email") || "";
      try {
        await navigator.clipboard.writeText(email);
        copyEmailBtn.textContent = "Copied";
        setTimeout(() => {
          copyEmailBtn.textContent = "Copy";
        }, 2000);
      } catch {
        copyEmailBtn.textContent = "Copy";
      }
    });
  }

  // Contact Form
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("senderName").value.trim();
      const email = document.getElementById("senderEmail").value.trim();
      const message = document.getElementById("senderMessage").value.trim();
      const targetEmail = contactForm.getAttribute("data-to") || "";

      if (!name || !email || !message) {
        if (formStatus) formStatus.textContent = "Please complete all fields.";
        return;
      }

      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
      window.location.href = `mailto:${targetEmail}?subject=${subject}&body=${body}`;
      if (formStatus) formStatus.textContent = "Opening your email client...";
    });
  }
});
