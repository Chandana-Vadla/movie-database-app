const Pagination = ({currentPage, totalPages, onPageChange}) => {
  const pages = []
  for (let i = 1; i <= totalPages; i += 1) {
    pages.push(i)
  }

  return (
    <div className="pagination">
      {pages.map(page => (
        <button
          type="button"
          key={page}
          className={page === currentPage ? 'active' : ''}
          onClick={() => onPageChange(page)}
        >
          {page}
        </button>
      ))}
    </div>
  )
}

export default Pagination
