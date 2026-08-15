"use client";

import { useContext } from "react";
import { ThemeContext } from "./ThemeContext";

export default function Color() {
  const { color, Varry } = useContext(ThemeContext);

  return (
    <button
      onClick={Varry}
      className="text-white border border-[#D9E2EC] rounded-lg px-[12px] py-[5px] hover:bg-white hover:text-[#102A43] transition-all duration-300"
    >
      {color ? "🌙" : "☀️"}
    </button>
  );
}