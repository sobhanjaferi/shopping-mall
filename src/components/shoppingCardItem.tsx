import axios from "axios";
import { useEffect, useState } from "react";
import { TproductProps } from "./productItem";
import AddToCartBtn from "./addToCartBtn";

interface TshoppingCardItem {
  id: number;
  qty: number;
}

function ShoppingCardItem({ id, qty }: TshoppingCardItem) {
  const [dataValue, setDataValue] = useState<TproductProps>();

  useEffect(() => {
    axios(`http://localhost:8000/products/${id}`).then((result) => {
      const { data } = result;

      setDataValue(data);
    });
  }, []);

  return (
    <>
      <div className="bg-gray-300 grid grid-cols-12 m-10 mt-0 rounded-lg">
        <div className="col-span-9 rtl p-4 m-4 mr-0 rounded-lg bg-gray-200">
          <h2 className="text-xl font-bold">{dataValue?.title}</h2>

          <p>{dataValue?.description}</p>

          <p className="my-4">
            تعداد : <span>{qty}</span>
          </p>

          <p>
            قیمت : <span>{dataValue?.price}</span>
          </p>

          <AddToCartBtn id={id.toString()} />
        </div>

        <div className="col-span-3 h-90 p-4">
          <img className="w-full h-full rounded-lg" src={dataValue?.image} />
        </div>
      </div>
    </>
  );
}

export default ShoppingCardItem;
