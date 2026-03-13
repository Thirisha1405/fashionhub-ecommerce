let cart = JSON.parse(localStorage.getItem("cart")) || []

let total = 0

function showCart(){

const container=document.getElementById("cartItems")

container.innerHTML=""

total=0

cart.forEach((item,index)=>{

const div=document.createElement("div")

div.innerHTML=`

<img src="${item.img}" width="100">

<h3>${item.name}</h3>

<p>₹${item.price}</p>

<div class="cart-buttons">

<button onclick="decreaseQty(${index})">-</button>

<span>${item.qty}</span>

<button onclick="increaseQty(${index})">+</button>

<button onclick="removeItem(${index})">Remove</button>
</div>

<hr>

`

container.appendChild(div)

total += item.price *item.qty

})

document.getElementById("total").innerText = total

}

function increaseQty(index){

cart[index].qty++

localStorage.setItem("cart",JSON.stringify(cart))

showCart()

}

function decreaseQty(index){

if(cart[index].qty > 1){

cart[index].qty--

}

localStorage.setItem("cart",JSON.stringify(cart))

showCart()

}

function removeItem(index){

cart.splice(index,1)

localStorage.setItem("cart",JSON.stringify(cart))

showCart()

}

function checkout(){

window.location.href="checkout.html"

}

showCart()