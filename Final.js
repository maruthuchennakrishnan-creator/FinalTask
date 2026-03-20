let products = [];
let cart = [];

const productContainer = document.getElementById("products");
const searchInput = document.getElementById("search");
const categorySelect = document.getElementById("category");
const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");
const total = document.getElementById("total");
const loader = document.getElementById("loader");

//  Fetch Products
fetch("https://fakestoreapi.com/products")
  .then(res => res.json())
  .then(data => {
    products = data;
    loader.style.display = "none";
    displayProducts(products);
  })
  .catch(err => {
    loader.innerText = "Error loading data!";
  });

// Display Products
function displayProducts(data) {
  productContainer.innerHTML = "";

  data.map(item => {
    let card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <img src="${item.image}">
      <h4>${item.title.substring(0,50)}</h4>
      <p>$${item.price}</p>
      <p>${item.category}</p>
      <p>⭐ ${item.rating.rate}</p>
      <button onclick="addToCart(${item.id})">Add to Cart</button>
    `;

    productContainer.appendChild(card);
  });
}

//  Search Filter
searchInput.addEventListener("input", () => {
  filterProducts();
});

//  Category Filter
categorySelect.addEventListener("change", () => {
  filterProducts();
});

function filterProducts() {
  let search = searchInput.value.toLowerCase();
  let category = categorySelect.value;

  let filtered = products.filter(p => {
    return (
      p.title.toLowerCase().includes(search) &&
      (category === "all" || p.category === category)
    );
  });

  displayProducts(filtered);
}

//  Sorting
document.getElementById("lowHigh").onclick = () => {
  let sorted = [...products].sort((a,b) => a.price - b.price);
  displayProducts(sorted);
};

document.getElementById("highLow").onclick = () => {
  let sorted = [...products].sort((a,b) => b.price - a.price);
  displayProducts(sorted);
};

//  Add to Cart
function addToCart(id) {
  let item = products.find(p => p.id === id);

  let existing = cart.find(c => c.id === id);

  if(existing) {
    existing.qty++;
  } else {
    cart.push({...item, qty:1});
  }

  updateCart();
}

// Update Cart
function updateCart() {
  cartItems.innerHTML = "";

  cart.map(item => {
    let div = document.createElement("div");
    div.className = "cart-item";

    div.innerHTML = `
      ${item.title.substring(0,20)} 
      x${item.qty} - $${item.price}
      <button onclick="removeItem(${item.id})">❌</button>
    `;

    cartItems.appendChild(div);
  });

  cartCount.innerText = cart.length;

  let totalPrice = cart.reduce((sum, item) => {
    return sum + item.price * item.qty;
  }, 0);

  total.innerText = totalPrice.toFixed(2);
}
