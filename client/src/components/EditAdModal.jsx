import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { updateAd } from "../features/ads/adSlice";

const EditAdModal = ({ ad }) => {
  const dispatch = useDispatch();
  const { items: categories } = useSelector((state) => state.categories);
  const { items: cities } = useSelector((state) => state.cities);
  const [form, setForm] = useState({ title: "", description: "", price: "", category: "", city: "" });
  const [images, setImages] = useState([]);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (ad) {
      setForm({
        title: ad.title,
        description: ad.description,
        price: ad.price,
        category: ad.category?._id || ad.category,
        city: ad.city?._id || ad.city,
      });
    }
  }, [ad]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    const formData = new FormData();
    Object.entries(form).forEach(([key, val]) => formData.append(key, val));
    images.forEach((img) => formData.append("images", img));

    const result = await dispatch(updateAd({ id: ad._id, formData }));
    setSubmitting(false);

    if (updateAd.fulfilled.match(result)) {
      toast.success("Advertisement updated");
      document.getElementById("editAdModalClose")?.click();
    } else {
      toast.error(result.payload);
    }
  };

  return (
    <div className="modal fade" id="editAdModal" tabIndex="-1" aria-hidden="true">
      <div className="modal-dialog modal-lg">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">Edit Advertisement</h5>
            <button id="editAdModalClose" type="button" className="btn-close" data-bs-dismiss="modal" />
          </div>
          <form onSubmit={handleSubmit}>
            <div className="modal-body row g-3">
              <div className="col-12">
                <input name="title" className="form-control" value={form.title} onChange={handleChange} required />
              </div>
              <div className="col-12">
                <textarea
                  name="description"
                  className="form-control"
                  rows={3}
                  value={form.description}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="col-md-4">
                <input
                  type="number"
                  name="price"
                  className="form-control"
                  value={form.price}
                  onChange={handleChange}
                  min="0"
                  required
                />
              </div>
              <div className="col-md-4">
                <select name="category" className="form-select" value={form.category} onChange={handleChange} required>
                  {categories.map((c) => (
                    <option key={c._id} value={c._id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="col-md-4">
                <select name="city" className="form-select" value={form.city} onChange={handleChange} required>
                  {cities.map((c) => (
                    <option key={c._id} value={c._id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="col-12">
                <label className="form-label">Replace images (optional)</label>
                <input
                  type="file"
                  className="form-control"
                  multiple
                  accept="image/jpeg,image/png,image/webp"
                  onChange={(e) => setImages(Array.from(e.target.files).slice(0, 5))}
                />
              </div>
            </div>
            <div className="modal-footer">
              <button type="submit" className="btn btn-primary w-100" disabled={submitting}>
                {submitting ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditAdModal;
