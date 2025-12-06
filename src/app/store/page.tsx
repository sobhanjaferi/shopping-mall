import ProductItem, { TproductProps } from "@/components/productItem";
import axios from "axios";
import Link from "next/link";

async function Store() {
  const result = axios.get("http://localhost:8000/products");

  const data = (await result).data as TproductProps[];

  return (
    <>
      <h1 className="text-right m-4">فروشگاه</h1>

      <div className=" grid grid-cols-4 gap-4 mx-4">
        {data.map((item: TproductProps) => (
          <Link key={item.id} href={`/store/${item.id}`}>
            <ProductItem {...item} />
          </Link>
        ))}
      </div>
    </>
  );
}

export default Store;
