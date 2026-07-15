import { useState, useEffect } from "react";
import axios from "axios";
import "./InfoForm.css";

export default function InfoForm() {
  const [carImage, setCarImage] = useState("");
  const [carName, setCarName] = useState("");
  const [description, setDescription] = useState("");
  const [infos, setInfos] = useState([]);
  const [editId, setEditId] = useState(null);

  // Fetch infos from backend
  useEffect(() => {
    axios.get("http://localhost:5000/api/info")
      .then(res => setInfos(res.data))
      .catch(err => console.error(err));
  }, []);

  // Handle form submit (add or update)
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        const updatedInfo = { car_image: carImage, car_name: carName, description };
        const res = await axios.put(`http://localhost:5000/api/info/${editId}`, updatedInfo);
        setInfos(infos.map(i => i._id === editId ? res.data : i));
        setEditId(null);
      } else {
        const newInfo = { car_image: carImage, car_name: carName, description };
        const res = await axios.post("http://localhost:5000/api/info", newInfo);
        setInfos([...infos, res.data]);
      }
      setCarImage("");
      setCarName("");
      setDescription("");
    } catch (err) {
      console.error(err);
    }
  };

  // Handle delete
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/info/${id}`);
      setInfos(infos.filter(i => i._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  // Handle edit
  const handleEdit = (info) => {
    setCarImage(info.car_image);
    setCarName(info.car_name);
    setDescription(info.description);
    setEditId(info._id);
  };

  return (
    <div className="info-form-container">
      <h2>{editId ? "Edit Car Information" : "Add Car Information"}</h2>
      <form className="info-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Car Image URL"
          value={carImage}
          onChange={(e) => setCarImage(e.target.value)}
        />
        <input
          type="text"
          placeholder="Car Name"
          value={carName}
          onChange={(e) => setCarName(e.target.value)}
        />
        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <button type="submit" className="submit-btn">
          {editId ? "Update Info" : "Add Info"}
        </button>
      </form>

      <div className="table-wrapper">
        <table className="info-table">
          <thead>
            <tr>
              <th>Image</th>
              <th>Name</th>
              <th>Description</th>
              <th className="actions-col">Actions</th>
            </tr>
          </thead>
          <tbody>
            {infos.map((info) => (
              <tr key={info._id}>
                <td>
                  <img src={info.car_image} alt={info.car_name} width="120" />
                </td>
                <td>{info.car_name}</td>
                <td>{info.description}</td>
                <td>
                  <button className="edit-btn" onClick={() => handleEdit(info)}>Edit</button>
                  <button className="delete-btn" onClick={() => handleDelete(info._id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
