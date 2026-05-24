let cart = 0;

let cartItems = [];

const cartIcon =
document.querySelector(".cart");

const cartPopup =
document.getElementById("cartPopup");

/* CART TOGGLE */

cartIcon.addEventListener("click",()=>{

if(cartPopup.style.display==="block"){

cartPopup.style.display="none";

}else{

cartPopup.style.display="block";

}

});

/* LOGIN */

function openLogin(){

document.getElementById("loginPopup")
.style.display="flex";

}

function closeLogin(){

document.getElementById("loginPopup")
.style.display="none";

}

function loginUser(){

alert("Login berhasil");

closeLogin();

}

/* SELLER */

function openSeller(){

document.getElementById("sellerPopup")
.style.display="flex";

}

function closeSeller(){

document.getElementById("sellerPopup")
.style.display="none";

}

/* DAFTAR SELLER */

function kirimSeller(){

let nama =
document.getElementById("sellerNama").value;

let daerah =
document.getElementById("sellerDaerah").value;

let produk =
document.getElementById("sellerProduk").value;

let wa =
document.getElementById("sellerWa").value;

let rek =
document.getElementById("sellerRek").value;

let pesan =

`Halo Admin PASIGO,%0A%0A` +

`Saya ingin daftar seller PASIGO.%0A%0A` +

`Nama : ${nama}%0A` +

`Daerah : ${daerah}%0A` +

`Produk : ${produk}%0A` +

`WhatsApp : ${wa}%0A` +

`Rekening : ${rek}%0A%0A` +

`Mohon info langkah selanjutnya 🙏`;

window.open(

`https://wa.me/62895327715278?text=${pesan}`,

"_blank"

);

}

/* ADD CART */

function addToCart(
product,
price,
seller,
rekening
){

cart++;

document.getElementById("cart-count")
.innerText = cart;

cartItems.push({

product,
price,
seller,
rekening

});

renderCart();

alert(product + " berhasil masuk keranjang");

}

/* RENDER CART */

function renderCart(){

const cartContainer =
document.getElementById("cart-items");

cartContainer.innerHTML = "";

cartItems.forEach((item,index)=>{

cartContainer.innerHTML += `

<div class="cart-item">

<h4>${item.product}</h4>

<p>${item.price}</p>

<p>Seller : ${item.seller}</p>

<p>${item.rekening}</p>

</div>

`;

});

}

/* CHECKOUT */

function checkoutWA(){

if(cartItems.length===0){

alert("Keranjang kosong");

return;

}

let message =
"Halo Admin PASIGO,%0A%0A";

message +=
"Saya sudah checkout:%0A%0A";

cartItems.forEach((item,index)=>{

message +=
`${index+1}. ${item.product}%0A`;

message +=
`Harga : ${item.price}%0A`;

message +=
`Transfer : ${item.rekening}%0A%0A`;

});

message +=
"Saya akan mengirim bukti transfer.%0A";

message +=
"Mohon produk dikirim ke alamat rumah saya 🙏";

window.open(

`https://wa.me/62895327715278?text=${message}`,

"_blank"

);

}

/* CHAT SELLER */

function chatSeller(
product,
seller
){

let pesan =

`Halo ${seller},%0A%0A` +

`Saya ingin memesan produk ${product}.%0A%0A` +

`Mohon info pengiriman dan alamat toko 🙏`;

window.open(

`https://wa.me/62895327715278?text=${pesan}`,

"_blank"

);

}

/* SLIDE FOTO */

const galleries =
document.querySelectorAll(".small-gallery img");

galleries.forEach((img)=>{

img.addEventListener("click",function(){

const mainImage =
this.parentElement.previousElementSibling;

mainImage.src = this.src;

});

});