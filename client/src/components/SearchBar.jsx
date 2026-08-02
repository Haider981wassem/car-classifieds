import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchAds } from "../features/ads/adSlice";
import AdCard from "./AdCard.jsx";

const SearchBar = ({ show }) => {
  const dispatch = useDispatch();
  const { items: categories } = useSelector((state) => state.categories);
  const { items: cities } = useSelector((state) => state.cities);
  const { items: results, loading } = useSelector((state) => state.ads);
  const [filters, setFilters] = useState({ keyword: "", category: "", city: "" });
  const [searched, setSearched] = useState(false);

  const handleChange = (e) => setFilters({ ...filters, [e.target.name]: e.target.value });

  const handleSearch = (e) => {
    e.preventDefault();
    dispatch(fetchAds(filters));
    setSearched(true);
  };

  if (!show) return null;

  return (
    <div className="p-4 bg-light">
      <form className="row g-2 align-items-end" onSubmit={handleSearch}>
        <div className="col-md-4">
          <input
            name="keyword"
            placeholder="Search by name"
            className="form-control"
            value={filters.keyword}
            onChange={handleChange}
          />
        </div>
        <div className="col-md-3">
          <select name="category" className="form-select" value={filters.category} onChange={handleChange}>
            <option value="">All Categories</option>
            {categories.map((c) => (
              <option key={c._id} value={c._id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
        <div className="col-md-3">
          <select name="city" className="form-select" value={filters.city} onChange={handleChange}>
            <option value="">All Cities</option>
            {cities.map((c) => (
              <option key={c._id} value={c._id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
        <div className="col-md-2">
          <button type="submit" className="btn btn-primary w-100">
            Search
          </button>
        </div>
      </form>

      {searched && (
        <div className="mt-4">
          {loading ? (
            <p>Loading...</p>
          ) : results.length === 0 ? (
            <p className="text-muted">No advertisements found.</p>
          ) : (
            <div className="row g-3">
              {results.map((ad) => (
                <div className="col-md-3" key={ad._id}>
                  <AdCard ad={ad} />
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchBar;
