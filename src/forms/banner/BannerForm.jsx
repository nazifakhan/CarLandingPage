import { useState, useEffect } from "react";
import axios from "axios";
import "./BannerForm.css";

export default function BannerForm() {
  const [bannerImage, setBannerImage] = useState("");
  const [bannerText, setBannerText] = useState("");
  const [banners, setBanners] = useState([]);
  const [editId, setEditId] = useState(null);

  // Fetch banners from backend
  useEffect(() => {
    axios.get("http://localhost:5000/api/banners")
      .then(res => setBanners(res.data))
      .catch(err => console.error(err));
  }, []);

  // Handle form submit (add or update)
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        // Update existing banner
        const updatedBanner = { banner_image: bannerImage, banner_text: bannerText };
        const res = await axios.put(`http://localhost:5000/api/banners/${editId}`, updatedBanner);
        setBanners(banners.map(b => b._id === editId ? res.data : b));
        setEditId(null);
      } else {
        // Add new banner
        const newBanner = { banner_image: bannerImage, banner_text: bannerText };
        const res = await axios.post("http://localhost:5000/api/banners", newBanner);
        setBanners([...banners, res.data]);
      }
      setBannerImage("");
      setBannerText("");
    } catch (err) {
      console.error(err);
    }
  };

  // Handle delete
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/banners/${id}`);
      setBanners(banners.filter(b => b._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  // Handle edit (prefill form)
  const handleEdit = (banner) => {
    setBannerImage(banner.banner_image);
    setBannerText(banner.banner_text);
    setEditId(banner._id);
  };

  return (
    <div className="banner-form-container">
      <h2>{editId ? "Edit Banner" : "Add Banner"}</h2>
      <form className="banner-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Banner Image URL"
          value={bannerImage}
          onChange={(e) => setBannerImage(e.target.value)}
        />
        <input
          type="text"
          placeholder="Banner Text"
          value={bannerText}
          onChange={(e) => setBannerText(e.target.value)}
        />
        <button type="submit" className="submit-btn">
          {editId ? "Update Banner" : "Add Banner"}
        </button>
      </form>

      <div className="table-wrapper">
        <table className="banner-table">
          <thead>
            <tr>
              <th>Image</th>
              <th>Text</th>
              <th className="actions-col">Actions</th>
            </tr>
          </thead>
          <tbody>
            {banners.map((banner) => (
              <tr key={banner._id}>
                <td>
                  <img src={banner.banner_image} alt="Banner" width="120" />
                </td>
                <td>{banner.banner_text}</td>
                <td>
                  <button className="edit-btn" onClick={() => handleEdit(banner)}>Edit</button>
                  <button className="delete-btn" onClick={() => handleDelete(banner._id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
