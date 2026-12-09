import PokemonCard from "./PokemonCard";

function PokemonList({ pokemon }) {
  return (
    <div className="pokemon-grid">
      {pokemon.map((item) => (
        <PokemonCard
          key={item.id}
          pokemon={item}
        />
      ))}
    </div>
  );
}

export default PokemonList;
