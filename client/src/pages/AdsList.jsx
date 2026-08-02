import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { fetchAds } from "../features/ads/adSlice";
import AdCard from "../components/AdCard.jsx";

const AdsList = () => {
  const dispatch = useDispatch();
  const [searchParams, setSearchParams] = useSearchParams();
  const { items, loading, page, totalPages } = useSelector((state) => state.ads);

  const category = searchParams.get("category") || "";
  const city = searchParams.get("city") || "";
  const keyword = searchParams.get("keyword") || "";
  const currentPage = Number(searchParams.get("page")) || 1;

  useEffect(() => {
    dispatch(fetchAds({ category, city, keyword, page: currentPage }));
  }, [dispatch, category, city, keyword, currentPage]);

  const goToPage = (p) => {
    const params = Object.fromEntries(searchParams);
    setSearchParams({ ...params, page: p });
  };

  return (
    <div className="p-4">
      <h4 className="mb-3">Advertisements {items.length > 0 && `(${items.length})`}</h4>

      {loading ? (
        <p>Loading...</p>
      ) : items.length === 0 ? (
        <p className="text-muted">No advertisements found.</p>
      ) : (
        <>
          <div className="row g-3">
            {items.map((ad) => (
              <div className="col-md-3 col-sm-6" key={ad._id}>
                <AdCard ad={ad} />
              </div>
            ))}
          </div>

          {totalPages > 1 && (
            <div className="d-flex justify-content-center gap-2 mt-4">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <button
                  key={p}
                  className={`btn btn-sm ${p === page ? "btn-primary" : "btn-outline-primary"}`}
                  onClick={() => goToPage(p)}
                >
                  {p}
                </button>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default AdsList;
