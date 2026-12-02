import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import DashboardHome from "./pages/DashboardHome";
import CategoryForm from "./forms/categoryform/CategoryForm";
import Sidebar from "./components/Sidebar";
import BannerForm from "./forms/banner/BannerForm";
import InfoForm from "./forms/info/InfoForm";
import ContactForm from "./forms/contact/ContactForm";
import CarsForm from "./forms/car/CarForm";
import AdminLogin from "./pages/AdminLogin";
import ProtectedRoute from "./components/ProtectedRoute";

// Frontend components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Banner from "./components/Banner";
import FeaturedCars from "./components/FeaturedCars";
import Collection from "./components/Collection";
import CarDetails from "./components/CarDetails";
import Heritage from "./components/Heritage";
import Contact from "./components/Contact";
import CounterForm from "./forms/counter/CounterForm";
import Counter from "./components/Counter";
import ReachUsForm from "./forms/reachus/ReachUsForm";
import ReachUs from "./components/ReachUs";

function App() {
  const location = useLocation();
  const [theme, setTheme] = useState(
    () => localStorage.getItem("autolux-theme") || "dark"
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("autolux-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((currentTheme) => currentTheme === "dark" ? "light" : "dark");
  };

  // Check if current route is admin-related
  const isAdminRoute =
    location.pathname.startsWith("/admin") ||
    location.pathname === "/login" ||
    location.pathname === "/dashboard";

  return (
    <div className="app-shell" data-theme={theme}>
    {isAdminRoute ? (
  <>
    {/* Admin Sidebar (hide only on login) */}
    {location.pathname !== "/login" && (
      <Sidebar theme={theme} onToggleTheme={toggleTheme} />
    )}

    <Routes>
      <Route path="/login" element={<AdminLogin />} />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <DashboardHome />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/categories"
        element={
          <ProtectedRoute>
            <CategoryForm />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/banners"
        element={
          <ProtectedRoute>
            <BannerForm />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/info"
        element={
          <ProtectedRoute>
            <InfoForm />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/contact"
        element={
          <ProtectedRoute>
            <ContactForm />
          </ProtectedRoute>
        }
      />

     
      <Route
        path="/admin/cars"
        element={
          <ProtectedRoute>
            <CarsForm />
          </ProtectedRoute>
        }
      />
        <Route
        path="/admin/counters"
        element={
          <ProtectedRoute>
            <CounterForm />
          </ProtectedRoute>
        }
      />
        <Route
        path="/admin/reachus"
        element={
          <ProtectedRoute>
            <ReachUsForm />
          </ProtectedRoute>
        }
      />
    </Routes>
  </>
) : (
        <>
          {/* Frontend site */}
          <Navbar theme={theme} onToggleTheme={toggleTheme} />
          <Routes>
            <Route path="/" element={
              <>
              <Banner />
              <FeaturedCars />
              <Counter />
              <ReachUs />
              </>
            } />
            <Route path="/collection" element={<Collection/>} />
            <Route path="/heritage" element={<Heritage />} />
            <Route path="/contactus" element={<Contact/>} />
              <Route path="/cars/:id" element={<CarDetails />} />
          </Routes>
          <Footer />
        </>
      )}
    </div>
  );
}

export default App;
