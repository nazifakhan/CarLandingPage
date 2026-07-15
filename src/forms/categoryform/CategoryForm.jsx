import { useEffect, useState } from "react";
import {
  getCategories,
  addCategory,
  updateCategory,
  deleteCategory,
} from "../../services/api";
import "./CategoryForm.css";

export default function CategoryForm() {
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({ category_name: "" });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    async function fetchData() {
      const res = await getCategories();
      setCategories(res.data);
    }
    fetchData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      await updateCategory(editingId, form);
    } else {
      await addCategory(form);
    }
    setForm({ category_name: "" });
    setEditingId(null);
    const res = await getCategories();
    setCategories(res.data);
  };

  const handleEdit = (cat) => {
    setForm({ category_name: cat.category_name });
    setEditingId(cat._id);
  };

  const handleDelete = async (id) => {
    await deleteCategory(id);
    const res = await getCategories();
    setCategories(res.data);
  };

  return (
    <div className="category-form-container">
      <h2>Manage Categories</h2>

      {/* Add / Edit Form */}
      <form onSubmit={handleSubmit} className="category-form">
        <input
          type="text"
          placeholder="Category Name"
          value={form.category_name}
          onChange={(e) => setForm({ category_name: e.target.value })}
        />
        <button type="submit" className="submit-btn">
          {editingId ? "Update Category" : "Add Category"}
        </button>
      </form>

      {/* Table of Categories */}
      <h3>Existing Categories</h3>
      <div className="table-wrapper">
        <table className="category-table">
          <thead>
            <tr>
              <th>Name</th>
              <th className="actions-col">Actions</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((cat) => (
              <tr key={cat._id}>
                <td>{cat.category_name}</td>
                <td>
                  <button className="edit-btn" onClick={() => handleEdit(cat)}>
                    Edit
                  </button>
                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(cat._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
