// Products Data

const products = [

{
id:1,
name:"BMW M4",
price:8000000,
image:"bmw.jpg"
},

{
id:2,
name:"Audi R8",
price:12000000,
image:"audi.jpg"
},

{
id:3,
name:"Mercedes AMG",
price:9500000,
image:"mercedes.jpg"
},

{
id:4,
name:"Ferrari 488",
price:25000000,
image:"ferrari.jpg"
},

{
id:5,
name:"Lamborghini Huracan EVO",
price:40000000,
image:"lamborghini.jpg"
},

{
id:6,
name:"Porsche 911 Turbo S",
price:33500000,
image:"porsche.jpg"
},

{
id:7,
name:"Rolls Royce Ghost",
price:80000000,
image:"rollsroyce.jpg"
},

{
id:8,
name:"Bentley Continental GT",
price:52000000,
image:"bentley.jpg"
},

{
id:9,
name:"McLaren 720S",
price:46500000,
image:"mclaren.jpg"
},

{
id:10,
name:"Aston Martin DB12",
price:48000000,
image:"astonmartin.jpg"
},

{
id:11,
name:"BMW X7",
price:13500000,
image:"bmwx7.jpg"
},

{
id:12,
name:"Audi Q8",
price:11500000,
image:"audiq8.jpg"
},

{
id:13,
name:"Mercedes G-Class",
price:25500000,
image:"gwagon.jpg"
},

{
id:14,
name:"Ferrari SF90",
price:75000000,
image:"sf90.jpg"
},

{
id:15,
name:"Lamborghini Aventador",
price:65000000,
image:"aventador.jpg"
},

{
id:16,
name:"Porsche Taycan",
price:21000000,
image:"taycon.jpg"
},

{
id:17,
name:"Jaguar F-Type",
price:11000000,
image:"jaguar.jpg"
},

{
id:18,
name:"Tesla Model S",
price:15000000,
image:"tesla.jpg"
},

{
id:19,
name:"BMW i8",
price:26000000,
image:"bmwi8.jpg"
}


];

// Product Container

const productContainer = document.getElementById("product-container");

// Display Products

function displayProducts(){

productContainer.innerHTML="";

products.forEach((product)=>{

productContainer.innerHTML +=`

<div class="card">

<img src="${product.image}">

<div class="card-content">

<h3>${product.name}</h3>

<p class="price">₹${product.price.toLocaleString()}</p>

<button onclick="addToCart(${product.id})">

Add To Cart

</button>

</div>

</div>

`;

});

}

// Add To Cart

function addToCart(id){

const product = products.find(item=>item.id===id);

let cart = JSON.parse(localStorage.getItem("cart")) || [];

cart.push(product);

localStorage.setItem("cart",JSON.stringify(cart));

updateCartCount();

alert(product.name + " Added Successfully");

}

// Update Cart Count

function updateCartCount(){

let cart = JSON.parse(localStorage.getItem("cart")) || [];

document.getElementById("count").innerText = cart.length;

}

// Page Load

displayProducts();

updateCartCount();