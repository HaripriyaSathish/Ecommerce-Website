let cart = JSON.parse(localStorage.getItem("cart") || "{}");

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
}

function updateCartCount() {
  document.getElementById("cartCount").textContent = Object.values(cart).length;
}

// Call this when page loads
document.addEventListener("DOMContentLoaded", updateCartCount);

/* Search Feature */
function searchProducts() {
  const q = document.getElementById("searchInput").value.toLowerCase();
  localStorage.setItem("searchQuery", q);
  location.href = "index.html";
}
