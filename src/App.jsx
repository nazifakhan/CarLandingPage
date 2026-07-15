import { Routes, Route } from "react-router-dom";
import DashboardHome from "./pages/DashboardHome";
import CategoryForm from "./forms/categoryform/CategoryForm";
import Sidebar from "./components/Sidebar";
import BannerForm from "./forms/banner/BannerForm";
import InfoForm from "./forms/info/InfoForm";
import ContactForm from "./forms/contact/ContactForm";
import CarsForm from "./forms/car/CarForm";

function App() {
  return (
    <div>
       <Sidebar />
    <Routes>
      <Route path="/dashboard" element={<DashboardHome />} />
       <Route path="/admin/categories" element={<CategoryForm />} />
       <Route path="/admin/banners" element={<BannerForm />} />
       <Route path="/admin/info" element={<InfoForm />} />
       <Route path="/admin/contact" element={<ContactForm />} />
       <Route path="/admin/cars" element={<CarsForm />} />




    </Routes>
    </div>
  );
}

export default App;
