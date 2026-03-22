const loadingScreen = document.getElementById("loading-screen");
const loadingGreeting = document.getElementById("loading-greeting");
const loadingBarFill = document.getElementById("loading-bar-fill");
const loadingPercent = document.getElementById("loading-percent");
const cursorGlow = document.getElementById("cursor-glow");
const revealItems = document.querySelectorAll(".reveal");
const portraitShell = document.getElementById("portrait-shell");
const heroVisual = document.getElementById("hero-visual");
const timelineCards = Array.from(document.querySelectorAll(".timeline-card"));
const timelineStops = Array.from(document.querySelectorAll(".timeline-stop"));
const timelineFill = document.querySelector(".timeline-bar-fill");
const projectButtons = Array.from(document.querySelectorAll(".project-link"));
const projectCards = Array.from(document.querySelectorAll(".project-card"));
const filterButtons = Array.from(document.querySelectorAll(".filter-button"));
const counters = Array.from(document.querySelectorAll(".counter"));
const navLinks = Array.from(document.querySelectorAll(".site-nav a"));
const modalBackdrop = document.getElementById("modal-backdrop");
const modalClose = document.getElementById("modal-close");
const modalType = document.getElementById("modal-type");
const modalTitle = document.getElementById("modal-title");
const modalVisual = document.getElementById("modal-visual");
const modalTags = document.getElementById("modal-tags");
const modalProblem = document.getElementById("modal-problem");
const modalApproach = document.getElementById("modal-approach");
const modalTools = document.getElementById("modal-tools");
const modalLearned = document.getElementById("modal-learned");
const contactForm = document.querySelector(".contact-form");
const terminalOutput = document.getElementById("terminal-output");

const projectDetails = {
  ipl: {
    type: "AI + Web Platform",
    title: "AI-Based IPL Stats Website",
    visual: "Live Stats Interface",
    tags: ["Concept", "Sports UI", "Data-first"],
    problem:
      "Sports stats can become overwhelming when information is dense and not structured for quick reading.",
    approach:
      "I focused on presenting player and team statistics in a cleaner interface with strong hierarchy, easy navigation, and quick scanning.",
    tools: "HTML, CSS, UI/UX Design, Data Structuring",
    learned:
      "I learned how much interface clarity matters when organizing complex information for faster insight.",
  },
  pet: {
    type: "AI Agent + Customer Flow",
    title: "AI Agent for Pet Grooming Website",
    visual: "Assistant Flow Preview",
    tags: ["Prototype", "Prompt Logic", "Service UX"],
    problem:
      "Service businesses need faster customer responses and smoother booking guidance without making the experience feel robotic.",
    approach:
      "I designed a prompt-based assistant flow that could answer queries, recommend services, and support basic booking interactions.",
    tools: "Prompt Engineering, AI Workflow Design, Logic Building",
    learned:
      'I learned how conversational logic should balance helpfulness, business context, and simple decision paths.',
  },
  gita: {
    type: "Concept + Knowledge Platform",
    title: "Gita Shloka Recommendation Platform",
    visual: "Knowledge Mapping Preview",
    tags: ["Concept", "Recommendation Logic", "Immersive UI"],
    problem:
      "People often look for emotional guidance but do not know how to map their situation to relevant spiritual content.",
    approach:
      "I structured a recommendation concept where user problems or emotional states could connect to categorized Bhagavad Gita shlokas.",
    tools: "System Design, AI Logic Mapping, Content Structuring",
    learned:
      "I learned how categorization and recommendation logic can shape meaningful user experiences even at concept stage.",
  },
};

if (loadingScreen) {
  const greetings = [
    { language: "Hindi", greeting: "नमस्ते" },
    { language: "English", greeting: "Hello" },
    { language: "Maithili", greeting: "प्रणाम" },
    { language: "Sanskrit", greeting: "नमस्कारः" },
    { language: "Bengali", greeting: "নমস্কার" },
    { language: "Tamil", greeting: "வணக்கம்" },
    { language: "Telugu", greeting: "నమస్కారం" },
    { language: "Marathi", greeting: "नमस्कार" },
    { language: "Gujarati", greeting: "નમસ્તે" },
    { language: "Punjabi", greeting: "ਸਤ ਸ੍ਰੀ ਅਕਾਲ" },
  ];

  let greetingIndex = 0;
  let greetingInterval = 0;
  let progressValue = 0;
  let progressInterval = 0;

  const renderGreeting = () => {
    if (!loadingGreeting) {
      return;
    }

    const current = greetings[greetingIndex];
    loadingGreeting.textContent = current.greeting;
    greetingIndex = (greetingIndex + 1) % greetings.length;
  };

  renderGreeting();
  greetingInterval = window.setInterval(renderGreeting, 260);
  progressInterval = window.setInterval(() => {
    progressValue = Math.min(progressValue + 1, 100);

    if (loadingBarFill) {
      loadingBarFill.style.width = `${progressValue}%`;
    }

    if (loadingPercent) {
      loadingPercent.textContent = `${progressValue}%`;
    }

    if (progressValue >= 100) {
      window.clearInterval(progressInterval);
    }
  }, 40);

  window.addEventListener("load", () => {
    window.setTimeout(() => {
      window.clearInterval(greetingInterval);
      window.clearInterval(progressInterval);

      if (loadingBarFill) {
        loadingBarFill.style.width = "100%";
      }

      if (loadingPercent) {
        loadingPercent.textContent = "100%";
      }

      loadingScreen.classList.add("is-hidden");
    }, 4000);
  });
}

if (cursorGlow && window.matchMedia("(pointer: fine)").matches) {
  window.addEventListener("pointermove", (event) => {
    cursorGlow.classList.add("is-visible");
    cursorGlow.style.left = `${event.clientX}px`;
    cursorGlow.style.top = `${event.clientY}px`;
  });
}

if (revealItems.length && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

if (portraitShell && window.matchMedia("(pointer: fine)").matches) {
  const updateTilt = (event) => {
    const rect = portraitShell.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;

    portraitShell.style.setProperty("--portrait-rotate-y", `${x * 10}deg`);
    portraitShell.style.setProperty("--portrait-rotate-x", `${y * -8}deg`);
  };

  const resetTilt = () => {
    portraitShell.style.setProperty("--portrait-rotate-y", "0deg");
    portraitShell.style.setProperty("--portrait-rotate-x", "0deg");
  };

  portraitShell.addEventListener("pointermove", updateTilt);
  portraitShell.addEventListener("pointerleave", resetTilt);
}

if (heroVisual && window.matchMedia("(pointer: fine)").matches) {
  const updateHero = (event) => {
    const rect = heroVisual.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;

    heroVisual.style.setProperty("--orbit-shift-x", `${x * 18}px`);
    heroVisual.style.setProperty("--orbit-shift-y", `${y * 14}px`);
  };

  const resetHero = () => {
    heroVisual.style.setProperty("--orbit-shift-x", "0px");
    heroVisual.style.setProperty("--orbit-shift-y", "0px");
  };

  heroVisual.addEventListener("pointermove", updateHero);
  heroVisual.addEventListener("pointerleave", resetHero);
}

if (timelineCards.length && timelineStops.length && timelineFill) {
  let activeIndex = 0;
  let intervalId = 0;

  const renderTimeline = (index) => {
    activeIndex = index;

    timelineCards.forEach((card, cardIndex) => {
      card.classList.toggle("is-active", cardIndex === index);
    });

    timelineStops.forEach((stop, stopIndex) => {
      stop.classList.toggle("is-active", stopIndex === index);
    });

    timelineFill.style.transform = `translateX(${index * 100}%)`;
  };

  const startTimeline = () => {
    window.clearInterval(intervalId);
    intervalId = window.setInterval(() => {
      const nextIndex = (activeIndex + 1) % timelineCards.length;
      renderTimeline(nextIndex);
    }, 2600);
  };

  timelineStops.forEach((stop, index) => {
    stop.addEventListener("click", () => {
      renderTimeline(index);
      startTimeline();
    });
  });

  renderTimeline(0);
  startTimeline();
}

if (counters.length) {
  const animateCounter = (counter) => {
    const target = Number(counter.dataset.target || "0");
    const duration = 1200;
    const start = performance.now();

    const update = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      counter.textContent = String(Math.floor(progress * target));

      if (progress < 1) {
        window.requestAnimationFrame(update);
      } else {
        counter.textContent = String(target);
      }
    };

    window.requestAnimationFrame(update);
  };

  if ("IntersectionObserver" in window) {
    const counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.65 }
    );

    counters.forEach((counter) => counterObserver.observe(counter));
  } else {
    counters.forEach(animateCounter);
  }
}

if (projectCards.length && filterButtons.length) {
  const applyFilter = (filter) => {
    projectCards.forEach((card) => {
      const tags = (card.dataset.tags || "").split(" ");
      const matches = filter === "all" || tags.includes(filter);
      card.classList.toggle("is-hidden", !matches);
    });

    filterButtons.forEach((button) => {
      button.classList.toggle("is-active", button.dataset.filter === filter);
    });
  };

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => applyFilter(button.dataset.filter));
  });

  applyFilter("all");
}

if (terminalOutput) {
  const terminalText = terminalOutput.textContent;
  terminalOutput.textContent = "";
  let index = 0;

  const typeTerminal = () => {
    terminalOutput.textContent = terminalText.slice(0, index);
    index += 1;

    if (index <= terminalText.length) {
      window.setTimeout(typeTerminal, 18);
    }
  };

  window.setTimeout(typeTerminal, 500);
}

if (navLinks.length && "IntersectionObserver" in window) {
  const sections = navLinks
    .map((link) => {
      const target = document.querySelector(link.getAttribute("href"));
      return target ? { link, target } : null;
    })
    .filter(Boolean);

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const match = sections.find((item) => item.target === entry.target);
          if (!match) {
            return;
          }

          navLinks.forEach((link) => link.classList.remove("is-active"));
          match.link.classList.add("is-active");
        }
      });
    },
    {
      threshold: 0.35,
      rootMargin: "-10% 0px -45% 0px",
    }
  );

  sections.forEach((item) => sectionObserver.observe(item.target));
}

if (
  projectButtons.length &&
  modalBackdrop &&
  modalClose &&
  modalType &&
  modalTitle &&
  modalVisual &&
  modalTags &&
  modalProblem &&
  modalApproach &&
  modalTools &&
  modalLearned
) {
  const openModal = (key) => {
    const detail = projectDetails[key];
    if (!detail) {
      return;
    }

    modalType.textContent = detail.type;
    modalTitle.textContent = detail.title;
    modalVisual.textContent = detail.visual;
    modalTags.innerHTML = detail.tags.map((tag) => `<span>${tag}</span>`).join("");
    modalProblem.textContent = detail.problem;
    modalApproach.textContent = detail.approach;
    modalTools.textContent = detail.tools;
    modalLearned.textContent = detail.learned;
    modalBackdrop.hidden = false;
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    modalBackdrop.hidden = true;
    document.body.style.overflow = "";
  };

  projectButtons.forEach((button) => {
    button.addEventListener("click", () => openModal(button.dataset.project));
  });

  modalClose.addEventListener("click", closeModal);
  modalBackdrop.addEventListener("click", (event) => {
    if (event.target === modalBackdrop) {
      closeModal();
    }
  });

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modalBackdrop.hidden) {
      closeModal();
    }
  });
}

if (contactForm) {
  contactForm.addEventListener("submit", () => {
    const button = contactForm.querySelector('button[type="submit"]');
    if (button) {
      button.textContent = "Opening your email app...";
      window.setTimeout(() => {
        button.textContent = "Send via Email";
      }, 2400);
    }
  });
}
