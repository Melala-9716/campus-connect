"use client";

import { createContext, useState } from "react";

export const ThemeContext = createContext();

export default function ThemeProvider({ children }) {
  const [color, setColor] = useState(false);

  function Varry() {
    setColor(!color);
  }

  return (
    <ThemeContext.Provider value={{ color, Varry }}>
      {children}
    </ThemeContext.Provider>
  );
}