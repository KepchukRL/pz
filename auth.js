let users = JSON.parse(localStorage.getItem('users')) || [];
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;

document.addEventListener('DOMContentLoaded', function () {
  if (currentUser) {
    window.location.href = 'profile.html';
  }

  document.getElementById('login-form').addEventListener('submit', function (e) {
    e.preventDefault();
    const email = document.getElementById('login-email').value;
    const phone = document.getElementById('login-phone').value;
    const password = document.getElementById('login-password').value;
    const user = users.find(u => u.email === email && u.phone === phone && u.password === password);
    if (user) {
      currentUser = { email: user.email, name: user.name, phone: user.phone };
      localStorage.setItem('currentUser', JSON.stringify(currentUser));
      window.location.href = 'profile.html';
    } else {
      alert('Неверные данные!');
    }
  });
});