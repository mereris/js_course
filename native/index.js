const correctLogin = "lalala1"
const correctPassword = "hjkfFJd7ssEQ8"
const passwordRegex= /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;

// стрелочная функция 
const showMessage = (text, type) => {
  const messageBox = document.getElementById('message-box');
  messageBox.textContent = text;
  messageBox.className = `message-box ${type}`; 
};

// именованная функция 
function handleSubmit(event) {
  event.preventDefault();   // чтобы страница не перезагружалась

  const loginValue = document.getElementById('login').value.trim();
  const passwordValue = document.getElementById('password').value;
  const remember = document.getElementById('remember').checked;

  // валидация данных
  if (loginValue.length < 7) {
    showMessage('Ошибка: логин должен быть не короче 7 символов', 'error');
    return;
  }
  if (!passwordRegex.test(passwordValue)) {
    showMessage('Ошибка: пароль должен быть от 8 символов и содержать латинские буквы с цифрами', 'error');
    return;
  }

  // проверка данных
  if (loginValue === correctLogin && passwordValue === correctPassword) {
    showMessage(`Добро пожаловать, ${loginValue}!`, 'success');
    saveData(loginValue, remember);
    // хранение данных
  } else {
    showMessage('Неверный логин или пароль', 'error');
  }
}
const storageKey = 'savedLogin';
// сохраняется только логин (пароль не хранится)
function saveData(login, remember) {
  if (remember) {
    // с галочкой сохраняется надолго
    localStorage.setItem(storageKey, login);
    sessionStorage.removeItem(storageKey);
  } else {
    // без галочки сохраняется только до закрытия вкладки
    sessionStorage.setItem(storageKey, login);
    localStorage.removeItem(storageKey);
  }
}
// чтение сохраненного логина
function loadData() {
  const fromLocal = localStorage.getItem(storageKey);
  if (fromLocal) {
    return { login: fromLocal, remember: true };
  }
  const fromSession = sessionStorage.getItem(storageKey);
  if (fromSession) {
    return { login: fromSession, remember: false };
  }
  return null;
}
// показ данных при загрузке страницы
const showData = () => {
  const saved = loadData();
  if (saved === null) {
    return;
  }
  document.getElementById('login').value = saved.login;
  document.getElementById('remember').checked = saved.remember;
  showMessage(`С возвращением, ${saved.login}!`, 'success');
};


function OntgClick() {
  alert('Переход в Telegram...');
}

function OngglClick() {
  alert('Переход в Google...');
}

function handleInput() {
  showMessage('', '');   // убираем сообщение, когда человек начал печатать
}

// обработчики событий
document.querySelector('.login-form').addEventListener('submit', handleSubmit);
document.querySelector('.tg').addEventListener('click', OntgClick);
document.querySelector('.ggl').addEventListener('click', OngglClick);
document.getElementById('login').addEventListener('input', handleInput);
document.getElementById('password').addEventListener('input', handleInput);

showData();
for (let i = 0; i < 50; i++) {
  const snow = document.createElement('div');
  snow.className = 'js-snowflake';
  snow.style.left = Math.random() * 100 + 'vw';
  snow.style.animationDuration = (Math.random() * 5 + 5) + 's'; 
  snow.style.opacity = Math.random();
  snow.style.width = snow.style.height = (Math.random() * 4 + 2) + 'px';
  document.body.appendChild(snow);
}