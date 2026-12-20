import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { useAuthStore } from "../store/authStore";
import { Field } from "./Field";
import { MessageBox } from "./MessageBox";

export function LoginForm() {
  const login = useAuthStore((state) => state.login);
  const remember = useAuthStore((state) => state.remember);
  const setLogin = useAuthStore((state) => state.setLogin);
  const setRemember = useAuthStore((state) => state.setRemember);
  const clearMessage = useAuthStore((state) => state.clearMessage);
  const submit = useAuthStore((state) => state.submit);
  const [password, setPassword] = useState("");

  function handleLoginChange(event: ChangeEvent<HTMLInputElement>): void {
    setLogin(event.target.value);
  }

  function handlePasswordChange(event: ChangeEvent<HTMLInputElement>): void {
    setPassword(event.target.value);
    clearMessage();
  }

  function handleRememberChange(event: ChangeEvent<HTMLInputElement>): void {
    setRemember(event.target.checked);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();
    submit(password);
  }

  return (
    <form
      className="login-form"
      aria-labelledby="form-title"
      onSubmit={handleSubmit}
    >
      <Field
        id="login"
        label="Логин"
        type="text"
        value={login}
        autoComplete="username"
        onChange={handleLoginChange}
      />
      <Field
        id="password"
        label="Пароль"
        type="password"
        value={password}
        autoComplete="current-password"
        onChange={handlePasswordChange}
      />
      <label className="checkbox-label">
        <input
          type="checkbox"
          id="remember"
          checked={remember}
          onChange={handleRememberChange}
        />
        сохранять сессию
      </label>
      <MessageBox />
      <button type="submit" className="primary-btn">
        Войти
      </button>
    </form>
  );
}
