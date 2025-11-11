let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;

document.addEventListener('DOMContentLoaded', function () {
  if (!currentUser) {
    window.location.href = 'auth.html';
  }

  document.getElementById('profile-name').textContent = currentUser.name;
  document.getElementById('profile-email').textContent = currentUser.email;
  document.getElementById('profile-phone').textContent = currentUser.phone;

  document.getElementById('logout-btn').addEventListener('click', function () {
    localStorage.removeItem('currentUser');
    window.location.href = 'profile.html';
  });
});