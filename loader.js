window.addEventListener("load", function () {
  const home = document.getElementById("home");
  home.style.display = "block";

  // Delay before fading out loader
  setTimeout(() => {
    const loader = document.getElementById("loader");
    loader.classList.add("fade-out");

    // Remove loader from DOM after fade completes
    setTimeout(() => (loader.style.display = "none"), 800);
  }, 1000); // 1 second delay
});
