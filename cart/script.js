
// Check whether user is logged in
let currUser = localStorage.getItem("currUser");

if (!currUser) {
  window.location.href = "../login/login.html";
}

// Get cart products from localStorage
let cart = JSON.parse(localStorage.getItem("cart") || "[]");

// HTML elements
let cartItems = document.getElementById("cart-items");
let checkoutList = document.getElementById("checkout-list");
let cartTotal = document.getElementById("cart-total");
let checkoutBtn = document.getElementById("checkout-btn");

// Display all cart products
function displayCart() {
  cartItems.innerHTML = "";
  checkoutList.innerHTML = "";

  let total = 0;

  if (cart.length === 0) {
    cartItems.innerHTML = `
      <div class="empty-cart">
        <h2>Your cart is empty!</h2>
        <p>Add some products to your cart.</p>
        <a href="../shop/index.html">Continue Shopping</a>
      </div>
    `;

    checkoutList.innerHTML = "<p>Your cart is empty.</p>";
    cartTotal.innerText = "$0.00";
    checkoutBtn.disabled = true;
    return;
  }

  checkoutBtn.disabled = false;

  cart.forEach((item) => {
    let quantity = Number(item.quantity) || 1;
    let price = Number(item.price) || 0;
    let subtotal = price * quantity;

    total += subtotal;

    // Product card
    let card = document.createElement("div");
    card.className = "product-card";

    card.innerHTML = `
      <div class="product-image-wrap">
        <img src="${item.image}" alt="${item.title}">
      </div>

      <div class="product-info">
        <p><strong>Title:</strong> ${item.title}</p>
        <p><strong>Price:</strong> $${price.toFixed(2)}</p>

        <div class="quantity-control">
          <button class="quantity-btn decrease-btn">-</button>
          <span>${quantity}</span>
          <button class="quantity-btn increase-btn">+</button>
        </div>

        <p><strong>Subtotal:</strong> $${subtotal.toFixed(2)}</p>
      </div>

      <button class="remove-btn" data-id="${item.id}">
        Remove From Cart
      </button>
    `;

    // Increase quantity
    card.querySelector(".increase-btn").addEventListener("click", () => {
      updateQuantity(item.id, 1);
    });

    // Decrease quantity
    card.querySelector(".decrease-btn").addEventListener("click", () => {
      updateQuantity(item.id, -1);
    });

    cartItems.appendChild(card);

    // Checkout list item
    let checkoutItem = document.createElement("div");
    checkoutItem.className = "checkout-item";

    checkoutItem.innerHTML = `
      <span>${quantity} x ${item.title}</span>
      <span>$${subtotal.toFixed(2)}</span>
    `;

    checkoutList.appendChild(checkoutItem);
  });

  // Update total
  cartTotal.innerText = "$" + total.toFixed(2);

  // Remove product event
  document.querySelectorAll(".remove-btn").forEach((button) => {
    button.addEventListener("click", () => {
      let productId = Number(button.dataset.id);
      removeFromCart(productId);
    });
  });
}

// Update product quantity
function updateQuantity(id, change) {
  let product = cart.find((item) => item.id === id);

  if (!product) return;

  product.quantity += change;

  // Remove product if quantity becomes zero
  if (product.quantity <= 0) {
    removeFromCart(id);
    return;
  }

  localStorage.setItem("cart", JSON.stringify(cart));

  displayCart();
}

// Remove product from cart
function removeFromCart(id) {
  cart = cart.filter((item) => item.id !== id);

  localStorage.setItem("cart", JSON.stringify(cart));

  displayCart();
}

// Razorpay Checkout
checkoutBtn.addEventListener("click", function () {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  // Calculate cart total
  let total = cart.reduce((sum, item) => {
    return sum + Number(item.price) * Number(item.quantity || 1);
  }, 0);

  let options = {
    key: "YOUR_RAZORPAY_KEY_ID",

    amount: Math.round(total * 100),

    currency: "INR",

    name: "MeShop",
    description: "Shopping Cart Payment",

    handler: function (response) {
      alert("Payment Successful!");

      console.log("Payment ID:", response.razorpay_payment_id);

      localStorage.removeItem("cart");

      cart = [];

      displayCart();

      window.location.href = "../shop/index.html";
    },

    prefill: {
      name: "",
      email: ""
    },

    theme: {
      color: "#000000"
    }
  };

  let paymentObject = new Razorpay(options);

  paymentObject.open();
});

// Initial display
displayCart();
