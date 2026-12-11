// http://localhost:3000/movies/tt4116284?abc=778899
import type { MovieDetails } from '@/types/movie'
import Image from 'next/image'
import Modal from '@/components/Modal'
import Link from 'next/link'
import type { Metadata } from 'next'
import axios from 'axios'
import { cache } from 'react'

// Fetch
async function fetchMovie(movieId: string) {
  const res = await fetch(
    `https://omdbapi.com/?apikey=${process.env.OMDB_API_KEY}&i=${movieId}`
  )
  const movie: MovieDetails = await res.json()
  return movie
}
// // Axios
// const fetchMovieWithAxios = cache(async function (movieId: string) {
//   const { data: movie } = await axios.get<MovieDetails>(
//     `https://omdbapi.com/?apikey=9d38c929&i=${movieId}`
//   )
//   return movie
// })
// // Fetch with Caching
// async function fetchMovieWithCache(movieId: string) {
//   const res = await fetch(`https://omdbapi.com/?apikey=9d38c929&i=${movieId}`, {
//     cache: 'force-cache'
//   })
//   const movie: MovieDetails = await res.json()
//   return movie
// }
// // Axios with Caching
// async function fetchMovieWithAxiosCache(movieId: string) {
//   'use cache'
//   const { data: movie } = await axios.get<MovieDetails>(
//     `https://omdbapi.com/?apikey=9d38c929&i=${movieId}`
//   )
//   return movie
// }

export async function generateMetadata({
  params
}: PageProps<'/movies/[movieId]'>): Promise<Metadata> {
  const { movieId } = await params
  const movie = await fetchMovie(movieId)

  return {
    title: movie.Title,
    description: movie.Plot,
    openGraph: {
      type: 'website',
      siteName: '삼성전자 React 심화',
      title: movie.Title,
      description: movie.Plot,
      images: movie.Poster
    }
  }
}

export default async function MovieDetailsPage({
  params,
  searchParams
}: PageProps<'/movies/[movieId]'>) {
  const { movieId } = await params
  const { abc } = await searchParams
  console.log('ABC::::::', abc)

  const movie = await fetchMovie(movieId)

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

// Next.js 16 핵심 정리 | HEROPY.DEV
// React Context API 핵심 정리 | HEROPY.DEV
