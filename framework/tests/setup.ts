import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach, beforeEach } from "vitest";
import { useAuthStore } from "../src/store/authStore";

beforeEach(() => {
  localStorage.clear();
  sessionStorage.clear();
  useAuthStore.setState({ login: "", remember: false, message: null });
});

afterEach(() => {
  cleanup();
});