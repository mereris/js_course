import { describe, expect, it } from "vitest";
import {
  checkCredentials,
  correctLogin,
  correctPassword,
  validateLogin,
  validatePassword,
} from "../src/auth";

describe("validateLogin", () => {
  it("отклоняет пустой логин", () => {
    expect(validateLogin("")).not.toBe("");
  });

  it("отклоняет логин из 6 символов (граничное значение)", () => {
    expect(validateLogin("123456")).not.toBe("");
  });

  it("принимает логин из 7 символов (граничное значение)", () => {
    expect(validateLogin("lalala1")).toBe("");
  });

  it("принимает длинный логин", () => {
    expect(validateLogin("lalala123456789")).toBe("");
  });
});

describe("validatePassword", () => {
  it("отклоняет пустой пароль", () => {
    expect(validatePassword("")).not.toBe("");
  });

  it("отклоняет пароль короче 8 символов", () => {
    expect(validatePassword("a1")).not.toBe("");
  });

  it("отклоняет пароль только из букв", () => {
    expect(validatePassword("onlyletters")).not.toBe("");
  });

  it("отклоняет пароль только из цифр", () => {
    expect(validatePassword("12345678")).not.toBe("");
  });

  it("отклоняет пароль со спецсимволами (согласно regex)", () => {
    expect(validatePassword("password1!")).not.toBe("");
  });

  it("принимает валидный пароль минимальной длины (8 символов)", () => {
    expect(validatePassword("abcdef12")).toBe("");
  });

  it("принимает валидный сложный пароль", () => {
    expect(validatePassword("hjkfFJd7ssEQ8")).toBe("");
  });
});

describe("checkCredentials", () => {
  it("возвращает true для верной пары", () => {
    expect(checkCredentials(correctLogin, correctPassword)).toBe(true);
  });

  it("возвращает false для неверного пароля", () => {
    expect(checkCredentials(correctLogin, "wrongPass1")).toBe(false);
  });

  it("возвращает false для неверного логина", () => {
    expect(checkCredentials("wrongLogin", correctPassword)).toBe(false);
  });

  it("учитывает регистр логина", () => {
    expect(checkCredentials("LALALA1", correctPassword)).toBe(false);
  });
});