import { useState, useEffect } from "react";
import "./CounterForm.css";
import { BASE_URL } from "../../services/api";

export default function CounterForm() {
  const [counters, setCounters] = useState([]);

  useEffect(() => {
    // Fetch existing counters from backend
    fetch(`${BASE_URL}/counters`)
      .then((res) => res.json())
      .then((data) => setCounters(data))
      .catch((err) => console.error("Error fetching counters:", err));
  }, []);

  const handleChange = (index, field, value) => {
    const updated = [...counters];
    updated[index][field] = value;
    setCounters(updated);
  };

  const handleSave = async (index) => {
    const counter = counters[index];
    if (!counter.name || !counter.value) return;

    try {
      await fetch(`${BASE_URL}/counters/${counter.name}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ value: counter.value }),
      });
      const updated = [...counters];
      updated[index].readOnly = true; // lock after saving
      setCounters(updated);
      alert(`${counter.name} saved successfully!`);
    } catch (err) {
      console.error("Error saving counter:", err);
      alert("Failed to save counter");
    }
  };

  const handleUpdate = (index) => {
    const updated = [...counters];
    updated[index].readOnly = false; // unlock for editing
    setCounters(updated);
  };

  const handleDelete = async (index) => {
    const counter = counters[index];
    try {
      await fetch(`${BASE_URL}/counters/${counter.name}`, {
        method: "DELETE",
      });
      const updated = counters.filter((_, i) => i !== index);
      setCounters(updated);
      alert(`${counter.name} deleted successfully!`);
    } catch (err) {
      console.error("Error deleting counter:", err);
      alert("Failed to delete counter");
    }
  };

  const addCounter = () => {
    if (counters.length >= 3) {
      alert("You can only have a maximum of 3 counters.");
      return;
    }
    setCounters([...counters, { name: "", value: "", readOnly: false }]);
  };

  return (
    <div className="counter-form">
      <h2 className="form-title">Manage Counters</h2>
      {counters.map((counter, index) => (
        <div key={index} className="form-group">
          <input
            type="text"
            placeholder="Counter Name (e.g. carsSold)"
            value={counter.name}
            onChange={(e) => handleChange(index, "name", e.target.value)}
            readOnly={counter.readOnly}
          />
          <input
            type="number"
            placeholder="Counter Value"
            value={counter.value}
            onChange={(e) => handleChange(index, "value", e.target.value)}
            readOnly={counter.readOnly}
          />
          {!counter.readOnly ? (
            <button className="action-btn save" onClick={() => handleSave(index)}>
              Save
            </button>
          ) : (
            <button className="action-btn update" onClick={() => handleUpdate(index)}>
              Update
            </button>
          )}
          <button className="action-btn delete" onClick={() => handleDelete(index)}>
            Delete
          </button>
        </div>
      ))}
      <button className="add-btn" onClick={addCounter}>+ Add Counter</button>
    </div>
  );
}
