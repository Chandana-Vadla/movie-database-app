import {useEffect, useState} from 'react'
import {useParams} from 'react-router-dom'
import {getMovieDetails, getMovieCredits, getImageURL} from '../api'

const MovieDetails = () => {
  const {id} = useParams()
  const [movie, setMovie] = useState(null)
  const [cast, setCast] = useState([])

  useEffect(() => {
    const fetchData = async () => {
      const movieData = await getMovieDetails(id)
      const castData = await getMovieCredits(id)
      setMovie(movieData)
      setCast(castData.cast.slice(0, 12))
    }
    fetchData()
  }, [id])

  if (!movie) return <p>Loading...</p>

  return (
    <div className="page">
      <div className="movie-details">
        <img src={getImageURL(movie.poster_path)} alt={movie.title} />
        <div>
          <h2>{movie.title}</h2>
          <p>Rating: {movie.vote_average}</p>
          <p>Duration: {movie.runtime} mins</p>
          <p>Genre: {movie.genres?.map(g => g.name).join(', ')}</p>
          <p>Release Date: {movie.release_date}</p>
          <p>{movie.overview}</p>
        </div>
      </div>

      <h3>Cast</h3>
      <div className="cast-grid">
        {cast.map(member => (
          <div key={member.id} className="cast-card">
            <img src={getImageURL(member.profile_path)} alt={member.name} />
            <p>{member.original_name}</p>
            <p>as {member.character}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default MovieDetails
