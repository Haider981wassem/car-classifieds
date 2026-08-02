import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getAdByIdApi } from "../api/adApi";

const API_BASE = (import.meta.env.VITE_API_URL || "http://localhost:5000/api").replace("/api", "");

const CarDetails = () => {
  const { id } = useParams();
  const [ad, setAd] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeImg, setActiveImg] = useState(0);

  useEffect(() => {
    setLoading(true);
    getAdByIdApi(id)
      .then((res) => setAd(res.data.data))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p className="p-4">Loading...</p>;
  if (!ad) return <p className="p-4 text-muted">Advertisement not found.</p>;

  const images = ad.images?.length ? ad.images : [null];

  return (
    <div className="p-4 row g-4">
      <div className="col-md-6">
        <img
          src={images[activeImg] ? `${API_BASE}${images[activeImg]}` : "https://placehold.co/500x350?text=No+Image"}
          className="w-100 rounded"
          style={{ height: 350, objectFit: "cover" }}
          alt={ad.title}
        />
        <div className="d-flex gap-2 mt-2">
          {images.map((img, i) => (
            <img
              key={i}
              src={img ? `${API_BASE}${img}` : "https://placehold.co/80x60"}
              className={`rounded border ${i === activeImg ? "border-primary border-2" : ""}`}
              style={{ width: 80, height: 60, objectFit: "cover", cursor: "pointer" }}
              onClick={() => setActiveImg(i)}
              alt="thumbnail"
            />
          ))}
        </div>
      </div>

      <div className="col-md-6">
        <h3>{ad.title}</h3>
        <p className="text-primary fs-4 fw-bold">Rs {ad.price?.toLocaleString()}</p>
        <p className="text-muted mb-3">
          {ad.category?.name} • {ad.city?.name}
        </p>
        <p>{ad.description}</p>

        <hr />
        <h6>Seller Info</h6>
        <p className="mb-0">{ad.user?.name}</p>
        <p className="text-muted small">{ad.user?.phone || ad.user?.email}</p>
      </div>
    </div>
  );
};

export default CarDetails;
