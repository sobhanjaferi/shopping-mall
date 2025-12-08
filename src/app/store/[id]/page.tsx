import AddToCartBtn from "@/components/addToCartBtn";
import Container from "@/components/container";
import { TproductProps } from "@/components/productItem";

export interface TidProps {
  params: Promise<{ id: String }>;
  searchParams?: Promise<{ page: string; per_page: string; title: string }>;
}

async function Product({ params }: TidProps) {
  const { id } = await params;

  const result = await fetch(`http://localhost:8000/products/${id}`);

  const data = (await result.json()) as TproductProps;

  return (
    <Container>
      <div className="grid grid-cols-12 mx-12 mt-12 p-2 rounded shad">
        <div className="col-span-9 rtl text-right p-4 flex flex-col justify-around items-start h-80">
          <h1 className="font-bold text-xl">{data.title}</h1>

          <p className="text-gray-700">{data.description}</p>

          <p className="text-xl font-bold">
            قیمت : <span className="text-green-600">{data.price}$</span>
          </p>

          <AddToCartBtn id={`${id}`} />
        </div>

        <div className="col-span-3 h-80">
          <img
            src={data.image}
            alt="product image"
            className="rounded h-full w-full"
          />
        </div>
      </div>
    </Container>
  );
}

export default Product;
