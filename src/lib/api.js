const BASE = 'https://rickandmortyapi.com/api/character';

export async function fetchCharacters(filters = {}, page = 1) {
  const params = new URLSearchParams({ ...filters, page });
  const res = await fetch(`${BASE}?${params}`);
  if (!res.ok) throw new Error('Erreur API');
  return await res.json();
}
