/* Progressive enhancements. Content and project links work without JavaScript. */
(() => {
  // Shared contact links follow the JSON without rebuilding the static pages.
  const siteRoot = new URL(".", document.currentScript.src);
  async function refreshPortfolioLinks() {
    try {
      const response = await fetch(new URL("content/portfolio.json", siteRoot), {
        cache: "no-cache",
      });
      if (!response.ok)
        throw new Error(`Portfolio request failed: ${response.status}`);
      const { email, resume } = await response.json();
      if (
        typeof email !== "string" ||
        !email.trim() ||
        typeof resume !== "string" ||
        !resume.trim()
      )
        throw new Error("Portfolio email and resume must be nonempty strings.");

      const resumeUrl = new URL(resume, siteRoot).href;
      document.querySelectorAll("[data-portfolio-email]").forEach((link) => {
        link.href = `mailto:${email}`;
      });
      document.querySelectorAll("[data-portfolio-email-text]").forEach((label) => {
        label.textContent = email;
      });
      document.querySelectorAll("[data-portfolio-resume]").forEach((link) => {
        link.href = resumeUrl;
      });
    } catch (error) {
      // Keep the generated links usable if the JSON cannot be loaded.
      console.warn("Could not refresh portfolio contact links.", error);
    }
  }
  refreshPortfolioLinks();

  const gallery = document.querySelector("[data-gallery]");
  if (gallery) {
    const filters = gallery.querySelector(".filters");
    const buttons = [...filters.querySelectorAll("[data-filter]")];
    const cards = [...gallery.querySelectorAll("[data-category]")];
    const counter = gallery.querySelector(".result-count");

    function filter(category, updateUrl = true) {
      const selected = buttons.some(
        (button) => button.dataset.filter === category,
      )
        ? category
        : "All";
      buttons.forEach((button) =>
        button.setAttribute(
          "aria-pressed",
          String(button.dataset.filter === selected),
        ),
      );
      let count = 0;
      cards.forEach((card) => {
        card.hidden =
          selected !== "All" &&
          !card.dataset.category.split("|").includes(selected);
        if (!card.hidden) count++;
      });
      const noun = gallery.dataset.gallery === "work" ? "project" : "work";
      counter.textContent = `${count} ${noun}${count === 1 ? "" : "s"}`;
      if (updateUrl) {
        const url = new URL(window.location.href);
        if (selected === "All") url.searchParams.delete("category");
        else url.searchParams.set("category", selected);
        history.replaceState(null, "", url);
      }
    }

    filters.hidden = false;
    buttons.forEach((button) =>
      button.addEventListener("click", () => filter(button.dataset.filter)),
    );
    filter(
      new URLSearchParams(location.search).get("category") || "All",
      false,
    );
    window.addEventListener("popstate", () =>
      filter(
        new URLSearchParams(location.search).get("category") || "All",
        false,
      ),
    );
  }

  // Only load the third-party player after the visitor requests it.
  document.querySelectorAll("[data-youtube], [data-vimeo]").forEach((link) => {
    link.addEventListener("click", (event) => {
      if (
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        event.altKey ||
        event.button !== 0
      )
        return;
      event.preventDefault();
      const frame = document.createElement("iframe");
      frame.src = link.dataset.vimeo
        ? `https://player.vimeo.com/video/${encodeURIComponent(link.dataset.vimeo)}?autoplay=1&dnt=1&loop=1`
        : `https://www.youtube-nocookie.com/embed/${encodeURIComponent(link.dataset.youtube)}?autoplay=1&rel=0`;
      frame.title = link.dataset.title;
      frame.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
      frame.allowFullscreen = true;
      frame.referrerPolicy = "strict-origin-when-cross-origin";
      frame.setAttribute("tabindex", "0");
      link.replaceWith(frame);
      frame.focus();
    });
  });

  const dialog = document.querySelector(".lightbox");
  if (dialog && typeof dialog.showModal === "function") {
    const image = dialog.querySelector(".lightbox-image");
    const caption = dialog.querySelector("figcaption");
    const original = dialog.querySelector(".lightbox-original");
    const previous = dialog.querySelector(".lightbox-prev");
    const next = dialog.querySelector(".lightbox-next");
    let items = [];
    let index = 0;
    let opener;

    function display(position) {
      index = (position + items.length) % items.length;
      const item = items[index];
      image.src = item.href;
      image.alt = item.querySelector("img").alt;
      caption.textContent = item.dataset.caption || image.alt;
      original.href = item.href;
      previous.hidden = next.hidden = items.length < 2;
    }

    document.querySelectorAll("[data-lightbox]").forEach((link) => {
      link.addEventListener("click", (event) => {
        if (
          event.ctrlKey ||
          event.metaKey ||
          event.shiftKey ||
          event.altKey ||
          event.button !== 0
        )
          return;
        event.preventDefault();
        items = [...document.querySelectorAll("[data-lightbox]")].filter(
          (item) => !item.closest("[hidden]"),
        );
        opener = link;
        display(items.indexOf(link));
        dialog.showModal();
        document.body.classList.add("viewer-open");
      });
    });
    dialog
      .querySelector(".lightbox-close")
      .addEventListener("click", () => dialog.close());
    previous.addEventListener("click", () => display(index - 1));
    next.addEventListener("click", () => display(index + 1));
    dialog.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        display(index + (event.key === "ArrowLeft" ? -1 : 1));
      }
    });
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener("close", () => {
      document.body.classList.remove("viewer-open");
      if (opener) opener.focus();
    });
  }

  document.querySelectorAll("video").forEach((video) => {
    video.addEventListener("play", () => {
      document.querySelectorAll("video").forEach((other) => {
        if (other !== video) other.pause();
      });
    });
  });
})();
