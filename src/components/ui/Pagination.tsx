interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps): JSX.Element | null {
  if (totalPages <= 1) {
    return null;
  }

  const pages = Array.from({ length: totalPages }, (_, index) => index + 1).filter((page) => {
    return page === 1 || page === totalPages || Math.abs(page - currentPage) <= 1;
  });

  return (
    <div className="glass-panel flex flex-wrap items-center justify-center gap-2 px-4 py-4">
      <button
        type="button"
        onClick={() => onPageChange(Math.max(1, currentPage - 1))}
        className="button-secondary min-w-[100px]"
        disabled={currentPage === 1}
      >
        Previous
      </button>
      {pages.map((page, index) => {
        const showGap = index > 0 && pages[index - 1] !== page - 1;

        return (
          <div key={page} className="flex items-center gap-2">
            {showGap ? <span className="px-1 text-sm text-slate-400">...</span> : null}
            <button
              type="button"
              onClick={() => onPageChange(page)}
              className={`inline-flex h-11 w-11 items-center justify-center rounded-full text-sm font-semibold transition ${
                currentPage === page
                  ? 'bg-slate-950 text-white dark:bg-white dark:text-slate-950'
                  : 'border border-white/50 bg-white/80 text-slate-700 hover:border-slate-950 dark:border-white/10 dark:bg-white/5 dark:text-slate-100'
              }`}
            >
              {page}
            </button>
          </div>
        );
      })}
      <button
        type="button"
        onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
        className="button-secondary min-w-[100px]"
        disabled={currentPage === totalPages}
      >
        Next
      </button>
    </div>
  );
}

export default Pagination;
