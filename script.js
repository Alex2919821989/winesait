// Элементы
const showRegisterBtn = document.getElementById('show-register');
const showLoginBtn = document.getElementById('show-login');
const registerForm = document.getElementById('register-form');
const loginForm = document.getElementById('login-form');
const authMessage = document.getElementById('auth-message');
const authSection = document.getElementById('auth-section');
const mainSection = document.getElementById('main-section');
const welcomeMessage = document.getElementById('welcome-message');
const themeToggle = document.getElementById('theme-toggle');
const resetBtn = document.getElementById('reset-data');
const logoutBtn = document.getElementById('logout-btn');

// Пользователи
let users = JSON.parse(localStorage.getItem('users'));
if (!Array.isArray(users)) users = [];  // Если данных нет или не массив

let currentUser = JSON.parse(localStorage.getItem('currentUser'));

// Авто-вход
if(currentUser){
  showMainSection(currentUser);
}

// Переключение форм
showRegisterBtn.addEventListener('click', () => {
  registerForm.classList.remove('hidden');
  loginForm.classList.add('hidden');
  showRegisterBtn.classList.add('active');
  showLoginBtn.classList.remove('active');
  authMessage.textContent = '';
});

showLoginBtn.addEventListener('click', () => {
  loginForm.classList.remove('hidden');
  registerForm.classList.add('hidden');
  showLoginBtn.classList.add('active');
  showRegisterBtn.classList.remove('active');
  authMessage.textContent = '';
});

// Показываем главную секцию
function showMainSection(user){
  authSection.classList.add('hidden');
  mainSection.classList.remove('hidden');
  welcomeMessage.textContent = `Добро пожаловать, ${user.username}!`;
}

// Регистрация
registerForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const username = document.getElementById('reg-username').value.trim();
  const email = document.getElementById('reg-email').value.trim();
  const password = document.getElementById('reg-password').value.trim();

  // Проверка уникальности (без учета регистра)
  const existUser = users.find(u => u.username.toLowerCase() === username.toLowerCase() || u.email.toLowerCase() === email.toLowerCase());
  if(existUser){
    authMessage.style.color = '#ff6f61';
    authMessage.textContent = 'Пользователь уже существует! Войдите.';
    return;
  }

  const newUser = { username, email, password };
  users.push(newUser);
  localStorage.setItem('users', JSON.stringify(users));
  localStorage.setItem('currentUser', JSON.stringify(newUser));
  showMainSection(newUser);
});

// Авторизация
loginForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const username = document.getElementById('login-username').value.trim();
  const password = document.getElementById('login-password').value.trim();

  const user = users.find(u => u.username.toLowerCase() === username.toLowerCase() && u.password === password);
  if(user){
    localStorage.setItem('currentUser', JSON.stringify(user));
    showMainSection(user);
  } else {
    authMessage.style.color = '#ff6f61';
    authMessage.textContent = 'Данные не найдены. Зарегистрируйтесь на сайте!';
  }
});

// Сброс данных
resetBtn.addEventListener('click', () => {
  localStorage.removeItem('users');
  localStorage.removeItem('currentUser');
  users = [];
  currentUser = null;
  authMessage.style.color = '#0f0';
  authMessage.textContent = 'Данные очищены. Можете регистрироваться заново.';
  registerForm.classList.remove('hidden');
  loginForm.classList.add('hidden');
  showRegisterBtn.classList.add('active');
  showLoginBtn.classList.remove('active');
});

// Выход
logoutBtn.addEventListener('click', () => {
  localStorage.removeItem('currentUser');
  currentUser = null;
  mainSection.classList.add('hidden');
  authSection.classList.remove('hidden');
  authMessage.style.color = '#0f0';
  authMessage.textContent = 'Вы вышли. Можете войти или зарегистрироваться.';
  registerForm.classList.remove('hidden');
  loginForm.classList.add('hidden');
  showRegisterBtn.classList.add('active');
  showLoginBtn.classList.remove('active');
});

// Тема
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('light-theme');
});
