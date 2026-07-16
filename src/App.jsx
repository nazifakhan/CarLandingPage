import { Routes, Route, useLocation } from "react-router-dom";
import DashboardHome from "./pages/DashboardHome";
import CategoryForm from "./forms/categoryform/CategoryForm";
import Sidebar from "./components/Sidebar";
import BannerForm from "./forms/banner/BannerForm";
import InfoForm from "./forms/info/InfoForm";
import ContactForm from "./forms/contact/ContactForm";
import CarsForm from "./forms/car/CarForm";
import AdminLogin from "./pages/AdminLogin";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  const location = useLocation();

  // Hide sidebar on login page
  const hideSidebar = location.pathname === "/" || location.pathname === "/login";

  return (
    <div>
      {!hideSidebar && <Sidebar />}
      <Routes>
        {/* Public route */}
        <Route path="/" element={<AdminLogin />} />
        <Route path="/login" element={<AdminLogin />} />

        {/* Protected routes */}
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
      </Routes>
    </div>
  );
}

export default App;
