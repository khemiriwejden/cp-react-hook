import MovieCard from './MovieCard.jsx';

function MovieList({ movies }) {
  if (movies.length === 0) {
    return <p className="empty-state">Aucun film ne correspond aux filtres.</p>;
  }

  return (
    <section className="movie-list">
      {movies.map((movie) => (
        <MovieCard key={`${movie.title}-${movie.rating}-${movie.posterURL}`} movie={movie} />
      ))}
    </section>
  );
}

export default MovieList;
