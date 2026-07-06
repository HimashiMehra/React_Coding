import { useState, useEffect } from 'react';
import './App.css';

export default function App() {
  const [movies, setMovies] = useState([]); // We need our movies memory box to store the API data.
  const [searchTerm, setSearchTerm] = useState(''); // We need a memory box to remember what the user types in the search bar.

  const searchMovies = async (title) => { // This function fetches data based on the 'title' we pass to it.
    try {
      const response = await fetch(`https://www.omdbapi.com/?s=${title}&apikey=ce1d37c8`); // We inject the search title into the URL and wait for the response.
      const data = await response.json(); // We unpack the text response into a JavaScript object.

      if (data.Search) { // If the API found movies...
        setMovies(data.Search); // ...save them to our memory box!
      } else {
        setMovies([]); // Otherwise, empty the memory box (e.g., if no movie is found).
      }
    } catch (error) {
      console.error("Failed to fetch movies", error); // Log any network errors to the console.
    }
  };

  useEffect(() => { // useEffect runs automatically in the background.
    searchMovies('don'); // When the app loads, we search for "don" by default so the screen isn't empty.
  }, []); // The empty array ensures this only runs ONCE when the app first opens.

  return ( // Everything inside 'return' is what the user will actually see on the screen.
    <div className="app-container"> {/* The main wrapper for our app. */}
      <h1 className="title">Movie Search</h1> {/* The big title at the top. */}
      
      <div className="search-container"> {/* The Search Bar UI container. */}
        <input 
          type="text" 
          placeholder="Search for a movie..." 
          value={searchTerm} // We link this input to our 'searchTerm' memory box.
          onChange={(event) => setSearchTerm(event.target.value)} // Every time you type, it updates the memory instantly.
          className="search-input" 
        />
        
        <button 
          className="search-button"
          onClick={() => searchMovies(searchTerm)} // Triggers our fetch function using whatever is currently typed in memory!
        >
          Search
        </button>
      </div>

      <div className="movies-grid"> {/* The container box to hold the grid of movies. */}
        {movies.map((movie) => (
          <div key={movie.imdbID} className="movie-card"> {/* For every movie, we create a card. The 'key' helps React track this specific box. */}
            <img src={movie.Poster} alt={movie.Title} className="movie-image" /> {/* We display the poster image. */}
            <h3 className="movie-title">{movie.Title}</h3> {/* We display the movie title. */}
            <p className="movie-year">Year: {movie.Year}</p> {/* We display the movie release year. */}
            <p className="movie-type">Type: {movie.Type}</p> {/* We display the movie type (movie/series). */}
          </div>
        ))}
      </div>
    </div>
  );
}
