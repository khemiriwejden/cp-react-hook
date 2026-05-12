import './MovieCard.css';

function MovieCard({ movie }) {
  return (
    <article className="movie-card">
      <img src={movie.posterURL} alt={movie.title} className="movie-poster" />
      <div className="movie-content">
        <h3>{movie.title}</h3>
        <p>{movie.description}</p>
        <div className="movie-meta">
          <span>Note: {movie.rating}/10</span>
        </div>
      </div>
    </article>
  );
}

export default MovieCard;
