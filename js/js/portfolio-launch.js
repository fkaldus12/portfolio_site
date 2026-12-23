(() => {
  const portfolio = document.querySelector("#portfolioPage");
  const about = document.querySelector("#aboutLayer");
  const aboutFrame = about?.querySelector("iframe");
  const portfolioButton = document.querySelector("[data-portfolio-open]");
  const aboutButton = document.querySelector("[data-about-open]");
  const backButton = document.querySelector("[data-portfolio-back]");

  if (!portfolio || !about || !aboutFrame || !portfolioButton || !aboutButton || !backButton) return;

  let activePage = null;

  function lockScroll() {
    const root = document.documentElement;
    root.classList.add("note-scroll-locked");
    if (typeof lenis !== "undefined") lenis.stop();
  }

  function unlockScroll() {
    const root = document.documentElement;
    root.classList.remove("note-scroll-locked");
    if (typeof lenis !== "undefined") lenis.start();
  }

  function showPage(pageName) {
    if (activePage) return;

    activePage = pageName;
    portfolio.hidden = pageName !== "portfolio";
    about.hidden = pageName !== "about";
    if (pageName === "about" && !aboutFrame.getAttribute("src")) {
      aboutFrame.src = aboutFrame.dataset.src;
    }
    document.body.classList.toggle("portfolio_is_open", pageName === "portfolio");
    document.body.classList.toggle("about_is_open", pageName === "about");
    backButton.hidden = false;
    lockScroll();
  }

  function closePage(event) {
    event?.preventDefault();
    if (!activePage) return;

    const closingAbout = activePage === "about";
    activePage = null;
    if (!closingAbout) portfolio.dispatchEvent(new Event("portfolio:desktop"));
    portfolio.hidden = true;
    about.hidden = true;
    if (closingAbout) aboutFrame.removeAttribute("src");
    document.body.classList.remove("portfolio_is_open", "about_is_open");
    backButton.hidden = true;
    unlockScroll();
  }

  portfolioButton.addEventListener("click", (event) => {
    event.preventDefault();
    showPage("portfolio");
    portfolio.dispatchEvent(new Event("portfolio:desktop"));
  });

  aboutButton.addEventListener("click", (event) => {
    event.preventDefault();
    showPage("about");
  });

  backButton.addEventListener("click", closePage);

  portfolio.addEventListener("click", (event) => {
    if (event.target.closest(".portfolio_finder, .portfolio_detail_window, .portfolio_plan_window")) return;
    closePage();
  });

  document.addEventListener(
    "click",
    (event) => {
      if (!activePage) return;

      const nextButton = event.target.closest(
        "[data-about-open], [data-portfolio-open], [data-work-open], [data-contact-open], [data-note-open]",
      );
      if (!nextButton) return;

      const nextPage = nextButton.hasAttribute("data-about-open")
        ? "about"
        : nextButton.hasAttribute("data-portfolio-open")
          ? "portfolio"
          : "other";
      if (nextPage === activePage) return;

      event.preventDefault();
      event.stopImmediatePropagation();
      closePage();
      nextButton.click();
    },
    true,
  );

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !event.defaultPrevented) closePage();
  });
})();
