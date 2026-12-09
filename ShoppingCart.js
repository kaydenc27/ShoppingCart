const animalListings = [
  { name: "Labrador", cost: 2800, size: "Medium", img: "Labrador.png" },
  { name: "Husky", cost: 3000, size: "Medium", img: "husky.webp" },
  { name: "Rotweiler", cost: 2500, size: "Medium", img: "Rottweiler.webp" },
  { name: "Golden Retriever", cost: 2750, size: "Medium", img: "Golden Retriever.jpeg" },
  { name: "Chihuahua", cost: 3100, size: "Small", img: "Chihuahua.jpg" },
  { name: "Pomeranian", cost: 2100, size: "Small", img: "Pomeranian.avif" },
  { name: "Pug", cost: 850, size: "Small", img: "Pug.jpg" },
  { name: "German Shepherd", cost: 2600, size: "Large", img: "German Shepherd.avif" },
  { name: "Shih Tzu", cost: 5000, size: "Small", img: "Shih Tzu.webp" },
  { name: "French Bulldog", cost: 4000, size: "Small", img: "French Bulldog.webp" },
  { name: "Dachshund", cost: 1000, size: "Small", img: "Dachshund.jpg" },
  { name: "Akita", cost: 5000, size: "Medium", img: "Akita.avif" },
  { name: "Beagle", cost: 1800, size: "Medium", img: "Beagle.jpg" },
  { name: "Belgian Malinois", cost: 3000, size: "Large", img: "Belgian Malinois.webp" },
  { name: "Boston Terrier", cost: 2700, size: "Small", img: "Boston Terrier.jpg" },
  { name: "Cane Corso", cost: 3000, size: "Large", img: "Cane Corso.jpg" },
  { name: "Bulldog", cost: 1400, size: "Small", img: "Bulldog.jpg" },
  { name: "Dalmation", cost: 1600, size: "Medium", img: "Dalmation.avif" },
  { name: "Greyhound", cost: 2500, size: "Large", img: "Greyhound.jpg" },
  { name: "Mastiff", cost: 6000, size: "Large", img: "Mastiff.jpg" }
];

const container = document.querySelector(".container");
const cart = document.querySelector(".cart-items");
const showTotal = document.querySelector(".total");

let inCart = [];

function inject(item) {
  if (!container) return;
  container.insertAdjacentHTML(
    "beforeend",
    `<div class="card" itemSize="${item.size}" data-name="${item.name}">
      <h2 class="card-header">${item.name}</h2>
      <img class="img" src="${item.img}" alt="${item.name}" />
      <p>${item.size}</p>
      <p>$${item.cost}</p>
      <button class="btn" type="button">Add to Cart</button>
    </div>`
  );
}

animalListings.forEach(inject);

function filterItems(category) {
  const items = document.querySelectorAll("[itemSize]");
  items.forEach((item) => {
    if (item.getAttribute("itemSize") === category || category === "All") {
      item.style.display = "block";
    } else {
      item.style.display = "none";
    }
  });
}

if (container) {
  container.addEventListener("click", function (event) {
    const button = event.target.closest(".btn");
    if (!button) return;

    const card = button.closest(".card");
    const selectedName = card?.getAttribute("data-name");
    const addedItem = animalListings.find((item) => item.name === selectedName);

    if (!addedItem) return;

    inCart.push(addedItem);
    showCart();
  });
}

function showCart() {
  if (!cart) return;

  inCart = inCart.filter((item) => item && typeof item.name === "string");
  cart.innerHTML = "";
  let total = 0;

  inCart.forEach((item) => {
    const cost = Number(item.cost) || 0;
    cart.insertAdjacentHTML(
      "beforeend",
      `<div class="cart-item" data-name="${item.name}">
        <img src="${item.img}" alt="${item.name}" />
        <h3>${item.name}</h3>
        <p>$${cost.toFixed(2)}</p>
        <button class="btn-remove" type="button">Remove</button>
      </div>`
    );
    total += cost;
  });

  if (showTotal) {
    showTotal.textContent = `Total: $${total.toFixed(2)}`;
  }

  cart.querySelectorAll(".btn-remove").forEach((button) => {
    button.addEventListener("click", function (event) {
      const removeName = event.target.closest(".cart-item")?.getAttribute("data-name");
      const removeIndex = inCart.findIndex((item) => item.name === removeName);
      if (removeIndex !== -1) {
        inCart.splice(removeIndex, 1);
      }
      showCart();
    });
  });
}

function calculateTotal(cartItems = inCart) {
  return cartItems.reduce((sum, item) => {
    if (!item) return sum;
    const cost = Number(item.cost) || 0;
    const qty = Number(item.quantity) || 1;
    return sum + cost * qty;
  }, 0);
}