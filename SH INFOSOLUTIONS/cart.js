let cart = JSON.parse(localStorage.getItem("cart")) || [];

function updateCartCount(){
let el = document.getElementById("cart-count");
if(el) el.innerText = cart.length;
}

function addToCart(name,image){
cart.push({name,image});
localStorage.setItem("cart",JSON.stringify(cart));
updateCartCount();
alert("Added!");
}

function displayCart(){
let c = document.getElementById("cart-items");
if(!c) return;

c.innerHTML = "";

if(cart.length === 0){
c.innerHTML = "<h3>Cart Empty</h3>";
return;
}

cart.forEach((i,index)=>{
c.innerHTML += `
<div class="item">
<img src="${i.image}">
<p>${i.name}</p>
<button onclick="removeItem(${index})">X</button>
</div>
`;
});
}

function removeItem(i){
cart.splice(i,1);
localStorage.setItem("cart",JSON.stringify(cart));
displayCart();
updateCartCount();
}

function checkoutWhatsApp(){
let msg = "Hello SH INFOSOLUTIONS,%0AI want:%0A";
cart.forEach(i=>{
msg += "• "+i.name+"%0A";
});
window.open("https://wa.me/919824003122?text="+msg,"_blank");
}

document.addEventListener("DOMContentLoaded",()=>{
updateCartCount();
displayCart();
});