import { create } from "zustand";

export const useThemeStore = create((set) => ({
  theme: localStorage.getItem("chatly-theme") || "coffee",
  setTheme: (theme) => {
    localStorage.setItem("chatly-theme", theme);
    set({ theme });
  },
}));
