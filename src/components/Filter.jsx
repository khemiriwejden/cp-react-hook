function Filter({ searchTitle, setSearchTitle, minRating, setMinRating }) {
  return (
    <section className="card filter-card">
      <h2>Filtrer les films</h2>
      <div className="filter-row">
        <label>
          Titre
          <input
            type="text"
            value={searchTitle}
            onChange={(event) => setSearchTitle(event.target.value)}
            placeholder="Rechercher par titre"
          />
        </label>
        <label>
          Note minimale
          <input
            type="number"
            min="1"
            max="10"
            value={minRating}
            onChange={(event) => setMinRating(event.target.value)}
          />
        </label>
      </div>
    </section>
  );
}

export default Filter;
