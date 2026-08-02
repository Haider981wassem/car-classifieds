import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { updateMe } from "../features/auth/authSlice";

const EditProfileModal = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const [form, setForm] = useState({ name: user?.name || "", phone: user?.phone || "" });
  const [image, setImage] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    const formData = new FormData();
    formData.append("name", form.name);
    formData.append("phone", form.phone);
    if (image) formData.append("profileImage", image);

    const result = await dispatch(updateMe(formData));
    setSubmitting(false);

    if (updateMe.fulfilled.match(result)) {
      toast.success("Profile updated");
      document.getElementById("editProfileModalClose")?.click();
    } else {
      toast.error(result.payload);
    }
  };

  return (
    <div className="modal fade" id="editProfileModal" tabIndex="-1" aria-hidden="true">
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">Edit Profile</h5>
            <button id="editProfileModalClose" type="button" className="btn-close" data-bs-dismiss="modal" />
          </div>
          <form onSubmit={handleSubmit}>
            <div className="modal-body">
              <input
                name="name"
                placeholder="Name"
                className="form-control mb-3"
                value={form.name}
                onChange={handleChange}
                required
              />
              <input
                name="phone"
                placeholder="Phone"
                className="form-control mb-3"
                value={form.phone}
                onChange={handleChange}
              />
              <label className="form-label">Profile Image</label>
              <input
                type="file"
                className="form-control"
                accept="image/jpeg,image/png,image/webp"
                onChange={(e) => setImage(e.target.files[0])}
              />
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

export default EditProfileModal;
