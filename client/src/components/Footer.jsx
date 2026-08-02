import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-dark text-white mt-auto py-4 px-4">
      <div className="d-flex flex-wrap justify-content-between">
        <div>
          <h5>CarClassifieds</h5>
          <p className="text-secondary small mb-0">Buy and sell cars easily, in your city.</p>
        </div>
        <div className="d-flex gap-3">
          <Link to="/about" className="text-white text-decoration-none">
            About Us
          </Link>
          <Link to="/contact" className="text-white text-decoration-none">
            Contact Us
          </Link>
        </div>
      </div>
      <p className="text-secondary small text-center mt-3 mb-0">
        © {new Date().getFullYear()} CarClassifieds. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
