import { ChevronLeft, ChevronRight } from "lucide-react";

interface Props {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const LibraryPagination = ({ currentPage, totalPages, onPageChange }: Props) => {
  return (
    <div className="flex items-center justify-center gap-2 pb-16">
      <button
        onClick={() => onPageChange(Math.max(1, currentPage - 1))}
        disabled={currentPage === 1}
        className="p-2 rounded-lg bg-gray-100 text-gray-600 disabled:opacity-30 hover:bg-gray-200 transition-colors"
      >
        <ChevronRight size={18} />
      </button>
      {Array.from({ length: Math.min(7, totalPages) }).map((_, i) => {
        let page: number;
        if (totalPages <= 7) page = i + 1;
        else if (currentPage <= 4) page = i + 1;
        else if (currentPage >= totalPages - 3) page = totalPages - 6 + i;
        else page = currentPage - 3 + i;
        return (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            className={`w-9 h-9 rounded-lg text-sm font-bold transition-all font-cairo ${
              currentPage === page
                ? "bg-[#622599] text-white"
                : "bg-gray-100 text-gray-500 hover:bg-gray-200"
            }`}
          >
            {page}
          </button>
        );
      })}
      <button
        onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
        disabled={currentPage === totalPages}
        className="p-2 rounded-lg bg-gray-100 text-gray-600 disabled:opacity-30 hover:bg-gray-200 transition-colors"
      >
        <ChevronLeft size={18} />
      </button>
    </div>
  );
};

export default LibraryPagination;
