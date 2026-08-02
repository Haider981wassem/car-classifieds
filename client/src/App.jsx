import { Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import PublicLayout from "./layouts/PublicLayout.jsx";
import PrivateLayout from "./layouts/PrivateLayout.jsx";
import Home from "./pages/Home.jsx";
import VerifyOtp from "./pages/VerifyOtp.jsx";
import AdsList from "./pages/AdsList.jsx";
import CarDetails from "./pages/CarDetails.jsx";
import Profile from "./pages/Profile.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";

function App() {
  return (
    <>
      <ToastContainer position="top-center" autoClose={3000} />
      <Routes>
        {/* Public routes - anyone can access */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/verify-otp" element={<VerifyOtp />} />
          <Route path="/ads" element={<AdsList />} />
          <Route path="/ads/:id" element={<CarDetails />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Route>

        {/* Private routes - require login */}
        <Route element={<PrivateLayout />}>
          <Route path="/profile" element={<Profile />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
