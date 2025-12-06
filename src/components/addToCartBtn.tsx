"use client";

import { useShoppingCardContext } from "@/context/shoppingCardContext";

interface TaddToCartId {
  id: string;
}

function AddToCartBtn({ id }: TaddToCartId) {
  const {
    cartItems,
    HandleIncreaseProductQty,
    HandleDicreaseProductQty,
    getProductQty,
    HandleRemoveProduct,
  } = useShoppingCardContext();

  console.log(cartItems);

  return (
    <div className="flex flex-col justify-between items-center w-40 m-5">
      <div className="flex justify-between items-center w-40">
        <button
          onClick={() => HandleIncreaseProductQty(parseInt(id))}
          className="
            pt-1 pb-2 px-3.5 rounded-lg
            border-2 border-green-600
            text-2xl font-bold text-green-600
            cursor-pointer hover:bg-green-200 active:opacity-40"
        >
          +
        </button>
        <p className="mx-6 font-bold text-2xl">{getProductQty(parseInt(id))}</p>
        <button
          onClick={() => HandleDicreaseProductQty(parseInt(id))}
          className="
            pt-1 pb-2 px-4.5 rounded-lg
            border-2 border-red-500 text-2xl
            font-bold text-red-500 cursor-pointer hover:bg-red-200 active:opacity-40"
        >
          -
        </button>
      </div>
      <button
        onClick={() => HandleRemoveProduct(parseInt(id))}
        className="bg-red-500 text-white px-4 py-2 mt-2 rounded-lg w-full text-xl font-bold cursor-pointer hover:bg-red-400 active:opacity-40"
      >
        delete
      </button>
    </div>
  );
}

export default AddToCartBtn;
