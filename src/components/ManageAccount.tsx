"use client";

import { ChangeEvent, useEffect, useState } from "react";
import ListShopItem from "./listItemShoppingCard";
import ManagerAccount from "@/app/managerAccount/page";
import AddItemToShoppingCard, { TnewProduct } from "./addItemToshoppingCard";
import { TproductProps } from "./productItem";

function LoginManager() {
  const [isManager, setIsManager] = useState<boolean>(false);
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [button, setButton] = useState<boolean>(true);
  let [managerOptions, setManagerOptions] = useState<boolean[]>([
    false,
    false,
    false,
    false,
    false,
    false,
  ]);

  const [name, setName] = useState<string>("");
  const [password, setPassword] = useState<string>();

  let [userTry, setUserTry] = useState<number>(0);
  let [timer, setTimer] = useState<number>(1);

  const HandleIsManager: () => void = () => {
    if (name == "sobhan" && password == "sobhan 1387") {
      setIsManager(true);
    } else if (name !== "sobhan" || password !== "sobhan 1387") {
      alert("your are not manager!");
      setUserTry(userTry++);
    }

    if (userTry == 3) {
      setButton(false);

      let countTimer: NodeJS.Timeout = setInterval(() => {
        setTimer(timer++);
        console.log(timer);

        if (timer == 22) {
          clearInterval(countTimer);
          setButton(true);
          setTimer(1);
          setUserTry(0);
        }
      }, 1000);
    }
  };

  // ============================ logic codes for moshahede list mahsolat option ============================

  const [products, setProducts] = useState<any[]>([]);
  const [loadingProducts, setLoadingProducts] = useState<boolean>(false);

  useEffect(() => {
    if (managerOptions[0]) {
      setLoadingProducts(!loadingProducts);

      async function getData() {
        const result = await fetch("http://localhost:8000/products");
        const data = await result.json();
        setProducts(data);
      }
      getData();
    }
  }, [managerOptions[0]]);

  // ============================ logic codes for moshahede list karbran option ============================

  const HandleMoshahedeListKarbran: () => void = () =>
    alert("با عرض پوزش این بخش مربوط به سرور میشود");

  // ============================ logic codes for ezafe kardan mahsole jadid option ============================
  return (
    <main>
      <section>
        <p
          className={`w-80 flex justify-center mb-5 ${
            button ? "opacity-0" : "opacity-100"
          }`}
        >
          try again after that time :{" "}
          <span className="font-bold text-red-500 ml-3"> {timer} </span>
        </p>

        <form
          className={`${
            isManager
              ? "hidden"
              : "w-80 h-110 bg-gray-400 rounded-lg p-5 flex flex-col justify-between items-center transition-all duration-300 ease-in-out shadow-lg cursor-pointer shadow-black hover:shadow-2xl"
          }`}
        >
          <h2 className="text-2xl">Login</h2>
          <section className="mt-5">
            <label htmlFor="name">Enter your user Name :</label>
            <input
              type="text"
              id="name"
              className="rounded-lg p-3 w-70 mt-3 shadow-lg shadow-black transition-all duration-300 ease-in-out hover:shadow-2xl hover:bg-gray-300 mt-3u"
              placeholder="manager name ..."
              onChange={(e: ChangeEvent<HTMLInputElement>) => {
                setName(e.target.value);
              }}
            />
          </section>

          <section className="mt-5">
            <label htmlFor="password">Enter your user password :</label>
            <section className="relative">
              <i
                onClick={() => setShowPassword(!showPassword)}
                className={`fa-${
                  showPassword ? "regular" : "solid"
                } fa-eye absolute right-3 top-7 cursor-pointer`}
              ></i>
              <input
                type={`${showPassword ? "text" : "password"}`}
                id="password"
                className="rounded-lg p-3 w-70 shadow-lg shadow-black transition-all duration-300 ease-in-out hover:shadow-2xl hover:bg-gray-300 mt-3"
                placeholder="manager password ..."
                onChange={(e: ChangeEvent<HTMLInputElement>) => {
                  setPassword(e.target.value);
                }}
              />
            </section>
          </section>

          <br />

          <button
            onClick={HandleIsManager}
            type="reset"
            className={`${
              button
                ? "w-70 rounded-lg p-3 transition-all duration-300 ease-in-out text-green-600 text-2xl font-bold border-2 border-green-600 cursor-pointer hover:bg-gray-300 active:opacity-20"
                : "opacity-0 -z-50"
            }`}
          >
            Login
          </button>
        </form>
      </section>

      <section
        className={`${
          isManager
            ? "w-screen h-170 mt-45 p-5 grid grid-cols-12 gap-5"
            : "hidden"
        }`}
      >
        <section className="h-full col-span-8 bg-gray-300 blackShad rounded-xl p-3">
          <h2 className="mb-4 flex justify-center text-4xl text-gray-800">
            پنل مدیریت
          </h2>

          <section className="w-full h-140 rounded-xl bg-gray-400 gap-2 overflow-auto">
            {managerOptions[0] ? (
              <div className="flex flex-col justify-between items-center">
                <h2 className="text-3xl font-bold my-4">
                  محصولات موجود در سایت
                </h2>
                <div className="grid grid-cols-2">
                  {products.map((product: TproductProps) => (
                    <ListShopItem {...product} key={product.id} />
                  ))}
                </div>
              </div>
            ) : (
              ""
            )}

            {managerOptions[2] ? <AddItemToShoppingCard /> : ""}
          </section>
        </section>

        <aside className="h-full col-span-4 bg-gray-300 blackShad p-3 rounded-xl">
          <section className="w-full h-full bg-gray-400 rounded-xl flex flex-col justify-start items-end p-5 text-xl font-bold text-gray-800">
            <p
              className={`mt-2 cursor-pointer active:opacity-0 ${
                managerOptions[0] ? "text-blue-600" : ""
              }`}
              onClick={() =>
                setManagerOptions((prev) => {
                  let newArr = [...prev];

                  newArr[0] = !newArr[0];

                  return newArr;
                })
              }
            >
              مشاهده لیست محصولات
            </p>
            <p
              className="mt-5 cursor-pointer"
              onClick={HandleMoshahedeListKarbran}
            >
              مشاهده لیست کاربران موجود
            </p>
            <p
              className={`mt-5 cursor-pointer active:opacity-0 ${
                managerOptions[2] ? "text-blue-600" : ""
              }`}
              onClick={() => {
                setManagerOptions((prev) => {
                  let newArr = [...prev];

                  newArr[2] = !newArr[2];

                  return newArr;
                });
              }}
            >
              اضافه کردن محصول جدید در فروشگاه
            </p>
            <p className={`mt-5 cursor-pointer active:opacity-0`}>
              روشن کردن حالت دارک مود
            </p>
            <p className={`mt-5 cursor-pointer active:opacity-0`}>
              تعویض نام و رمز پنل مدیریت
            </p>
            <p className={`mt-5 cursor-pointer active:opacity-0`}>
              اضافه کردن دومین دسترسی به پنل مدیریت
            </p>
          </section>
        </aside>
      </section>
    </main>
  );
}

export default LoginManager;
