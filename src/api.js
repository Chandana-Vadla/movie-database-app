const API_KEY = 'e8a534cd6210546c0d0f19ac5aeb085d'
const BASE_URL = 'https://api.themoviedb.org/3'

export const getImageURL = path => `https://image.tmdb.org/t/p/w500${path}`

export const getPopularMovies = async (page = 1) => {
  const res = await fetch(
    `${BASE_URL}/movie/popular?api_key=${API_KEY}&language=en-US&page=${page}`,
  )
  return res.json()
}

export const getTopRatedMovies = async (page = 1) => {
  const res = await fetch(
    `${BASE_URL}/movie/top_rated?api_key=${API_KEY}&language=en-US&page=${page}`,
  )
  return res.json()
}

export const getUpcomingMovies = async (page = 1) => {
  const res = await fetch(
    `${BASE_URL}/movie/upcoming?api_key=${API_KEY}&language=en-US&page=${page}`,
  )
  return res.json()
}

export const getMovieDetails = async id => {
  const res = await fetch(
    `${BASE_URL}/movie/${id}?api_key=${API_KEY}&language=en-US`,
  )
  return res.json()
}

export const getMovieCredits = async id => {
  const res = await fetch(
    `${BASE_URL}/movie/${id}/credits?api_key=${API_KEY}&language=en-US`,
  )
  return res.json()
}

export const searchMovies = async (query, page = 1) => {
  const res = await fetch(
    `${BASE_URL}/search/movie?api_key=${API_KEY}&language=en-US&query=${query}&page=${page}`,
  )
  return res.json()
}
