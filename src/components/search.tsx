"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { ChangeEvent, useState } from "react";

function Search() {
    const searchParams = useSearchParams();
  const [search, setSearch] = useState<string>("");
  const router = useRouter();

  const HandleSearch = ()=>{

    const currentSearchParams = new URLSearchParams(searchParams.toString());

    currentSearchParams.set("title" , search)
    

    router.push(`/store?${currentSearchParams.toString()}`)
  }

  return (
    <div className="m-5">
      <input
        onChange={(e: ChangeEvent<HTMLInputElement>) =>
          setSearch(e.target.value)
        }
        type="text"
        placeholder="جستجو ..."
        className="p-2 rounded-lg border-2 border-gray-700 cursor-pointer"
      />
      <button onClick={HandleSearch} className="p-2 rounded-lg bg-blue-600 text-white font-bold ml-4">
        جستجو
      </button>
    </div>
  );
}

export default Search;
