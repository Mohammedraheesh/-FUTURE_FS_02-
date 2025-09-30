// Mobile menu toggle
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Load More functionality
const loadMoreBtn = document.querySelector(".load-more");
const hiddenCards = document.querySelectorAll(".hidden");

loadMoreBtn.addEventListener("click", () => {
  hiddenCards.forEach(card => card.classList.remove("hidden"));
  loadMoreBtn.style.display = "none";
});
