document.addEventListener("DOMContentLoaded", () => {
  const kbar = document.querySelector("#kbar0");
  const nav = document.querySelector("nav");
  const cdBar = document.querySelector("#cd-bar");

  if (!kbar || !nav || !cdBar) return;

  // Create wrapper to preserve original layout space
  const wrapper = document.createElement("div");
  kbar.parentNode.insertBefore(wrapper, kbar);
  wrapper.appendChild(kbar);

  let originalTop = 0;
  let isSticky = false;
  let stickyOffset = 0;

  // Calculate the combined height of the fixed elements
  function calculateStickyOffset() {
    stickyOffset = nav.offsetHeight + cdBar.offsetHeight;
  }

  function calculatePosition() {
    if (isSticky) return;

    originalTop = wrapper.getBoundingClientRect().top + window.scrollY;
  }

  function handleScroll() {
    calculateStickyOffset();

    const shouldStick = window.scrollY >= originalTop - stickyOffset;

    if (shouldStick && !isSticky) {
      const rect = wrapper.getBoundingClientRect();

      // Preserve original layout space
      wrapper.style.height = `${rect.height}px`;
      wrapper.style.width = `${rect.width}px`;

      // Fix the bar underneath nav and cd-bar
      kbar.style.position = "fixed";
      kbar.style.top = `${stickyOffset}px`;
      kbar.style.left = "0";
      kbar.style.right = "0";
      kbar.style.marginLeft = "auto";
      kbar.style.marginRight = "auto";
      kbar.style.width = "calc(100% - 3rem)";
      kbar.style.maxWidth = "1100px";
      kbar.style.zIndex = "1000";

      kbar.classList.add("is-sticky");

      isSticky = true;
    }

    else if (!shouldStick && isSticky) {
      // Restore original positioning
      kbar.style.position = "";
      kbar.style.top = "";
      kbar.style.left = "";
      kbar.style.right = "";
      kbar.style.marginLeft = "";
      kbar.style.marginRight = "";
      kbar.style.width = "";
      kbar.style.maxWidth = "";
      kbar.style.zIndex = "";

      kbar.classList.remove("is-sticky");

      wrapper.style.height = "";
      wrapper.style.width = "";

      isSticky = false;
      calculatePosition();
    }
  }

  calculateStickyOffset();
  calculatePosition();

  window.addEventListener("scroll", handleScroll, { passive: true });

  window.addEventListener("resize", () => {
    calculateStickyOffset();

    if (!isSticky) {
      calculatePosition();
    } else {
      kbar.style.top = `${stickyOffset}px`;
    }
  });


    // Handle active category button
    const kbarLinks = kbar.querySelectorAll("a");

    function updateActiveLink() {
    const currentHash = window.location.hash;

    kbarLinks.forEach(link => {
        link.classList.toggle(
        "active",
        link.getAttribute("href") === currentHash
        );
    });
    }

    kbarLinks.forEach(link => {
    link.addEventListener("click", updateActiveLink);
    });

    window.addEventListener("hashchange", updateActiveLink);
    updateActiveLink();


    const casoPanes = document.querySelector(".caso-panes");

    if (casoPanes) {
    function handleKbarVisibility() {
        const rect = casoPanes.getBoundingClientRect();

        // Hide when the entire section has scrolled above the viewport
        const sectionPassed = rect.bottom <= 220;

        kbar.classList.toggle("is-hidden", sectionPassed);
    }

    window.addEventListener("scroll", handleKbarVisibility, {
        passive: true
    });

    window.addEventListener("resize", handleKbarVisibility);

    handleKbarVisibility();
    }
});