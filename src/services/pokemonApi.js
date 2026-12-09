const API_URL = "https://pokeapi.co/api/v2/pokemon";

export const getPokemonList = async (limit = 24, offset = 0) => {
  const response = await fetch(
    `${API_URL}?limit=${limit}&offset=${offset}`
  );

  if (!response.ok) {
    throw new Error("No se pudo obtener la lista de Pokémon");
  }

  const data = await response.json();

  const pokemonDetails = await Promise.all(
    data.results.map(async (pokemon) => {
      const pokemonResponse = await fetch(pokemon.url);
      return await pokemonResponse.json();
    })
  );

  return pokemonDetails;
};

export const getPokemonByName = async (name) => {
  const response = await fetch(
    `${API_URL}/${name.toLowerCase().trim()}`
  );

  if (!response.ok) {
    throw new Error("Pokémon no encontrado");
  }

  return await response.json();
};
