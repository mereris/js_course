import { create } from "zustand";
import { checkCredentials, validateLogin, validatePassword } from "../auth";
import { loadData, saveData } from "../storage";

export type MessageType = "error" | "success";

export interface Message {
  text: string;
  type: MessageType;
}

interface AuthState {
  login: string;
  remember: boolean;
  message: Message | null;
  setLogin: (login: string) => void;
  setRemember: (remember: boolean) => void;
  clearMessage: () => void;
  restore: () => void;
  submit: (password: string) => void;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  login: "",
  remember: false,
  message: null,

  setLogin: (login) => set({ login, message: null }),
  setRemember: (remember) => set({ remember }),
  clearMessage: () => set({ message: null }),

  restore: () => {
    const saved = loadData();
    if (saved === null) {
      return;
    }
    set({
      login: saved.login,
      remember: saved.remember,
      message: { text: `С возвращением, ${saved.login}!`, type: "success" },
    });
  },

  submit: (password) => {
    const { login, remember } = get();
    const trimmed = login.trim();

    const loginError = validateLogin(trimmed);
    if (loginError) {
      set({ message: { text: loginError, type: "error" } });
      return;
    }

    const passwordError = validatePassword(password);
    if (passwordError) {
      set({ message: { text: passwordError, type: "error" } });
      return;
    }

    if (checkCredentials(trimmed, password)) {
      saveData(trimmed, remember);
      set({
        message: { text: `Добро пожаловать, ${trimmed}!`, type: "success" },
      });
    } else {
      set({ message: { text: "Неверный логин или пароль", type: "error" } });
    }
  },
}));
