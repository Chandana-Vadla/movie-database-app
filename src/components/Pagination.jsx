// src/components/Pagination.jsx

const Pagination = ({currentPage, totalPages, onPageChange}) => {
  const handlePrev = () => {
    if (currentPage > 1) {
      onPageChange(currentPage - 1)
    }
  }

  const handleNext = () => {
    if (currentPage < totalPages) {
      onPageChange(currentPage + 1)
    }
  }

  return (
    <div className="pagination">
      <button
        type="button"
        className="prev-button"
        onClick={handlePrev}
        disabled={currentPage === 1}
      >
        Prev
      </button>

      <p className="page-number">{currentPage}</p>

      <button
        type="button"
        className="next-button"
        onClick={handleNext}
        disabled={currentPage === totalPages}
      >
        Next
      </button>
    </div>
  )
}

export default Pagination
