import { useState, useEffect } from "react";
import "./ReachUsForm.css";
import { BASE_URL } from "../../services/api";

export default function ReachUsForm() {
  const [contact, setContact] = useState({ phone: "", whatsapp: "" });
  const [readOnly, setReadOnly] = useState(true);
  const [errors, setErrors] = useState({ phone: "", whatsapp: "" });

  useEffect(() => {
    fetch(`${BASE_URL}/reachus`)
      .then((res) => res.json())
      .then((data) => setContact(data || { phone: "", whatsapp: "" }))
      .catch((err) => console.error("Error fetching contact info:", err));
  }, []);

  const handleChange = (field, value) => {
    setContact({ ...contact, [field]: value });
    setErrors({ ...errors, [field]: "" }); // clear error when typing
  };

  const validate = () => {
    let valid = true;
    const newErrors = { phone: "", whatsapp: "" };

    // Basic phone validation: must be digits and at least 10 characters
    if (!contact.phone || !/^\+?\d{10,15}$/.test(contact.phone)) {
      newErrors.phone = "Enter a valid phone number (10–15 digits).";
      valid = false;
    }

    // WhatsApp validation: same rule
    if (!contact.whatsapp || !/^\+?\d{10,15}$/.test(contact.whatsapp)) {
      newErrors.whatsapp = "Enter a valid WhatsApp number (10–15 digits).";
      valid = false;
    }

    setErrors(newErrors);
    return valid;
  };

  const handleSave = async () => {
    if (!validate()) return;

    try {
      await fetch(`${BASE_URL}/reachus`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(contact),
      });
      setReadOnly(true);
      alert("Contact info updated!");
    } catch (err) {
      console.error("Error saving contact info:", err);
    }
  };

  return (
    <div className="reachus-form">
      <h2 className="form-title">Update Contact Info</h2>
      <div className="form-group">
        <input
          type="text"
          placeholder="Phone Number"
          value={contact.phone}
          onChange={(e) => handleChange("phone", e.target.value)}
          readOnly={readOnly}
        />
        {errors.phone && <span className="error">{errors.phone}</span>}

        <input
          type="text"
          placeholder="WhatsApp Number"
          value={contact.whatsapp}
          onChange={(e) => handleChange("whatsapp", e.target.value)}
          readOnly={readOnly}
        />
        {errors.whatsapp && <span className="error">{errors.whatsapp}</span>}

        {!readOnly ? (
          <button className="save-btn" onClick={handleSave}>Save</button>
        ) : (
          <button className="update-btn" onClick={() => setReadOnly(false)}>Update</button>
        )}
      </div>
    </div>
  );
}
