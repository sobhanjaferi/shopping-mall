import ProductItem, {
  TproductList,
  TproductProps,
} from "@/components/productItem";
import axios from "axios";
import Link from "next/link";
import { TidProps } from "./[id]/page";
import Pagination from "@/components/pagination";
import Search from "@/components/search";

async function Store({ searchParams }: TidProps) {
  const page = (await searchParams)?.page ?? "1";
  const per_page = (await searchParams)?.per_page ?? "2";
  const title = (await searchParams)?.title ?? "";

  const result = axios.get(
    `http://localhost:8000/products?_page=${page}&_per_page=${per_page}&title=${title}`
  );

  const data = (await result).data as TproductList;

  return (
    <>
      <h1 className="text-right m-4">فروشگاه</h1>

      <div className=" grid grid-cols-4 gap-4 mx-4">
        {data.data.map((item: TproductProps) => (
          <Link key={item.id} href={`/store/${item.id}`}>
            <ProductItem {...item} />
          </Link>
        ))}
      </div>

      <Pagination pageCount={data.pages} />
    </>
  );
}

export default Store;
