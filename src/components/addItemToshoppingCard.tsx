"use client";

import { ChangeEvent, useEffect, useState } from "react";

export interface TnewProduct {
  id: string;
  image: string;
  title: string;
  description: string;
  price: string;
}

function AddItemToShoppingCard() {
  const randomNumber = Math.floor(Math.random() * 100);

  const [newProduct, setNewProduct] = useState({
    id: String(randomNumber),
    image: "",
    title: "",
    description: "",
    price: "",
  } as TnewProduct);

  const HandleClick = async () => {
    const result = await fetch("http://localhost:8000/products", {
      method: "POST",
      body: JSON.stringify({
        id: newProduct.id,
        image: newProduct.image,
        title: newProduct.title,
        description: newProduct.description,
        price: newProduct.price,
      }),
    });
  };

  return (
    <div className="w-full h-full p-3 rounded-xl">
      <h2 className="flex justify-center text-3xl my-2 mb-6">
        اضافه کردن محصول جدید
      </h2>

      <form className="h-117 w-full rounded-lg bg-gray-500 rtl p-3 grid grid-cols-2">
        <div className="col-span-1 flex justify-center items-center">
          <label htmlFor="title">لطفا نام محصول جدید را وارد کنید :</label>
          <input
            type="text"
            id="title"
            placeholder="نام محصول جدید ..."
            className="shadow-lg cursor-pointer shadow-black rounded-lg p-2 mr-5 transition-all duration-200 ease-in-out hover:shadow-2xl hover:bg-gray-400"
            onChange={(e: ChangeEvent<HTMLInputElement>) => {
              setNewProduct({ ...newProduct, title: e.target.value });
            }}
          />
        </div>

        <div className="col-span-1 flex justify-center items-center">
          <label htmlFor="price">لطفا قیمت محصول جدید را وارد کنید :</label>
          <input
            type="text"
            id="price"
            placeholder="قیمت محصول جدید ..."
            className="shadow-lg cursor-pointer shadow-black rounded-lg p-2 mr-5 transition-all duration-200 ease-in-out hover:shadow-2xl hover:bg-gray-400"
            onChange={(e: ChangeEvent<HTMLInputElement>) => {
              setNewProduct({ ...newProduct, price: e.target.value });
            }}
          />
        </div>

        <div className="col-span-1 flex justify-center items-center">
          <label htmlFor="description">
            لطفا توضیحات محصول جدید را وارد کنید :
          </label>
          <textarea
            placeholder="توضیحات محصول جدید ..."
            className="shadow-lg cursor-pointer shadow-black rounded-lg p-2 mr-5 transition-all duration-200 ease-in-out hover:shadow-2xl hover:bg-gray-400 h-25"
            id="description"
            onChange={(e: ChangeEvent<HTMLTextAreaElement>) => {
              setNewProduct({ ...newProduct, description: e.target.value });
            }}
          ></textarea>
        </div>

        <div className="col-span-1 flex justify-center items-center">
          <label htmlFor="image">لطفا آدرس عکس محصول جدید را وارد کنید :</label>
          <input
            type="text"
            id="image"
            placeholder="آدرس عکس محصول جدید ..."
            className="shadow-lg cursor-pointer shadow-black rounded-lg p-2 mr-5 transition-all duration-200 ease-in-out hover:shadow-2xl hover:bg-gray-400"
            onChange={(e: ChangeEvent<HTMLInputElement>) => {
              setNewProduct({ ...newProduct, image: e.target.value });
            }}
          />
        </div>

        <div className="col-span-2 flex justify-center items-center">
          <button
            onClick={HandleClick}
            type="button"
            className="p-4 rounded-lg border-2 border-green-800 text-green-800 text-2xl w-full transition-all duration-200 ease-in-out hover:bg-green-200 cursor-pointer active:opacity-0 "
          >
            اضافه کردن
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddItemToShoppingCard;
