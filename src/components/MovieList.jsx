import React from 'react'
import MovieCard from './MovieCard'

function MovieList({movies}) {
  if(movies.length === 0){
    return  "Movie not found";
  }
  console.log(movies);
  return (
    <div>MovieList
       <div className="movie-list">
        {movies.map(movie=>(
            <MovieCard key={movie.imdbID} movie={movie} />
        ))}
        
		  </div>
    </div>
  )
}

export default MovieList