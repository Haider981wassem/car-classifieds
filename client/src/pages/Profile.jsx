import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { fetchMyAds, removeAd } from "../features/ads/adSlice";
import EditAdModal from "../components/EditAdModal.jsx";
import EditProfileModal from "../components/EditProfileModal.jsx";

const API_BASE = (import.meta.env.VITE_API_URL || "http://localhost:5000/api").replace("/api", "");

const Profile = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { myAds } = useSelector((state) => state.ads);
  const [editingAd, setEditingAd] = useState(null);
  const [loadingAds, setLoadingAds] = useState(true);

  useEffect(() => {
    dispatch(fetchMyAds()).finally(() => setLoadingAds(false));
  }, [dispatch]);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this advertisement?")) return;
    const result = await dispatch(removeAd(id));
    if (removeAd.fulfilled.match(result)) toast.success("Advertisement deleted");
    else toast.error(result.payload);
  };

  return (
    <div className="p-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div>
          <h4 className="mb-0">{user?.name}'s Profile</h4>
          <p className="text-muted small mb-0">{user?.email}</p>
        </div>
        <button className="btn btn-outline-secondary btn-sm" data-bs-toggle="modal" data-bs-target="#editProfileModal">
          Edit Profile
        </button>
      </div>

      <h5 className="mb-3">My Advertisements</h5>

      {loadingAds ? (
        <p className="text-muted">Loading your advertisements...</p>
      ) : myAds.length === 0 ? (
        <p className="text-muted">You haven't posted any advertisements yet.</p>
      ) : (
        <div className="row g-3">
          {myAds.map((ad) => (
            <div className="col-md-3 col-sm-6" key={ad._id}>
              <div className="card h-100 shadow-sm">
                <img
                  src={ad.images?.[0] ? `${API_BASE}${ad.images[0]}` : "https://placehold.co/300x200?text=No+Image"}
                  className="card-img-top"
                  style={{ height: 160, objectFit: "cover" }}
                  alt={ad.title}
                />
                <div className="card-body">
                  <h6 className="text-truncate">{ad.title}</h6>
                  <p className="text-primary fw-bold mb-2">Rs {ad.price?.toLocaleString()}</p>
                  <div className="d-flex gap-2">
                    <Link to={`/ads/${ad._id}`} className="btn btn-sm btn-outline-primary flex-fill">
                      View
                    </Link>
                    <button
                      className="btn btn-sm btn-outline-secondary flex-fill"
                      data-bs-toggle="modal"
                      data-bs-target="#editAdModal"
                      onClick={() => setEditingAd(ad)}
                    >
                      Edit
                    </button>
                    <button className="btn btn-sm btn-outline-danger flex-fill" onClick={() => handleDelete(ad._id)}>
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <EditAdModal ad={editingAd} />
      <EditProfileModal />
    </div>
  );
};

export default Profile;
