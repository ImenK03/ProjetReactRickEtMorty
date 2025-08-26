import { useEffect, useState, useCallback } from 'react';
import { fetchCharacters } from './lib/api';
import CharacterCard from './components/CharacterCard';
import Filters from './components/Filters';
import LoadMoreTrigger from './components/LoadMoreTrigger';

export default function App() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(null);
  const [filters, setFilters] = useState({});

  const load = async (p = 1, reset = false) => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchCharacters(filters, p);
      setPages(data.info.pages);
      setPage(p);
      setItems(reset ? data.results : [...items, ...data.results]);
    } catch (e) {
      setError('Impossible de charger');
    }
    setLoading(false);
  };

  useEffect(() => {
    load(1, true);
  }, [filters]);

  const loadMore = useCallback(() => {
    if (page < pages) load(page + 1);
  }, [page, pages, filters]);

  return (
    <div>
      <h1 className="text-2xl font-bold p-4">Rick & Morty Explorer</h1>
      <Filters onChange={setFilters} />
      {error && <p className="text-red-500 p-2">{error}</p>}
      <div className="grid gap-2 sm:grid-cols-2 md:grid-cols-3 p-2">
        {items.map((c) => (
          <CharacterCard key={c.id} c={c} />
        ))}
      </div>
      <div className="text-center p-4">
        {loading ? (
          <p>Chargement...</p>
        ) : page >= pages ? (
          <p>Tous affichés ✅</p>
        ) : (
          <button onClick={() => loadMore()} className="border px-3 py-1">
            Charger plus
          </button>
        )}
      </div>
      {!loading && page < pages && <LoadMoreTrigger onVisible={loadMore} />}
    </div>
  );
}
