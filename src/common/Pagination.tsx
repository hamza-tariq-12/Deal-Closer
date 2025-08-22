// src/components/common/Pagination.tsx

"use client";
import React from "react";
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  entriesPerPage: number;
  setEntriesPerPage: (value: number) => void;
  setCurrentPage: (page: number) => void;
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
  const startItem = totalItems > 0 ? (currentPage - 1) * entriesPerPage + 1 : 0;
  const endItem = Math.min(currentPage * entriesPerPage, totalItems);

  if (totalPages <= 1 && totalItems <= entriesPerPage) {
    return null; // Don't render pagination if not needed
  }

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between mt-4 px-4 py-3 text-sm text-gray-600 border-t">
      {/* Entries per page dropdown */}
      <div className="flex items-center gap-2 mb-2 sm:mb-0">
        <span>Show</span>
        <select
          className="px-2 py-1 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
          value={entriesPerPage}
          onChange={(e) => {
            setEntriesPerPage(Number(e.target.value));
            setCurrentPage(1); // Reset to first page when entries change
          }}
        >
          <option value={5}>5</option>
          <option value={10}>10</option>
          <option value={15}>15</option>
          <option value={20}>20</option>
        </select>
        <span className="whitespace-nowrap">
          Showing {startItem}–{endItem} of {totalItems} results
        </span>
      </div>

      {/* Pagination controls */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => setCurrentPage(1)}
          disabled={currentPage === 1}
          className="p-2 border rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100"
          aria-label="Go to first page"
        >
          <ChevronsLeft size={16} />
        </button>
        <button
          onClick={() => setCurrentPage(currentPage - 1)}
          disabled={currentPage === 1}
          className="p-2 border rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100"
          aria-label="Go to previous page"
        >
          <ChevronLeft size={16} />
        </button>
        <span className="px-3 py-1 font-medium">
          Page {currentPage} of {totalPages}
        </span>
        <button
          onClick={() => setCurrentPage(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="p-2 border rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100"
          aria-label="Go to next page"
        >
          <ChevronRight size={16} />
        </button>
        <button
          onClick={() => setCurrentPage(totalPages)}
          disabled={currentPage === totalPages}
          className="p-2 border rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100"
          aria-label="Go to last page"
        >
          <ChevronsRight size={16} />
        </button>
      </div>
    </div>
  );
};

export default Pagination;
