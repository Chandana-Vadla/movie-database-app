import {useEffect, useState} from 'react'
import {getUpcomingMovies} from '../api'
import MovieCard from '../components/MovieCard'
import Pagination from '../components/Pagination'

const Upcoming = () => {
  const [movies, setMovies] = useState([])
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)

  useEffect(() => {
    const fetchData = async () => {
      const data = await getUpcomingMovies(currentPage)
      setMovies(data.results)
      setTotalPages(data.total_pages > 10 ? 10 : data.total_pages)
    }
    fetchData()
  }, [currentPage])

  return (
    <div className="page">
      <h2>Upcoming</h2>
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

export default Upcoming
