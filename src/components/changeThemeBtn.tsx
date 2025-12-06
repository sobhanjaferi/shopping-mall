"use client";

import { useShoppingCardContext } from "@/context/shoppingCardContext";

function ChangeThemeBtn() {
  const { theme, chageTheme } = useShoppingCardContext();

  return (
    <div
      className={`p-1 w-14 h-8 rounded-full ${
        theme ? "bg-white" : "bg-gray-800 text-white"
      }`}
    >
      <i
        onClick={chageTheme}
        className={`fa-solid fa-sun w-1/2 h-full rounded-full transition-all duration-400 ease-linear ${
          theme
            ? "translate-x-7 rotate-y-180 opacity-0"
            : "translate-x-0 rotate-y-0"
        }`}
      ></i>
      <i
        onClick={chageTheme}
        className={`fa-solid fa-moon w-1/2 h-full rounded-full transition-all duration-400 ease-linear ${
          theme
            ? "translate-x-2 rotate-y-0 text-gray-800"
            : "-translate-x-7 rotate-y-180 opacity-0"
        }`}
      ></i>
    </div>
  );
}

export default ChangeThemeBtn;
