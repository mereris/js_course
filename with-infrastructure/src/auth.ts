export const correctLogin = "lalala1";
export const correctPassword = "hjkfFJd7ssEQ8";

const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;

// возвращает текст ошибки или пустую строку, если всё хорошо
export function validateLogin(login: string): string {
  if (login.length < 7) {
    return "Ошибка: логин должен быть не короче 7 символов";
  }
  return "";
}

export function validatePassword(password: string): string {
  if (!passwordRegex.test(password)) {
    return "Ошибка: пароль должен быть от 8 символов и содержать латинские буквы с цифрами";
  }
  return "";
}

export function checkCredentials(login: string, password: string): boolean {
  return login === correctLogin && password === correctPassword;
}
