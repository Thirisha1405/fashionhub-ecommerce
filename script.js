const products=[

{name:"Men T-Shirt",price:299,category:"men",img:"images/men_tshirt.jpg"},
{name:"Men Hoodie",price:799,category:"men",img:"images/men_hoodie.avif"},
{name:"Men Jeans",price:999,category:"men",img:"images/men_jeans.jpg"},
{name:"Men Jacket",price:1499,category:"men",img:"images/men_jacket.jpg"},
{name:"Men shirt",price:499,category:"men",img:"images/men_shirt.webp"},

{name:"Women Dress",price:399,category:"women",img:"images/women_dress.webp"},
{name:"Women Jacket",price:1099,category:"women",img:"images/women_jacket.jpg"},
{name:"Women Top",price:499,category:"women",img:"images/women_top.jpg"},
{name:"Women Jeans",price:999,category:"women",img:"images/women_jeans.webp"},
{name:"Women kurti",price:899,category:"women",img:"images/women_kurti.webp"},

{name:"Kids Hoodie",price:599,category:"kids",img:"images/kids_hoodie.webp"},
{name:"Kids Comboset",price:999,category:"kids",img:"images/kids_comboset.webp"},
{name:"Kids tshirt",price:399,category:"kids",img:"images/kids_tshirt.webp"},
{name:"Kids shorts",price:299,category:"kids",img:"images/kids_shorts.webp"},

];

let filteredProducts = products;


// Show products
function showProducts(){

const container = document.getElementById("products");

if(!container) return;

container.innerHTML = "";

filteredProducts.forEach(p => {

const div = document.createElement("div");

div.className = "product";

div.innerHTML = `
<img src="${p.img}">
<h3>${p.name}</h3>
<p>₹${p.price}</p>
<button onclick="addCart('${p.name}',${p.price},'${p.img}')">
Add to Cart
</button>
`;

container.appendChild(div);

});

}


// Category filter
function filterProducts(category){

if(category === "all"){

filteredProducts = products;

}else{

filteredProducts = products.filter(p => p.category === category);

}

showProducts();

}


// Search
function searchProduct(){

let search = document.getElementById("searchInput").value.toLowerCase();

filteredProducts = products.filter(p =>
p.name.toLowerCase().includes(search)
);

showProducts();

}


// Add to cart
function addCart(name,price,img){

let cart = JSON.parse(localStorage.getItem("cart")) || [];

cart.push({name,price,img,qty:1});

localStorage.setItem("cart",JSON.stringify(cart));

updateCartCount();

alert("Product added to cart");

}


// Update cart count
function updateCartCount(){

let cart = JSON.parse(localStorage.getItem("cart")) || [];

let cartCount = document.getElementById("cartCount");

if(cartCount){

cartCount.innerText = cart.length;

}

}


// Run when page loads
updateCartCount();

showProducts();

