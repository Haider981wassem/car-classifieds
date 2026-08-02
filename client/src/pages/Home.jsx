import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { fetchCities } from "../features/cities/citySlice";
import Carousel from "../components/Carousel.jsx";
import SearchBar from "../components/SearchBar.jsx";
import CategoriesGrid from "../components/CategoriesGrid.jsx";
import LatestPosts from "../components/LatestPosts.jsx";

const Home = () => {
  const dispatch = useDispatch();
  const [showSearch, setShowSearch] = useState(false);

  useEffect(() => {
    dispatch(fetchCities());
  }, [dispatch]);

  return (
    <div>
      <Carousel onToggleSearch={() => setShowSearch((s) => !s)} />
      <SearchBar show={showSearch} />
      <CategoriesGrid />
      <LatestPosts />
    </div>
  );
};

export default Home;
