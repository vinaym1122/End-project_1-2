import { useState } from "react";

function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");
  const [error, setError] = useState("");

  const handleSearch = () => {
    if (query.trim() === "") {
      setError("Please enter something");
      return;
    }

    setError(""); // clear error
    onSearch(query);
  };

  return (
    <div>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search news..."
      />

      <button onClick={handleSearch}>Search</button>

      {error && <p className="error">{error}</p>}
    </div>
  );
}

export default SearchBar;