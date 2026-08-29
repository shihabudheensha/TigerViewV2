interface PatientPaginationProps {
    pageNumber: number;
    totalPages: number;
    onPageChange: (page: number) => void;
}
export default function PatientPagination({
    pageNumber,
    totalPages,
    onPageChange,
}: PatientPaginationProps) {

    if (totalPages <= 1) {
        return null;
    }

    return (
        <div className="tv-pagination">

            {/* Previous */}

            <button
                type="button"
                className="tv-page-btn"
                aria-label="Previous page"
                disabled={pageNumber === 1}
                onClick={() => onPageChange(pageNumber - 1)}
            >
                ‹
            </button>


            {/* Page numbers */}

            {Array.from(
                { length: totalPages },
                (_, index) => index + 1
            ).map((page) => (
                <button
                    key={page}
                    type="button"
                    className={`tv-page-btn ${
                        page === pageNumber ? "active" : ""
                    }`}
                    onClick={() => onPageChange(page)}
                >
                    {page}
                </button>
            ))}


            {/* Next */}

            <button
                type="button"
                className="tv-page-btn"
                aria-label="Next page"
                disabled={pageNumber === totalPages}
                onClick={() => onPageChange(pageNumber + 1)}
            >
                ›
            </button>

        </div>
    )
}
