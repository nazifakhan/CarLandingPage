import { useState, useEffect } from "react";
import axios from "axios";
import "./CarForm.css";

export default function CarsForm() {
  const [carName, setCarName] = useState("");
  const [carImage, setCarImage] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [featured, setFeatured] = useState(false);
  const [categoryId, setCategoryId] = useState("");
  const [categories, setCategories] = useState([]);
  const [cars, setCars] = useState([]);
  const [editId, setEditId] = useState(null);

  // Fetch categories and cars
  useEffect(() => {
    axios.get("http://localhost:5000/api/categories")
      .then(res => setCategories(res.data))
      .catch(err => console.error(err));

    axios.get("http://localhost:5000/api/cars")
      .then(res => setCars(res.data))
      .catch(err => console.error(err));
  }, []);

  // Handle form submit (add or update)
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const carData = {
        category_id: categoryId,
        car_name: carName,
        car_image: carImage,
        description,
        price,
        featured
      };

      if (editId) {
        const res = await axios.put(`http://localhost:5000/api/cars/${editId}`, carData);
        setCars(cars.map(c => c._id === editId ? res.data : c));
        setEditId(null);
      } else {
        const res = await axios.post("http://localhost:5000/api/cars", carData);
        setCars([...cars, res.data]);
      }

      // Reset form
      setCarName("");
      setCarImage("");
      setDescription("");
      setPrice("");
      setFeatured(false);
      setCategoryId("");
    } catch (err) {
      console.error(err);
    }
  };

  // Handle delete
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/cars/${id}`);
      setCars(cars.filter(c => c._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  // Handle edit
  const handleEdit = (car) => {
    setCarName(car.car_name);
    setCarImage(car.car_image);
    setDescription(car.description);
    setPrice(car.price);
    setFeatured(car.featured);
    setCategoryId(car.category_id?._id || car.category_id);
    setEditId(car._id);
  };

  return (
    <div className="cars-form-container">
      <h2>{editId ? "Edit Car" : "Add Car"}</h2>
      <form className="cars-form" onSubmit={handleSubmit}>
        <select
          value={categoryId}
          onChange={(e) => setCategoryId(e.target.value)}
          required
        >
          <option value="">Select Category</option>
          {categories.map(cat => (
            <option key={cat._id} value={cat._id}>{cat.category_name}</option>
          ))}
        </select>
        <input
          type="text"
          placeholder="Car Name"
          value={carName}
          onChange={(e) => setCarName(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Car Image URL"
          value={carImage}
          onChange={(e) => setCarImage(e.target.value)}
        />
        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
        />
        <label className="featured-label">
          <input
            type="checkbox"
            checked={featured}
            onChange={(e) => setFeatured(e.target.checked)}
          />
          Featured
        </label>
        <button type="submit" className="submit-btn">
          {editId ? "Update Car" : "Add Car"}
        </button>
      </form>

      <div className="table-wrapper">
        <table className="cars-table">
          <thead>
            <tr>
              <th>Category</th>
              <th>Name</th>
              <th>Image</th>
              <th>Description</th>
              <th>Price</th>
              <th>Featured</th>
              <th className="actions-col">Actions</th>
            </tr>
          </thead>
          <tbody>
            {cars.map((car) => (
              <tr key={car._id}>
                <td>{car.category_id?.category_name || "N/A"}</td>
                <td>{car.car_name}</td>
                <td><img src={car.car_image} alt={car.car_name} width="100" /></td>
                <td>{car.description}</td>
                <td>{car.price}</td>
                <td>{car.featured ? "Yes" : "No"}</td>
                <td>
                  <button className="edit-btn" onClick={() => handleEdit(car)}>Edit</button>
                  <button className="delete-btn" onClick={() => handleDelete(car._id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
