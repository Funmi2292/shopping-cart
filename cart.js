// Select all cart items and total price
const cartItems = document.querySelectorAll('.cart-item');
const totalPriceEl = document.getElementById('total-price');

// Function to update total price
function updateTotal() {
  let total = 0;
  document.querySelectorAll('.cart-item').forEach(item => {
    const price = parseFloat(item.querySelector('.item-price').textContent);
    const quantity = parseInt(item.querySelector('.item-quantity').textContent);
    total += price * quantity;
  });
  totalPriceEl.textContent = total;
}

// Add functionality for each cart item
cartItems.forEach(item => {
  const plusBtn = item.querySelector('.plus');
  const minusBtn = item.querySelector('.minus');
  const quantityEl = item.querySelector('.item-quantity');
  const deleteBtn = item.querySelector('.delete');
  const likeBtn = item.querySelector('.like');

  // Increase quantity
  plusBtn.addEventListener('click', () => {
    quantityEl.textContent = parseInt(quantityEl.textContent) + 1;
    updateTotal();
  });

  // Decrease quantity
  minusBtn.addEventListener('click', () => {
    if (parseInt(quantityEl.textContent) > 1) {
      quantityEl.textContent = parseInt(quantityEl.textContent) - 1;
      updateTotal();
    }
  });

  // Delete item
  deleteBtn.addEventListener('click', () => {
    item.remove();
    updateTotal();
  });

  // Like/unlike item
  likeBtn.addEventListener('click', () => {
    likeBtn.classList.toggle('liked');
  });
});

// Initial total calculation
updateTotal();
