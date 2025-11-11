let cart = JSON.parse(localStorage.getItem('cart')) || [];

function addToCart(id, name, price, image, description) {
  const existingItem = cart.find(item => item.id === id);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ id, name, price, image, description, quantity: 1 });
  }

  localStorage.setItem('cart', JSON.stringify(cart));
  alert('Ого, это что работающий функционал корзины???У вас получилось добавить товар в корзину. Ухахааххахахахахахахахахах');
}

document.addEventListener('DOMContentLoaded', function () {
  const cartItems = document.getElementById('cart-items');
  cartItems.innerHTML = '';
  cart.forEach(item => {
    const cartItem = document.createElement('div');
    cartItem.classList.add('cart-item');
    cartItem.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <div class="cart-item-info">
       
        <p>${item.description}</p>
        <p>Цена: ${item.price} руб.</p>
        <div class="cart-item-controls">
          <button onclick="updateQuantity(${item.id}, -1)">-</button>
          <span>${item.quantity}</span>
          <button onclick="updateQuantity(${item.id}, 1)">+</button>
          <button onclick="removeItem(${item.id})">Удалить</button>
        </div>
      </div>
    `;
    cartItems.appendChild(cartItem);
  });
  updateTotal();

  document.getElementById('clear-cart').addEventListener('click', function () {
    cart = [];
    localStorage.setItem('cart', JSON.stringify(cart));
    showCart();
  });
});

function updateQuantity(id, delta) {
  const item = cart.find(i => i.id === id);
  if (item) {
    item.quantity += delta;
    if (item.quantity <= 0) cart = cart.filter(i => i.id !== id);
    localStorage.setItem('cart', JSON.stringify(cart));
    showCart();
  }
}

function removeItem(id) {
  cart = cart.filter(i => i.id !== id);
  localStorage.setItem('cart', JSON.stringify(cart));
  showCart();
}

function showCart() {
  const cartItems = document.getElementById('cart-items');
  cartItems.innerHTML = '';
  cart.forEach(item => {
    const cartItem = document.createElement('div');
    cartItem.classList.add('cart-item');
    cartItem.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <div class="cart-item-info">
        
        <p>${item.description}</p>
        <p>Цена: ${item.price} руб.</p>
        <div class="cart-item-controls">
          <button onclick="updateQuantity(${item.id}, -1)">-</button>
          <span>${item.quantity}</span>
          <button onclick="updateQuantity(${item.id}, 1)">+</button>
          <button onclick="removeItem(${item.id})">Удалить</button>
        </div>
      </div>
    `;
    cartItems.appendChild(cartItem);
  });
  updateTotal();
}

function updateTotal() {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  document.getElementById('cart-total').textContent = total;
}