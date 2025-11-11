import {useEffect, useState} from 'react'
import {useLocation} from 'react-router-dom'
import {searchMovies} from '../api'
import MovieCard from '../components/MovieCard'
import Pagination from '../components/Pagination'

const SearchResults = () => {
  const location = useLocation()
  const query = new URLSearchParams(location.search).get('query')
  const [movies, setMovies] = useState([])
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)

  useEffect(() => {
    const fetchData = async () => {
      const data = await searchMovies(query, currentPage)
      setMovies(data.results)
      setTotalPages(data.total_pages > 10 ? 10 : data.total_pages)
    }
    fetchData()
  }, [query, currentPage])

  return (
    <div className="page">
      <h2>Search Results for "{query}"</h2>
      <div className="movie-grid">
        {movies.map(movie => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
    </div>
  )
}

export default SearchResults
