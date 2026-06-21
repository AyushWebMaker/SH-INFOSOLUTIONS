// =========================
// CART INIT
// =========================
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function updateCartCount() {
let el = document.getElementById("cart-count");
if (el) el.innerText = cart.length;
}

function addToCart(name, image) {
cart.push({ name, image });
localStorage.setItem("cart", JSON.stringify(cart));
updateCartCount();
showToast(name + " added to cart");
}

// =========================
// TOAST NOTIFICATION SYSTEM
// =========================
function showToast(msg) {
let toast = document.createElement("div");
toast.innerText = msg;

toast.style.position = "fixed";
toast.style.bottom = "20px";
toast.style.left = "50%";
toast.style.transform = "translateX(-50%)";
toast.style.background = "#38bdf8";
toast.style.color = "#0b0f1a";
toast.style.padding = "12px 18px";
toast.style.borderRadius = "10px";
toast.style.boxShadow = "0 0 20px rgba(56,189,248,0.4)";
toast.style.zIndex = "9999";
toast.style.fontWeight = "500";

document.body.appendChild(toast);

setTimeout(() => {
toast.remove();
}, 2000);
}

// =========================
// SCROLL ANIMATION (FINAL BOSS FEEL)
// =========================
const observer = new IntersectionObserver((entries) => {
entries.forEach(entry => {
if (entry.isIntersecting) {
entry.target.style.opacity = 1;
entry.target.style.transform = "translateY(0)";
}
});
});

document.addEventListener("DOMContentLoaded", () => {
updateCartCount();

document.querySelectorAll(".card").forEach(el => {
el.style.opacity = 0;
el.style.transform = "translateY(30px)";
el.style.transition = "0.6s ease";
observer.observe(el);
});
});