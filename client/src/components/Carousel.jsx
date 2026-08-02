const Carousel = ({ onToggleSearch }) => {
  return (
    <div
      className="text-white text-center py-5 px-4"
      style={{
        backgroundImage: "linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(/img/banners/banner-1.png)",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <h1 className="fw-bold mb-3">Find Your Next Car</h1>
      <p className="mb-4">Browse thousands of listings across the country</p>
      <button className="btn btn-light" onClick={onToggleSearch}>
        Search Advertisement
      </button>
    </div>
  );
};

export default Carousel;
