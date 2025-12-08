export interface TproductProps {
  id: number;
  image: string;
  title: string;
  description: string;
  price: string;
}

export interface TproductList {
  first: number | null;
  prev: number | null;
  next: number | null;
  last: number | null;
  pages: number;
  items: number | null;
  data: TproductProps[];
}

function ProductItem({ image, description, title, id, price }: TproductProps) {
  return (
    <div className="blackShad h-120">
      <img src={image} className="h-3/5 w-full" alt={title} />

      <div className="p-4 rtl">
        <h2 className="font-bold">{title}</h2>
        <p>
          قیمت :<span>{price}$</span>
        </p>

        <p>{description}</p>
      </div>
    </div>
  );
}

export default ProductItem;
