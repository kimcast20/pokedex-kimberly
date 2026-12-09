
function PokemonCard({ pokemon }) {
  const pokemonId = String(pokemon.id).padStart(3, "0");

  const image =
    pokemon.sprites.front_default ||
    pokemon.sprites.other["official-artwork"].front_default;

  const typeColors = {
    grass: "#A5D98C",
    fire: "#F18B75",
    water: "#82B8E9",
    bug: "#B6CD77",
    electric: "#F5D36D",
    poison: "#B88AB9",
    normal: "#C8C8B9",
    ground: "#D9BC91",
    fairy: "#E8A9C4",
    fighting: "#D68B78",
    psychic: "#E69AB5",
    rock: "#B9A98C",
    ghost: "#A69BC9",
    ice: "#9DD9D8",
    dragon: "#9289C9",
    dark: "#92847D",
    steel: "#AAB8C5",
    flying: "#A9A8DB"
  };

  const primaryType = pokemon.types[0].type.name;
  const cardColor = typeColors[primaryType] || "#A5D98C";

  return (
    <article
      className="pokemon-card"
      style={{ "--type-color": cardColor }}
    >
      <div className="pokemon-card-top"></div>

      <div className="pokemon-image">
        <img
          src={image}
          alt={pokemon.name}
          loading="lazy"
        />
      </div>

      <div className="pokemon-info">
        <h3>{pokemon.name}</h3>

        <span className="pokemon-number">
          #{pokemonId}
        </span>

        <div className="pokemon-types">
          {pokemon.types.map((item) => (
            <span
              key={item.type.name}
              className={`type-badge ${item.type.name}`}
            >
              {item.type.name}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

export default PokemonCard;
