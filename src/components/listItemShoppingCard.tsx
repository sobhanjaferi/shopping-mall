import { TproductProps } from "./productItem";

function ListShopItem({ image, title, description, price }: TproductProps) {
  return (
    <div className="w-full h-full gap-3 p-3">
      <div className="col-span-2 h-50 bg-gray-500 rounded-xl flex justify-between items-center p-2 gap-2">
        <img src={image} className="w-2/5 h-full rounded-lg" />
        <div className="w-3/5 h-full rounded-lg bg-gray-400 p-2 flex flex-col justify-between items-start rtl">
          <h2 className="font-bold text-lg">{title}</h2>

          <div className="overflow-auto w-full h-25">
            <p>{description}</p>
          </div>

          <p>
            قیمت : <span>{price}$</span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default ListShopItem;
