"use client";

import { useShoppingCardContext } from "@/context/shoppingCardContext";

export default function Home() {
  const { theme } = useShoppingCardContext();

  return (
    <div
      className={`w-full h-screen transition-all duration-600 ease-linear ${
        theme ? "bg-gray-800 text-white" : ""
      }`}
    >
      <h1>test</h1>
    </div>
  );
}
