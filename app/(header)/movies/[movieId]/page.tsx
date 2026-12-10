import type { MovieDetails } from '@/types/movie'
import Image from 'next/image'
import Modal from '@/components/Modal'
import Link from 'next/link'

// http://localhost:3000/movies/tt4116284?abc=778899

export default async function MovieDetailsPage({
  params,
  searchParams
}: PageProps<'/movies/[movieId]'>) {
  const { movieId } = await params
  const { abc } = await searchParams
  console.log('ABC::::::', abc)

  async function fetchMovie() {
    // await new Promise(resolve => setTimeout(resolve, 2000))
    const res = await fetch(`https://omdbapi.com/?apikey=9d38c929&i=${movieId}`)
    const movie: MovieDetails = await res.json()
    return movie
  }
  const movie = await fetchMovie()

  return (
    <Modal>
      <h1>{movie.Title}</h1>
      <p>{movie.Plot}</p>
      <Link href={`/poster/${movieId}`}>
        <Image
          src={movie.Poster}
          alt={movie.Title}
          width={400}
          height={600}
        />
      </Link>
    </Modal>
  )
}
