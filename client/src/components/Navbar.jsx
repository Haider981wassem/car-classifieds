import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { fetchCategories } from "../features/categories/categorySlice";
import { logout } from "../features/auth/authSlice";
import LoginModal from "./LoginModal.jsx";
import SignupModal from "./SignupModal.jsx";
import PostAdModal from "./PostAdModal.jsx";

const Navbar = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { items: categories } = useSelector((state) => state.categories);

  useEffect(() => {
    if (categories.length === 0) dispatch(fetchCategories());
  }, [dispatch, categories.length]);

  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm px-4">
        <Link to="/" className="navbar-brand fw-bold">
          CarClassifieds
        </Link>

        <div className="dropdown mx-2">
          <button className="btn btn-light dropdown-toggle" data-bs-toggle="dropdown">
            Categories
          </button>
          <ul className="dropdown-menu">
            {categories.map((c) => (
              <li key={c._id}>
                <Link className="dropdown-item" to={`/ads?category=${c._id}`}>
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="ms-auto d-flex align-items-center gap-2">
          {user ? (
            <div className="dropdown d-flex align-items-center gap-2">
              <button className="btn btn-primary btn-sm" data-bs-toggle="modal" data-bs-target="#postAdModal">
                Post Ad
              </button>
              <button
                className="btn btn-outline-secondary dropdown-toggle"
                data-bs-toggle="dropdown"
              >
                {user.name}
              </button>
              <ul className="dropdown-menu dropdown-menu-end">
                <li>
                  <Link className="dropdown-item" to="/profile">
                    Profile
                  </Link>
                </li>
                <li>
                  <button className="dropdown-item" onClick={() => dispatch(logout())}>
                    Logout
                  </button>
                </li>
              </ul>
            </div>
          ) : (
            <>
              <button className="btn btn-outline-primary" data-bs-toggle="modal" data-bs-target="#loginModal">
                Login
              </button>
              <button className="btn btn-primary" data-bs-toggle="modal" data-bs-target="#signupModal">
                Sign Up
              </button>
            </>
          )}
        </div>
      </nav>
      <LoginModal />
      <SignupModal />
      <PostAdModal />
    </>
  );
};

export default Navbar;
