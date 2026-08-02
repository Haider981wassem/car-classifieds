import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchLatestAds } from "../features/ads/adSlice";
import AdCard from "./AdCard.jsx";

const LatestPosts = () => {
  const dispatch = useDispatch();
  const { latest } = useSelector((state) => state.ads);

  useEffect(() => {
    dispatch(fetchLatestAds());
  }, [dispatch]);

  return (
    <div className="p-4">
      <h4 className="mb-3">Latest Advertisements</h4>
      <div className="row g-3">
        {latest.map((ad) => (
          <div className="col-md-3 col-sm-6" key={ad._id}>
            <AdCard ad={ad} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default LatestPosts;
