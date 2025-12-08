"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

type TShoppingCardContextValues = {
  cartItems: TcartItems[];
  HandleIncreaseProductQty: (id: number) => void;
  HandleDicreaseProductQty: (id: number) => void;
  getProductQty: (id: number) => number;
  cartTotalQty: number;
  theme: boolean;
  chageTheme: () => void;
  HandleRemoveProduct: (id: number) => void;
};

type TshoppingCardContext = {
  children: React.ReactNode;
};

type TcartItems = {
  id: number;
  qty: number;
};

const ShoppingCardContext = createContext({} as TShoppingCardContextValues);

export const useShoppingCardContext = () => {
  return useContext(ShoppingCardContext);
};

function ShoppingCardContextProvider({ children }: TshoppingCardContext) {
  const [cartItems, setCartItems] = useState<TcartItems[]>([]);
  const [theme, setTheme] = useState<boolean>(false);

  const chageTheme = () => {
    setTheme(!theme);
  };

  const cartTotalQty = cartItems.reduce((totalQty, item) => {
    return totalQty + item.qty;
  }, 0);

  const getProductQty = (id: number) => {
    return cartItems.find((item) => item.id == id)?.qty || 0;
  };

  const HandleIncreaseProductQty = (id: number) => {
    setCartItems((prev) => {
      let isNotAxist = prev.find((item) => item.id == id) == null;

      if (isNotAxist) {
        return [...prev, { id: id, qty: 1 }];
      } else {
        return prev.map((item) => {
          if (item.id == id) {
            return { ...item, qty: item.qty + 1 };
          } else {
            return item;
          }
        });
      }
    });
  };

  const HandleDicreaseProductQty = (id: number) => {
    setCartItems((prev) => {
      let isLastOne = prev.find((item) => item.id == id)?.qty == 1;

      if (isLastOne) {
        return prev.filter((item) => item.id != id);
      } else {
        return prev.map((item) => {
          if (item.id == id) {
            return {
              ...item,
              qty: item.qty - 1,
            };
          } else {
            return item;
          }
        });
      }
    });
  };

  const HandleRemoveProduct = (id: number) => {
    setCartItems((prev) => {
      return prev.filter((item) => item.id != id);
    });
  };

  useEffect(() => {
    const storedCartItems = localStorage.getItem("cartItems");

    if (storedCartItems) {
      setCartItems(JSON.parse(storedCartItems));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
  }, [cartItems]);

  return (
    <ShoppingCardContext.Provider
      value={{
        cartItems,
        HandleIncreaseProductQty,
        HandleDicreaseProductQty,
        getProductQty,
        cartTotalQty,
        theme,
        chageTheme,
        HandleRemoveProduct,
      }}
    >
      {children}
    </ShoppingCardContext.Provider>
  );
}

export default ShoppingCardContextProvider;
