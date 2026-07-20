import axios from 'axios'

const client = axios.create({
  baseURL: 'https://api.themoviedb.org/3',
  params: { language: 'en-US' },
})

client.interceptors.request.use((config) => {
  const apiKey = import.meta.env.VITE_TMDB_API_KEY

  if (!apiKey) {
    return Promise.reject(new Error('Missing VITE_TMDB_API_KEY environment variable.'))
  }

  config.params = { ...config.params, api_key: apiKey }
  return config
})

const getResults = (request) => request.then(({ data }) => data.results)

export const movieService = {
  getPopularMovies: () => getResults(client.get('/movie/popular')),
  searchMovies: (query) => getResults(client.get('/search/movie', { params: { query } })),
  getMovieDetails: (id) => client.get(`/movie/${id}`).then(({ data }) => data),
}
