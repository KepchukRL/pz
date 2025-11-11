let users = JSON.parse(localStorage.getItem('users')) || [];

document.addEventListener('DOMContentLoaded', function () {
  document.getElementById('register-form').addEventListener('submit', function (e) {
    e.preventDefault();
    const email = document.getElementById('register-email').value;
    const phone = document.getElementById('register-phone').value;
    const name = document.getElementById('register-name').value;
    const password = document.getElementById('register-password').value;
    const confirmPassword = document.getElementById('register-confirm-password').value;
    if (password !== confirmPassword) {
      alert('Пароли не совпадают!');
      return;
    }
    const exists = users.some(u => u.email === email);
    if (exists) {
      alert('Пользователь с таким email уже существует!');
      return;
    }
    users.push({ email, phone, name, password });
    localStorage.setItem('users', JSON.stringify(users));
    window.location.href = 'profile.html';
  });
});