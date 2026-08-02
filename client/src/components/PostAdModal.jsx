import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { createAd, fetchMyAds } from "../features/ads/adSlice";

const initialForm = { title: "", description: "", price: "", category: "", city: "" };

const PostAdModal = () => {
  const dispatch = useDispatch();
  const { items: categories } = useSelector((state) => state.categories);
  const { items: cities } = useSelector((state) => state.cities);
  const [form, setForm] = useState(initialForm);
  const [images, setImages] = useState([]);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    const formData = new FormData();
    Object.entries(form).forEach(([key, val]) => formData.append(key, val));
    images.forEach((img) => formData.append("images", img));

    const result = await dispatch(createAd(formData));
    setSubmitting(false);

    if (createAd.fulfilled.match(result)) {
      toast.success("Advertisement posted");
      setForm(initialForm);
      setImages([]);
      document.getElementById("postAdModalClose")?.click();
      dispatch(fetchMyAds());
    } else {
      toast.error(result.payload);
    }
  };

  return (
    <div className="modal fade" id="postAdModal" tabIndex="-1" aria-hidden="true">
      <div className="modal-dialog modal-lg">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">Post Advertisement</h5>
            <button id="postAdModalClose" type="button" className="btn-close" data-bs-dismiss="modal" />
          </div>
          <form onSubmit={handleSubmit}>
            <div className="modal-body row g-3">
              <div className="col-12">
                <input
                  name="title"
                  placeholder="Title"
                  className="form-control"
                  value={form.title}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="col-12">
                <textarea
                  name="description"
                  placeholder="Description"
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
                  placeholder="Price"
                  className="form-control"
                  value={form.price}
                  onChange={handleChange}
                  min="0"
                  required
                />
              </div>
              <div className="col-md-4">
                <select name="category" className="form-select" value={form.category} onChange={handleChange} required>
                  <option value="">Select Category</option>
                  {categories.map((c) => (
                    <option key={c._id} value={c._id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="col-md-4">
                <select name="city" className="form-select" value={form.city} onChange={handleChange} required>
                  <option value="">Select City</option>
                  {cities.map((c) => (
                    <option key={c._id} value={c._id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="col-12">
                <label className="form-label">Images (max 5)</label>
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
                {submitting ? "Posting..." : "Post Advertisement"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default PostAdModal;
