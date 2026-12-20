import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import App from "../src/App";

describe("форма входа", () => {
  it("рисует заголовок, поля и кнопки", () => {
    render(<App />);
    expect(
      screen.getByRole("heading", { name: "Вход в аккаунт" }),
    ).toBeInTheDocument();
    expect(screen.getByLabelText("Логин")).toBeInTheDocument();
    expect(screen.getByLabelText("Пароль")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Войти" })).toBeInTheDocument();
  });

  it("рисует 50 снежинок", () => {
    const { container } = render(<App />);
    expect(container.querySelectorAll(".js-snowflake")).toHaveLength(50);
  });

  it("показывает ошибку для короткого логина", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.type(screen.getByLabelText("Логин"), "abc");
    await user.type(screen.getByLabelText("Пароль"), "hjkfFJd7ssEQ8");
    await user.click(screen.getByRole("button", { name: "Войти" }));
    expect(screen.getByText(/не короче 7 символов/)).toBeInTheDocument();
  });

  it("показывает ошибку для неверного пароля", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.type(screen.getByLabelText("Логин"), "lalala1");
    await user.type(screen.getByLabelText("Пароль"), "wrongPass1");
    await user.click(screen.getByRole("button", { name: "Войти" }));
    expect(screen.getByText("Неверный логин или пароль")).toBeInTheDocument();
  });

  it("пускает с верными данными и запоминает логин", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.type(screen.getByLabelText("Логин"), "lalala1");
    await user.type(screen.getByLabelText("Пароль"), "hjkfFJd7ssEQ8");
    await user.click(screen.getByLabelText("сохранять сессию"));
    await user.click(screen.getByRole("button", { name: "Войти" }));
    expect(screen.getByText("Добро пожаловать, lalala1!")).toBeInTheDocument();
    expect(localStorage.getItem("savedLogin")).toBe("lalala1");
  });

  it("убирает сообщение, когда человек начал печатать", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.type(screen.getByLabelText("Логин"), "abc");
    await user.click(screen.getByRole("button", { name: "Войти" }));
    await user.type(screen.getByLabelText("Логин"), "d");
    expect(screen.queryByText(/не короче 7 символов/)).not.toBeInTheDocument();
  });

  it("подставляет сохранённый логин при открытии", () => {
    localStorage.setItem("savedLogin", "lalala1");
    render(<App />);
    expect(screen.getByLabelText("Логин")).toHaveValue("lalala1");
    expect(screen.getByText("С возвращением, lalala1!")).toBeInTheDocument();
  });

  it("кнопки соцсетей вызывают alert", async () => {
    const user = userEvent.setup();
    const alertSpy = vi.spyOn(window, "alert").mockImplementation(() => {});
    render(<App />);
    await user.click(
      screen.getByRole("button", { name: "Войти через Telegram" }),
    );
    expect(alertSpy).toHaveBeenCalledWith("Переход в Telegram...");
  });
});
