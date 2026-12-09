import { Search } from "lucide-react";

function SearchBar({ value, onChange, onSearch }) {
  const handleSubmit = (event) => {
    event.preventDefault();
    onSearch();
  };

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <Search size={20} className="search-icon" />

      <input
        type="text"
        placeholder="Busca por nombre o número..."
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />

      <button type="submit">
        Buscar
      </button>
    </form>
  );
}

export default SearchBar;
