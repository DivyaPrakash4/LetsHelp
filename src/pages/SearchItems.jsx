import React, { useState, useEffect } from "react";
import { getItems } from "../utils/storage";
import ItemCard from "../components/ItemCard";

const SearchItems = () => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  useEffect(() => {
    const lost = getItems("lost");
    const found = getItems("found");
    setResults([...lost, ...found]);
  }, []);

  const handleSearch = (e) => {
    setQuery(e.target.value);
  };

  const filtered = results.filter((item) =>
    item.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="container mt-5">
      <h3>Search Items</h3>
      <input
        type="text"
        className="form-control mb-3"
        placeholder="Search by item name"
        value={query}
        onChange={handleSearch}
      />
      {filtered.length ? (
        filtered.map((item, idx) => <ItemCard key={idx} item={item} />)
      ) : (
        <p>No items found.</p>
      )}
    </div>
  );
};

export default SearchItems;
