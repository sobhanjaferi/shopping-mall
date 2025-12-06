"use client";

import ShoppingCardItem from "@/components/shoppingCardItem";
import { useShoppingCardContext } from "@/context/shoppingCardContext";

function ShoppingCard() {
  const { cartItems } = useShoppingCardContext();

  return (
    <>
      <div className="py-10">
        {cartItems.map((item) => (
          <ShoppingCardItem {...item} key={item.id} />
        ))}
      </div>
    </>
  );
}

export default ShoppingCard;
