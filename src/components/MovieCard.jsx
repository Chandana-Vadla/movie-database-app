import {useHistory} from 'react-router-dom'
import {getImageURL} from '../api'

const MovieCard = ({movie}) => {
  const history = useHistory()

  return (
    <div className="movie-card">
      <img src={getImageURL(movie.poster_path)} alt={movie.title} />
      <h3>{movie.title}</h3>
      <p>Rating: {movie.vote_average}</p>
      <button type="button" onClick={() => history.push(`/movie/${movie.id}`)}>
        View Details
      </button>
    </div>
  )
}

export default MovieCard
