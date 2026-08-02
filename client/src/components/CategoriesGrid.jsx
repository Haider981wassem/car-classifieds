import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { getAdsApi } from "../api/adApi";

const CATEGORY_IMAGES = {
  Sedan: "/img/Sedan.jpg",
  SUV: "/img/SUV.avif",
  Hatchback: "/img/Hatchback.avif",
  Convertible: "/img/Convertible.avif",
  Coupe: "/img/Sports.avif",
  Truck: "/img/Crossover.avif",
};
const FALLBACK_IMG = "/img/Hatchback.avif";

const CategoriesGrid = () => {
  const { items: categories } = useSelector((state) => state.categories);
  const [counts, setCounts] = useState({});

  useEffect(() => {
    if (categories.length === 0) return;
    Promise.all(
      categories.map((c) => getAdsApi({ category: c._id, limit: 1 }).then((res) => [c._id, res.data.data.total]))
    ).then((entries) => setCounts(Object.fromEntries(entries)));
  }, [categories]);

  return (
    <div className="p-4">
      <h4 className="mb-3">Browse by Category</h4>
      <div className="row g-3">
        {categories.map((c) => (
          <div className="col-md-2 col-sm-4 col-6" key={c._id}>
            <Link to={`/ads?category=${c._id}`} className="text-decoration-none">
              <div className="card text-center shadow-sm h-100 overflow-hidden">
                <img
                  src={CATEGORY_IMAGES[c.name] || FALLBACK_IMG}
                  alt={c.name}
                  style={{ height: 100, objectFit: "cover" }}
                />
                <div className="p-2">
                  <h6 className="mb-1 text-dark">{c.name}</h6>
                  <span className="text-muted small">{counts[c._id] ?? "..."} cars</span>
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoriesGrid;
