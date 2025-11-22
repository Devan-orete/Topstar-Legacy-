<script>
  // Hamburger Menu
    const hamburger = document.getElementById("hamburgerBtn");
    const navMenu = document.getElementById("navMenu");

  hamburger.addEventListener("click", () => {
        hamburger.classList.toggle("active");
    navMenu.classList.toggle("show");
  });

    // Sticky Shrink on Scroll
    const header = document.getElementById("mainHeader");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 60) {
        header.classList.add("shrink");
    } else {
        header.classList.remove("shrink");
    }
  });
</script>
