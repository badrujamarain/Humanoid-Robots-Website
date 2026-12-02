// Shared interactions for the multi-page robotics website.

// Runs the JavaScript after the page content has loaded.
document.addEventListener("DOMContentLoaded", () => {
  const nav = document.querySelector(".site-nav");
  const navToggle = document.querySelector(".nav-toggle");

  // Finds the current page file name for navigation matching.
  const getFileName = (path) => {
    const cleanPath = path.split("#")[0].split("?")[0];
    const segments = cleanPath.split("/").filter(Boolean);
    const lastSegment = segments[segments.length - 1];

    if (!lastSegment || !lastSegment.includes(".")) {
      return "index.html";
    }

    return lastSegment;
  };

  const currentPage = getFileName(window.location.pathname);

  // Highlights the active navigation link for the current page.
  if (nav) {
    nav.querySelectorAll("a").forEach((link) => {
      const linkPath = link.getAttribute("href");
      if (
        linkPath &&
        !linkPath.startsWith("#") &&
        !linkPath.startsWith("http") &&
        !linkPath.startsWith("mailto:") &&
        getFileName(linkPath) === currentPage
      ) {
        link.classList.add("is-active");
      }
    });
  }

  // Handles the mobile navigation menu toggle.
  if (nav && navToggle) {
    navToggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Updates the footer year automatically.
  document.querySelectorAll("[data-current-year]").forEach((yearNode) => {
    yearNode.textContent = String(new Date().getFullYear());
  });

  // Updates live character counters for limited text fields.
  const updateCharacterCounter = (textarea, counter) => {
    const maxLength = textarea.maxLength;
    counter.textContent = `${textarea.value.length} / ${maxLength} characters`;
  };

  document.querySelectorAll("[data-character-counter]").forEach((counter) => {
    const textarea = document.getElementById(counter.dataset.characterCounter);

    if (textarea) {
      updateCharacterCounter(textarea, counter);
      textarea.addEventListener("input", () => updateCharacterCounter(textarea, counter));
    }
  });

  // Checks contact and login forms before showing success messages.
  const getValidationMessage = (form) => {
    const email = form.querySelector('input[type="email"]');
    const message = form.querySelector("textarea[name='message']");
    const name = form.querySelector("input[name='name']");
    const password = form.querySelector("input[name='password']");

    if (name && name.value.trim().length < 2) {
      return "Please enter a name with at least 2 characters.";
    }

    if (email && !email.validity.valid) {
      return "Please enter a valid email address.";
    }

    if (message && message.value.trim().length < 10) {
      return "Please enter a message with at least 10 characters.";
    }

    if (password && password.value.trim() === "") {
      return "Please enter your password.";
    }

    return "";
  };

  // Shows page-specific success messages when demo forms are submitted.
  const demoForms = document.querySelectorAll("[data-demo-form]");
  demoForms.forEach((form) => {
    const response = form.querySelector(".form-response");
    const successMessage = form.dataset.successMessage || "Submitted successfully.";

    form.noValidate = true;
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const validationMessage = getValidationMessage(form);

      if (response) {
        if (validationMessage) {
          response.textContent = validationMessage;
          return;
        }

        response.textContent = successMessage;
        setTimeout(() => {
          response.textContent = "";
        }, 3000);
      }
      form.reset();
      form.querySelectorAll("[data-character-counter]").forEach((counter) => {
        const textarea = document.getElementById(counter.dataset.characterCounter);
        if (textarea) {
          updateCharacterCounter(textarea, counter);
        }
      });
    });
  });

  // Adds scroll reveal animation using IntersectionObserver.
  const revealItems = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
        } else {
          entry.target.classList.remove("is-visible");
        }
      });
    },
    { threshold: 0.20 }
  );

  revealItems.forEach((item) => observer.observe(item));
});
