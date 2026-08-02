import { Link } from "react-router-dom";

const API_BASE = (import.meta.env.VITE_API_URL || "http://localhost:5000/api").replace("/api", "");

const AdCard = ({ ad }) => {
  const image = ad.images?.[0] ? `${API_BASE}${ad.images[0]}` : "https://placehold.co/300x200?text=No+Image";

  return (
    <div className="card h-100 shadow-sm">
      <img src={image} className="card-img-top" style={{ height: 180, objectFit: "cover" }} alt={ad.title} />
      <div className="card-body d-flex flex-column">
        <h6 className="card-title text-truncate">{ad.title}</h6>
        <p className="text-primary fw-bold mb-1">Rs {ad.price?.toLocaleString()}</p>
        <p className="text-muted small mb-3">{ad.city?.name}</p>
        <Link to={`/ads/${ad._id}`} className="btn btn-outline-primary btn-sm mt-auto">
          More Details
        </Link>
      </div>
    </div>
  );
};

export default AdCard;
