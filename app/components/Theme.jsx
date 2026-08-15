"use client";

import { useContext } from "react";
import { ThemeContext } from "./ThemeContext";

export default function Theme({ children }) {
  const { color } = useContext(ThemeContext);

  return (
    <div
      className={
        color
          ? "bg-[#102A43] text-white min-h-screen"
          : "bg-[#F7F9FC] text-[#102A43] min-h-screen"
      }
    >
      {children}
    </div>
  );
}