import { checkCredentials, validateLogin, validatePassword } from "./auth";

type MessageType = "error" | "success" | "";

interface SavedData {
  login: string;
  remember: boolean;
}

const storageKey = "savedLogin";
// находит элемент на странице
function getElement<T extends HTMLElement>(selector: string): T {
  const element = document.querySelector<T>(selector);
  if (element === null) {
    throw new Error(`Не найден элемент ${selector}`);
  }
  return element;
}

const loginInput = getElement<HTMLInputElement>("#login");
const passwordInput = getElement<HTMLInputElement>("#password");
const rememberInput = getElement<HTMLInputElement>("#remember");
const messageBox = getElement<HTMLDivElement>("#message-box");

// стрелочная функция
const showMessage = (text: string, type: MessageType): void => {
  messageBox.textContent = text;
  messageBox.className = `message-box ${type}`;
};

// хранение данных
// сохраняется только логин (пароль не хранится)
function saveData(login: string, remember: boolean): void {
  if (remember) {
    localStorage.setItem(storageKey, login);
    sessionStorage.removeItem(storageKey);
  } else {
    sessionStorage.setItem(storageKey, login);
    localStorage.removeItem(storageKey);
  }
}

function loadData(): SavedData | null {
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

const showData = (): void => {
  const saved = loadData();
  if (saved === null) {
    return;
  }
  loginInput.value = saved.login;
  rememberInput.checked = saved.remember;
  showMessage(`С возвращением, ${saved.login}!`, "success");
};

// обработчики
function handleSubmit(event: SubmitEvent): void {
  event.preventDefault();

  const login = loginInput.value.trim();
  const password = passwordInput.value;

  const loginError = validateLogin(login);
  if (loginError) {
    showMessage(loginError, "error");
    return;
  }

  const passwordError = validatePassword(password);
  if (passwordError) {
    showMessage(passwordError, "error");
    return;
  }

  if (checkCredentials(login, password)) {
    showMessage(`Добро пожаловать, ${login}!`, "success");
    saveData(login, rememberInput.checked);
  } else {
    showMessage("Неверный логин или пароль", "error");
  }
}

function handleTelegramClick(): void {
  alert("Переход в Telegram...");
}

function handleGoogleClick(): void {
  alert("Переход в Google...");
}

function handleInput(): void {
  showMessage("", ""); // убираем сообщение, когда человек начал печатать
}

getElement<HTMLFormElement>(".login-form").addEventListener(
  "submit",
  handleSubmit,
);
getElement<HTMLButtonElement>(".tg").addEventListener(
  "click",
  handleTelegramClick,
);
getElement<HTMLButtonElement>(".ggl").addEventListener(
  "click",
  handleGoogleClick,
);
loginInput.addEventListener("input", handleInput);
passwordInput.addEventListener("input", handleInput);

showData();

// снег
for (let i = 0; i < 50; i++) {
  const snow = document.createElement("div");
  snow.className = "js-snowflake";
  snow.style.left = `${Math.random() * 100}vw`;
  snow.style.animationDuration = `${Math.random() * 5 + 5}s`;
  snow.style.animationDelay = `${-Math.random() * 10}s`;
  snow.style.opacity = String(Math.random() * 0.5 + 0.5);
  snow.style.fontSize = `${Math.random() * 12 + 10}px`;
  document.body.appendChild(snow);
}
