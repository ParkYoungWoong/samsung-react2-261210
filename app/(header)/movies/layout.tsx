'use client'
import type { MoviesResponse, Movie } from '@/types/movie'
import { useState } from 'react'
import Link from 'next/link'

export default function MoviesLayout({ children }: LayoutProps<'/movies'>) {
  const [searchText, setSearchText] = useState('')
  const [movies, setMovies] = useState<Movie[]>([])

  async function fetchMovies() {
    const res = await fetch(
      `https://omdbapi.com/?apikey=9d38c929&s=${searchText}`
    )
    const data: MoviesResponse = await res.json()
    const movies = data.Response === 'True' ? data.Search : []
    setMovies(movies)
    return movies
  }
  return (
    <>
      <form
        onSubmit={e => {
          e.preventDefault()
          fetchMovies()
        }}>
        <input
          value={searchText}
          onChange={e => setSearchText(e.target.value)}
        />
        <button type="submit">검색</button>
      </form>
      <ul>
        {movies.map(movie => (
          <li key={movie.imdbID}>
            <Link href={`/movies/${movie.imdbID}`}>
              {movie.Title} ({movie.Year})
            </Link>
          </li>
        ))}
      </ul>
      {children}
    </>
  )
}
