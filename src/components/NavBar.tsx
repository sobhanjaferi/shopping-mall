"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Container from "./container";
import { useShoppingCardContext } from "@/context/shoppingCardContext";
import ChangeThemeBtn from "./changeThemeBtn";
import Search from "./search";

interface Titem {
  id: number;
  name: string;
  link: string;
}

function NavBar() {
  const pathName = usePathname();
  const { cartTotalQty, theme } = useShoppingCardContext();

  const navItems = [
    {
      id: 1,
      name: "خانه",
      link: "/",
    },
    {
      id: 2,
      name: "فروشگاه",
      link: "/store",
    },
  ];

  const shoppingCard = [
    {
      id: 3,
      name: "سبد خرید",
      link: "/shoppingCard",
    },
  ];

  return (
    <nav
      className={`p-5 border-b-2 transition-all duration-600 ease-linear ${
        theme ? "bg-gray-800 text-white border-white" : "border-gray-800"
      }`}
    >
      <div className="flex flex-row-reverse justify-between">
        <div className="flex flex-row-reverse">
          {navItems.map((item: Titem) => (
            <Link
              href={item.link}
              key={item.link}
              className={`mx-3 ${pathName == item.link ? "text-blue-500" : ""}`}
            >
              {item.name}
            </Link>
          ))}
        </div>

        <div className="flex justify-between items-center h-5">
          {shoppingCard.map((shopItem: Titem) => (
            <Link
              href={shopItem.link}
              key={shopItem.id}
              className={`${shopItem.link == pathName ? "text-blue-600" : ""}`}
            >
              {shopItem.name}
            </Link>
          ))}
          <p className="px-2.5 h-8 pt-0.5 mx-2 rounded-full bg-red-500 text-white text-xl font-bold">
            {cartTotalQty}
          </p>
          <Search />
        </div>
      </div>
    </nav>
  );
}

export default NavBar;
