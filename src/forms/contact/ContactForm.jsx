import { useState, useEffect } from "react";
import axios from "axios";
import "./ContactForm.css";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [contacts, setContacts] = useState([]);
  const [editId, setEditId] = useState(null);

  // Fetch contacts from backend
  useEffect(() => {
    axios.get("http://localhost:5000/api/contact")
      .then(res => setContacts(res.data))
      .catch(err => console.error(err));
  }, []);

  // Handle form submit (add or update)
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        const updatedContact = { name, email, message };
        const res = await axios.put(`http://localhost:5000/api/contact/${editId}`, updatedContact);
        setContacts(contacts.map(c => c._id === editId ? res.data : c));
        setEditId(null);
      } else {
        const newContact = { name, email, message };
        const res = await axios.post("http://localhost:5000/api/contact", newContact);
        setContacts([...contacts, res.data]);
      }
      setName("");
      setEmail("");
      setMessage("");
    } catch (err) {
      console.error(err);
    }
  };

  // Handle delete
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/contact/${id}`);
      setContacts(contacts.filter(c => c._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  // Handle edit
  const handleEdit = (contact) => {
    setName(contact.name);
    setEmail(contact.email);
    setMessage(contact.message);
    setEditId(contact._id);
  };

  return (
    <div className="contact-form-container">
      <h2>{editId ? "Edit Contact" : "Add Contact"}</h2>
      <form className="contact-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <textarea
          placeholder="Message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <button type="submit" className="submit-btn">
          {editId ? "Update Contact" : "Add Contact"}
        </button>
      </form>

      <div className="table-wrapper">
        <table className="contact-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Message</th>
              <th>Submitted At</th>
              <th className="actions-col">Actions</th>
            </tr>
          </thead>
          <tbody>
            {contacts.map((contact) => (
              <tr key={contact._id}>
                <td>{contact.name}</td>
                <td>{contact.email}</td>
                <td>{contact.message}</td>
                <td>{new Date(contact.submitted_at).toLocaleString()}</td>
                <td>
                  <button className="edit-btn" onClick={() => handleEdit(contact)}>Edit</button>
                  <button className="delete-btn" onClick={() => handleDelete(contact._id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
