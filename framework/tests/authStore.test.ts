import { describe, expect, it } from "vitest";
import { useAuthStore } from "../src/store/authStore";

describe("authStore", () => {
  it("показывает ошибку для короткого логина", () => {
    useAuthStore.getState().setLogin("abc");
    useAuthStore.getState().submit("hjkfFJd7ssEQ8");
    expect(useAuthStore.getState().message?.type).toBe("error");
  });

  it("показывает ошибку для неверного логина и пароля", () => {
    useAuthStore.getState().setLogin("lalala1");
    useAuthStore.getState().submit("wrongPass1");
    expect(useAuthStore.getState().message?.text).toBe(
      "Неверный логин или пароль",
    );
  });

  it("принимает верный логин и пароль и сохраняет логин", () => {
    useAuthStore.getState().setLogin("lalala1");
    useAuthStore.getState().setRemember(true);
    useAuthStore.getState().submit("hjkfFJd7ssEQ8");
    expect(useAuthStore.getState().message?.type).toBe("success");
    expect(localStorage.getItem("savedLogin")).toBe("lalala1");
  });

  it("восстанавливает сохранённый логин", () => {
    localStorage.setItem("savedLogin", "lalala1");
    useAuthStore.getState().restore();
    expect(useAuthStore.getState().login).toBe("lalala1");
    expect(useAuthStore.getState().remember).toBe(true);
  });
});
