// ==========================================================
// Mama's Kitchen – Shopping Cart
// The HTML and CSS are done. Your job: make it work!
// ==========================================================

// 1. THE DATA
// Use these products, or replace them with your own (at least 8).
/*const products = [
  { id: 1, name: "Jollof Rice", price: 2500, category: "Rice", emoji: "🍛", available: true },
  { id: 2, name: "Fried Rice", price: 2500, category: "Rice", emoji: "🍚", available: true },
  { id: 3, name: "Suya", price: 1500, category: "Grill", emoji: "🍢", available: true },
  { id: 4, name: "Pounded Yam & Egusi", price: 3000, category: "Swallow", emoji: "🍲", available: false },
  { id: 5, name: "Puff-Puff", price: 500, category: "Snacks", emoji: "🍩", available: true },
  { id: 6, name: "Chicken Wings", price: 3500, category: "Grill", emoji: "🍗", available: true },
  { id: 7, name: "Amala & Ewedu", price: 2800, category: "Swallow", emoji: "🥣", available: true },
  { id: 8, name: "Meat Pie", price: 800, category: "Snacks", emoji: "🥧", available: true }
];

// The cart starts empty. Each item could look like:
// { id: 1, name: "Jollof Rice", price: 2500, emoji: "🍛", quantity: 2 }
let cart = [];
let selectedCategory = "All";

const DELIVERY_FEE = 1000;
const FREE_DELIVERY_FROM = 10000;


// 2. SELECT THE ELEMENTS YOU NEED
// TODO: use document.querySelector to select:
// #product-grid, #search, the .filter-btn buttons, #no-results,
// #cart-count, #cart-items, #cart-empty, #subtotal, #delivery,
// #delivery-note, #total, #checkout and #clear-cart


// 3. SHOW THE PRODUCTS
// TODO: write a function renderProducts(list) that:
//  - clears #product-grid
//  - creates one .product-card per product (copy the structure of the sample card in index.html)
//  - adds the "sold-out" class and disables the button if the product isn't available
//  - gives each "Add to cart" button a click listener that calls addToCart(product.id)
//  - shows #no-results when the list is empty


// 4. ADD TO CART
// TODO: write a function addToCart(id) that:
//  - finds the product with that id (hint: find)
//  - if it's already in the cart, adds 1 to its quantity
//  - otherwise, pushes it into the cart with quantity: 1
//  - then calls renderCart()


// 5. SHOW THE CART
// TODO: write a function renderCart() that:
//  - clears #cart-items
//  - shows #cart-empty and disables #checkout when the cart is empty
//  - creates one .cart-item per cart item (copy the sample in index.html)
//  - each item's total = price × quantity
//  - updates #cart-count with the total number of items (add up the quantities!)
//  - calls updateSummary()


// 6. QUANTITY AND REMOVE BUTTONS
// TODO: make + increase the quantity, − decrease it,
// and remove the item when its quantity reaches 0.
// TODO: make the ✕ button remove the item completely.
// Remember to call renderCart() after every change.


// 7. ORDER SUMMARY
// TODO: write a function updateSummary() that:
//  - calculates the subtotal (price × quantity for every item)
//  - delivery is ₦0 if the subtotal is ₦10,000 or more, otherwise ₦1,000
//    (and ₦0 if the cart is empty)
//  - shows "Add ₦___ more for free delivery" or "You get free delivery! 🎉"
//  - total = subtotal + delivery
// Tip: (2500).toLocaleString() gives "2,500"


// 8. SEARCH AND CATEGORY FILTERS
// TODO: when the user types in #search, show only matching products.
// TODO: when a .filter-btn is clicked, show only that category ("All" shows everything),
//       and move the "active" class to the clicked button.
function filterProducts(category) {
  selectedCategory = category;
  renderProducts(products);
}

// 9. CLEAR CART AND CHECKOUT
// TODO: #clear-cart empties the cart.
// TODO: #checkout shows a thank-you message with the total, then empties the cart.


// 10. START
// TODO: call renderProducts(products) and renderCart() when the page loads.

*/



// ==========================================================
// Mama's Kitchen – Shopping Cart
// ==========================================================


// 1. THE DATA

const products = [
  {
    id: 1,
    name: "Jollof Rice",
    price: 2500,
    category: "Rice",
    emoji: "🍛",
    available: true
  },

  {
    id: 2,
    name: "Fried Rice",
    price: 2500,
    category: "Rice",
    emoji: "🍚",
    available: true
  },

  {
    id: 3,
    name: "Suya",
    price: 1500,
    category: "Grill",
    emoji: "🍢",
    available: true
  },

  {
    id: 4,
    name: "Pounded Yam & Egusi",
    price: 3000,
    category: "Swallow",
    emoji: "🍲",
    available: false
  },

  {
    id: 5,
    name: "Puff-Puff",
    price: 500,
    category: "Snacks",
    emoji: "🍩",
    available: true
  },

  {
    id: 6,
    name: "Chicken Wings",
    price: 3500,
    category: "Grill",
    emoji: "🍗",
    available: true
  },

  {
    id: 7,
    name: "Amala & Ewedu",
    price: 2800,
    category: "Swallow",
    emoji: "🥣",
    available: true
  },

  {
    id: 8,
    name: "Meat Pie",
    price: 800,
    category: "Snacks",
    emoji: "🥧",
    available: true
  }
];


// 2. CART VARIABLES

let cart = [];

let selectedCategory = "All";


const DELIVERY_FEE = 1000;

const FREE_DELIVERY_FROM = 10000;



// 3. SELECT HTML ELEMENTS

const productGrid = document.querySelector("#product-grid");

const searchInput = document.querySelector("#search");

const filterButtons = document.querySelectorAll(".filter-btn");

const noResults = document.querySelector("#no-results");

const cartCount = document.querySelector("#cart-count");

const cartItems = document.querySelector("#cart-items");

const cartEmpty = document.querySelector("#cart-empty");

const subtotalElement = document.querySelector("#subtotal");

const deliveryElement = document.querySelector("#delivery");

const deliveryNote = document.querySelector("#delivery-note");

const totalElement = document.querySelector("#total");

const checkoutButton = document.querySelector("#checkout");

const clearCartButton = document.querySelector("#clear-cart");

const cartToggle = document.querySelector("#cart-toggle");

const cartSection = document.querySelector("#cart");



// HELPER FUNCTION: FORMAT NAIRA

function formatPrice(amount) {

  return "₦" + amount.toLocaleString("en-NG");

}



// 4. DISPLAY PRODUCTS

function renderProducts(list) {

  // Clear existing products
  productGrid.innerHTML = "";


  // Show or hide the no-results message
  noResults.classList.toggle("hidden", list.length !== 0);


  // Loop through every product
  list.forEach(product => {

    // Create product card
    const card = document.createElement("article");
    card.classList.add("product-card");

    // Check if product is available
    if (!product.available) {
      card.classList.add("sold-out");
    }

    // Create product image
    const image = document.createElement("div");
    image.classList.add("product-image");
    image.textContent = product.emoji;

    // Create product body
    const body = document.createElement("div");
    body.classList.add("product-body");

    // Product category
    const category = document.createElement("span");
    category.classList.add("product-category");
    category.textContent = product.category;

    // Product name
    const name = document.createElement("h3");
    name.classList.add("product-name");
    name.textContent = product.name;

    // Product price
    const price = document.createElement("p");
    price.classList.add("product-price");
    price.textContent = formatPrice(product.price);

    // Add to cart button
    const button = document.createElement("button");
    button.classList.add("btn", "btn-primary", "add-btn");
    button.type = "button";
    button.dataset.id = product.id;

    // Check availability
    if (product.available) {
      button.textContent = "Add to cart";
      button.addEventListener("click", () => {
        addToCart(product.id);
      });
    } else {
      button.textContent = "Sold out";
      button.disabled = true;
    }


    // Put everything together
    body.append(category, name, price, button);
    card.append(image, body);
    productGrid.appendChild(card);
  });
}



// 5. ADD PRODUCT TO CART

function addToCart(id) {

  // Find the selected product
  const product = products.find(item => item.id === id);

  // Prevent unavailable products from being added
  if (!product || !product.available) {
    return;
  }

  // Check if product already exists in cart
  const existingItem = cart.find(item => item.id === id);
  if (existingItem) {
    // Increase quantity
    existingItem.quantity++;
  } else {
    // Add new product to cart
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      emoji: product.emoji,
      quantity: 1
    });
  }

  // Update cart display
  renderCart();
}



// 6. DISPLAY CART

function renderCart() {

  // Clear previous cart items
  cartItems.innerHTML = "";

  // Check if cart is empty
  if (cart.length === 0) {
    cartEmpty.classList.remove("hidden");
    checkoutButton.disabled = true;
  } else {
    cartEmpty.classList.add("hidden");
    checkoutButton.disabled = false;
  }

  // Loop through cart items
  cart.forEach(item => {
    // Create list item
    const li = document.createElement("li");
    li.classList.add("cart-item");

    // Product image
    const image = document.createElement("div");
    image.classList.add("cart-item-image");
    image.textContent = item.emoji;

    // Product information
    const info = document.createElement("div");
    info.classList.add("cart-item-info");

    const name = document.createElement("h4");
    name.textContent = item.name;

    const price = document.createElement("p");
    price.classList.add("muted");
    price.textContent = formatPrice(item.price) + " each";

    // Quantity controls
    const qty = document.createElement("div");
    qty.classList.add("qty");

    const decreaseButton = document.createElement("button");
    decreaseButton.classList.add("qty-btn");
    decreaseButton.textContent = "−";
    decreaseButton.type = "button";
    decreaseButton.dataset.action = "decrease";
    decreaseButton.dataset.id = item.id;

    decreaseButton.setAttribute("aria-label", "Decrease quantity");

    const quantity = document.createElement("span");
    quantity.classList.add("qty-value");
    quantity.textContent = item.quantity;

    const increaseButton = document.createElement("button");
    increaseButton.classList.add("qty-btn");
    increaseButton.textContent = "+";
    increaseButton.type = "button";
    increaseButton.dataset.action = "increase";
    increaseButton.dataset.id = item.id;
    increaseButton.setAttribute("aria-label", "Increase quantity");

    qty.append(decreaseButton, quantity, increaseButton);

    // Append product information
    info.append(name, price, qty);

    // Right side of cart item
    const right = document.createElement("div");
    right.classList.add("cart-item-right");

    // Item total
    const itemTotal = document.createElement("p");
    itemTotal.classList.add("cart-item-total");
    itemTotal.textContent = formatPrice(item.price * item.quantity);

    // Remove button
    const removeButton = document.createElement("button");
    removeButton.classList.add("remove-btn");
    removeButton.textContent = "✕";
    removeButton.type = "button";
    removeButton.dataset.id = item.id;
    removeButton.setAttribute("aria-label", "Remove " + item.name);

    right.append(itemTotal, removeButton);


    // Put all elements together
    li.append(image, info, right);
    cartItems.appendChild(li);
  });


  // Calculate total number of items

  const totalItems = cart.reduce((sum, item) => {
    return sum + item.quantity;
  }, 0);


  // Update cart badge
  cartCount.textContent = totalItems;

  // Update order summary
  updateSummary();
}



// 7. INCREASE AND DECREASE QUANTITY

cartItems.addEventListener("click", function(event) {
  const button = event.target.closest("button");

  if (!button) {
    return;
  }

  const id = Number(button.dataset.id);

  // Handle quantity buttons
  if (button.dataset.action) {
    const item = cart.find(product => product.id === id);

    if (!item) {
      return;
    }

    if (button.dataset.action === "increase") {
      item.quantity++;
    }

    if (button.dataset.action === "decrease") {
      item.quantity--;

      // Remove item when quantity reaches zero
      if (item.quantity <= 0) {
        cart = cart.filter(product => product.id !== id);
      }
    }
  }

  // Handle remove button
  else if (button.classList.contains("remove-btn")) {
    cart = cart.filter(item => item.id !== id);
  }

  // Refresh cart
  renderCart();
});



// 8. UPDATE ORDER SUMMARY

function updateSummary() {

  // Calculate subtotal

  const subtotal = cart.reduce((sum, item) => {

    return sum + (item.price * item.quantity);

  }, 0);


  // Calculate delivery fee
  let delivery = 0;
  if (subtotal === 0) {
    delivery = 0;
  } else if (subtotal >= FREE_DELIVERY_FROM) {
    delivery = 0;
  } else {
    delivery = DELIVERY_FEE;
  }

  // Calculate total
  const total = subtotal + delivery;

  // Update HTML

  subtotalElement.textContent = formatPrice(subtotal);
  deliveryElement.textContent = formatPrice(delivery);
  totalElement.textContent = formatPrice(total);

  // Update delivery message
  if (subtotal === 0) {
    deliveryNote.textContent = "Add meals to get started.";
  }

  else if (subtotal >= FREE_DELIVERY_FROM) {
    deliveryNote.textContent = "You get free delivery! 🎉";
  }

  else {
    const remaining = FREE_DELIVERY_FROM - subtotal;
    deliveryNote.textContent =
      `Add ${formatPrice(remaining)} more for free delivery 🚚`;
  }
}



// 9. SEARCH PRODUCTS

function filterProducts() {
  const searchTerm = searchInput.value.toLowerCase().trim();

  // Filter by category and search term

  const filteredProducts = products.filter(product => {
    const matchesCategory =

      selectedCategory === "All" ||
      product.category === selectedCategory;

    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm);
    return matchesCategory && matchesSearch;
  });


  // Display filtered products
  renderProducts(filteredProducts);
}

// Listen for search input
searchInput.addEventListener("input", filterProducts);


// 10. CATEGORY FILTERS

filterButtons.forEach(button => {
  button.addEventListener("click", function() {

    // Get selected category
    selectedCategory = this.dataset.category;

    // Remove active class from all buttons
    filterButtons.forEach(btn => {
      btn.classList.remove("active");
    });

    // Add active class to clicked button
    this.classList.add("active");

    // Display matching products
    filterProducts();
  });
});


// 11. CLEAR CART
clearCartButton.addEventListener("click", function() {
  cart = [];
  renderCart();
});



// 12. CHECKOUT
checkoutButton.addEventListener("click", function() {
  if (cart.length === 0) {
    return;
  }

  // Calculate final total
  const subtotal = cart.reduce((sum, item) => {
    return sum + (item.price * item.quantity);
  }, 0);

  const delivery =
    subtotal >= FREE_DELIVERY_FROM ? 0 : DELIVERY_FEE;
  const total = subtotal + delivery;


  // Display thank-you message
  alert(
    `Thank you for ordering from Mama's Kitchen! 🎉\n\n` +
    `Your order total is ${formatPrice(total)}.\n\n` +
    `Your order has been received!`
  );


  // Empty cart after checkout
  cart = [];
  renderCart();
});



// 13. CART BUTTON
cartToggle.addEventListener("click", function() {
  cartSection.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
});



// 14. START THE APPLICATION
renderProducts(products);
renderCart();
