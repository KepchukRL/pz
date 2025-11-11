document.addEventListener('DOMContentLoaded', function() {
  const button1 = document.getElementById('button1');
  const button2 = document.getElementById('button2');
  const products = document.querySelectorAll('.tovar');
  const productis = document.querySelectorAll('.abt');
  const productils = document.querySelectorAll('.opisa');

  button1.addEventListener('click', function() {
    button1.classList.add('active');
    button2.classList.remove('active');
    products.forEach(product => {
      product.classList.remove('modified'); // Возвращаем исходный вид
    });
    productis.forEach(product => {
      product.classList.remove('modified'); // Возвращаем исходный вид
    });
    productils.forEach(product => {
      product.classList.remove('modified'); // Возвращаем исходный вид
    });
  });

  button2.addEventListener('click', function() {
    button2.classList.add('active');
    button1.classList.remove('active');
    products.forEach(product => {
      product.classList.add('modified'); // Применяем изменения
    });
     productis.forEach(product => {
      product.classList.add('modified'); // Применяем изменения
    });
     productils.forEach(product => {
      product.classList.add('modified'); // Применяем изменения
    });
  });
});