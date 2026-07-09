// Get Cart Data
let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartContainer = document.getElementById("cart-container");
const totalElement = document.getElementById("total");

// Load Cart Items
function loadCart() {

    cartContainer.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {
        cartContainer.innerHTML = `
            <h2 class="empty">🛒 Your Cart is Empty</h2>
        `;
        totalElement.innerText = "0";
        return;
    }

    cart.forEach((item, index) => {

        total += item.price;

        cartContainer.innerHTML += `
        <div class="cart-item">

            <img src="${item.image}" alt="${item.name}">

            <h3>${item.name}</h3>

            <p>₹${item.price.toLocaleString()}</p>

            <button onclick="removeItem(${index})">
                Remove
            </button>

        </div>
        `;
    });

    totalElement.innerText = total.toLocaleString();
}

// Remove Item
function removeItem(index) {

    cart.splice(index, 1);

    localStorage.setItem("cart", JSON.stringify(cart));

    loadCart();
}

// Page Load
loadCart();