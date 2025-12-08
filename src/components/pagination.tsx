"use client";

import { useRouter, useSearchParams } from "next/navigation";
import ReactPaginate from "react-paginate";

function Pagination({ pageCount }: { pageCount: number }) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const handlePageClick = (e: { selected: number }) => {
    const page = e.selected + 1;

    const currentSearchParams = new URLSearchParams(searchParams.toString());

    currentSearchParams.set("page", page.toString());
    currentSearchParams.set("per_page", "2");

    router.push(`/store?page=${page}`);
  };

  return (
    <div>
      <ReactPaginate
        className="text-xl flex justify-between items-center w-80 bg-red-500 text-white rounded-lg p-4 cursor-pointer mt-10"
        breakLabel="..."
        nextLabel="next >"
        onPageChange={handlePageClick}
        pageRangeDisplayed={5}
        pageCount={pageCount}
        previousLabel="< previous"
        renderOnZeroPageCount={null}
      />
    </div>
  );
}

export default Pagination;
