import {useParams} from 'react-router-dom'
import { useEffect, useState } from 'react'

function MovieDetails() {
    const {id}=useParams();
    const [movie,setMovie]=useState(null);
    useEffect(()=>{
        async function getmovies(){
            const res = await fetch(`https://www.omdbapi.com/?apikey=d3210cf5&i=${id}`);
            const days= await res.json();
            console.log(days);
            setMovie(days);        
      }
      getmovies();
    },[id])
     if(!movie) return <p>Loading...</p>
  return (
    <div>MovieDetails
        <h2>{movie.Title}</h2>
        <img alt={movie.Title} src={movie.Poster}/><p>{movie.Plot}</p><p>{movie.Year}</p>   
    </div>

  )
}

export default MovieDetails