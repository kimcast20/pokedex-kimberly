import { useEffect, useState } from "react";
import { Dices, Swords } from "lucide-react";

import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import PokemonList from "./components/PokemonList";

import {
  getPokemonList,
  getPokemonByName
} from "./services/pokemonApi";

const regions = [
  { name: "ALL", start: 1, limit: 24 },
  { name: "KANTO", start: 1, limit: 24 },
  { name: "JOHTO", start: 152, limit: 24 },
  { name: "HOENN", start: 252, limit: 24 },
  { name: "SINNOH", start: 387, limit: 24 },
  { name: "UNOVA", start: 494, limit: 24 },
  { name: "KALOS", start: 650, limit: 24 }
];

function App() {
  const [pokemon, setPokemon] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeRegion, setActiveRegion] = useState("ALL");
  const [darkMode, setDarkMode] = useState(false);
  const [battlePair, setBattlePair] = useState(null);

  const loadPokemon = async (regionName = activeRegion) => {
    const region = regions.find(
      (item) => item.name === regionName
    );

    try {
      setLoading(true);
      setError("");
      setSearch("");
      setBattlePair(null);

      const data = await getPokemonList(
        region.limit,
        region.start - 1
      );

      setPokemon(data);
    } catch {
      setError("No se pudieron cargar los Pokémon.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPokemon("ALL");
  }, []);

  const handleRegionChange = (regionName) => {
    setActiveRegion(regionName);
    loadPokemon(regionName);
  };

  const handleSearch = async () => {
    if (!search.trim()) {
      loadPokemon();
      return;
    }

    try {
      setLoading(true);
      setError("");
      setBattlePair(null);

      const result = await getPokemonByName(search);
      setPokemon([result]);
    } catch {
      setPokemon([]);
      setError("No encontramos ese Pokémon.");
    } finally {
      setLoading(false);
    }
  };

  const surpriseMe = () => {
    if (!pokemon.length) return;

    const randomPokemon =
      pokemon[Math.floor(Math.random() * pokemon.length)];

    setPokemon((previous) => [
      randomPokemon,
      ...previous.filter((item) => item.id !== randomPokemon.id)
    ]);

    setSearch("");
    setBattlePair(null);
  };

  const startBattle = () => {
    if (pokemon.length < 2) return;

    const shuffled = [...pokemon].sort(
      () => Math.random() - 0.5
    );

    setBattlePair(shuffled.slice(0, 2));
  };

  return (
    <div className={`app ${darkMode ? "dark-mode" : ""}`} id="home">
      <Header
        darkMode={darkMode}
        onToggleTheme={() => setDarkMode(!darkMode)}
      />

      <main>
        <section className="controls-section">
          <nav className="region-filters">
            {regions.map((region) => (
              <button
                key={region.name}
                className={
                  activeRegion === region.name
                    ? "region-button active"
                    : "region-button"
                }
                onClick={() => handleRegionChange(region.name)}
              >
                {region.name}
              </button>
            ))}
          </nav>

          <div className="main-controls">
            <SearchBar
              value={search}
              onChange={setSearch}
              onSearch={handleSearch}
            />

            <button
              className="action-button surprise-button"
              onClick={surpriseMe}
              disabled={!pokemon.length || loading}
            >
              <Dices size={17} />
              SURPRISE ME
            </button>

            <button
              className="action-button battle-button"
              onClick={startBattle}
              disabled={pokemon.length < 2 || loading}
            >
              <Swords size={17} />
              VS BATTLE
            </button>
          </div>
        </section>

        {battlePair && (
          <div className="battle-message">
            <span>
              ¡COMIENZA EL ENFRENTAMIENTO!
            </span>
            <strong>
              {battlePair[0].name} VS {battlePair[1].name}
            </strong>
            <button onClick={() => setBattlePair(null)}>
              Cerrar
            </button>
          </div>
        )}

        <section className="pokedex-section" id="pokedex">
          {loading ? (
            <div className="status-message">
              <div className="loader"></div>
              <p>Loading Pokémon...</p>
            </div>
          ) : error ? (
            <div className="status-message">
              <p>{error}</p>
              <button onClick={() => loadPokemon()}>
                Intentar nuevamente
              </button>
            </div>
          ) : (
            <>
              <PokemonList pokemon={pokemon} />
            </>
          )}
        </section>
      </main>

      <footer className="footer">
        POKÉDEX · EXPLORE YOUR FAVORITE POKÉMON
      </footer>
    </div>
  );
}

export default App;
