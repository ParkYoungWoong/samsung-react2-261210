import type { MovieDetails } from '@/types/movie'

export default async function MovieDetailsPage({
  params
}: PageProps<'/movies/[movieId]'>) {
  const { movieId } = await params

  async function fetchMovie() {
    // await new Promise(resolve => setTimeout(resolve, 2000))
    const res = await fetch(`https://omdbapi.com/?apikey=9d38c929&i=${movieId}`)
    const movie: MovieDetails = await res.json()
    return movie
  }
  const movie = await fetchMovie()

  return (
    <>
      <h1>{movie.Title}</h1>
      <p>{movie.Plot}</p>
    </>
  )
}
