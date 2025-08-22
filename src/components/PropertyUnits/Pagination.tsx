import { ArrowLeft, ArrowRight } from "lucide-react";
import React from "react";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  entriesPerPage: number;
  setEntriesPerPage: (value: number) => void;
  setCurrentPage: (value: number) => void;
  totalItems: number;
}

const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  entriesPerPage,
  setEntriesPerPage,
  setCurrentPage,
  totalItems,
}) => {
  const handlePrev = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const handleNext = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const getPageNumbers = () => {
    const pages = [];

    if (totalPages <= 5) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      if (currentPage <= 3) {
        pages.push(1, 2, 3, "...", totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(1, "...", totalPages - 2, totalPages - 1, totalPages);
      } else {
        pages.push(1, "...", currentPage, "...", totalPages);
      }
    }

    return pages;
  };

  return (
    <div className='flex flex-col md:flex-row justify-between items-center mt-4 gap-4'>
      {/* Entries Dropdown */}
      <div className='flex items-center gap-2'>
        <label htmlFor='entries'>Show</label>
        <select
          id='entries'
          value={entriesPerPage}
          onChange={(e) => {
            setEntriesPerPage(Number(e.target.value));
            setCurrentPage(1);
          }}
          className='border border-gray-300 rounded px-2 py-1'
        >
          {[5, 10, 15].map((num) => (
            <option key={num} value={num}>
              {num}
            </option>
          ))}
        </select>
        <span> of {totalItems} entries</span>
      </div>

      {/* Pagination UI */}
      <div className='flex items-center space-x-1 border rounded-md px-2 py-1 border-gray-300'>
        <button
          onClick={handlePrev}
          disabled={currentPage === 1}
          className='px-2 py-1 text-gray-600 hover:bg-gray-200 rounded disabled:opacity-50'
        >
          <ArrowLeft />
        </button>

        {getPageNumbers().map((page, idx) =>
          page === "..." ? (
            <span key={idx} className='px-3 py-1 text-gray-500'>
              ...
            </span>
          ) : (
            <button
              key={idx}
              onClick={() => setCurrentPage(Number(page))}
              className={`px-3 py-1 rounded ${
                currentPage === page
                  ? "bg-blue-100 text-blue-700"
                  : "hover:bg-gray-200 text-gray-700"
              }`}
            >
              {page}
            </button>
          )
        )}

        <button
          onClick={handleNext}
          disabled={currentPage === totalPages}
          className='px-2 py-1 text-gray-600 hover:bg-gray-200 rounded disabled:opacity-50'
        >
          <ArrowRight />
        </button>
      </div>
    </div>
  );
};

export default Pagination;
