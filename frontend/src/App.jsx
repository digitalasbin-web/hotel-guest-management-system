
import { useState, useEffect } from "react";

import "./App.css";

function App() {
  const [guests, setGuests] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    roomType: "Standard",
    checkInDate: "",
  });

  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);

  // Reset form
  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
      roomType: "Standard",
      checkInDate: "",
    });

    setEditingId(null);
  };

  // Handle form input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  // Create or update a guest
  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      // CREATE: Save guest in MongoDB
      if (editingId === null) {
        const response = await fetch(
          "https://hotel-guest-management-system.onrender.com/api/guests",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(formData),
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to register guest");
        }

        const savedGuest = {
          ...data.guest,
          id: data.guest._id,
        };

        setGuests((previousGuests) => [
          ...previousGuests,
          savedGuest,
        ]);

        alert("Guest registered successfully!");
      } else {
        // UPDATE: Temporary local update
        setGuests((previousGuests) =>
          previousGuests.map((guest) =>
            guest.id === editingId
              ? { ...formData, id: editingId }
              : guest
          )
        );

        alert("Guest updated locally. Database update is not connected yet.");
      }

      resetForm();
    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  // Edit guest
  const handleEdit = (guest) => {
    setFormData({
      name: guest.name,
      email: guest.email,
      phone: guest.phone,
      roomType: guest.roomType,
      checkInDate: guest.checkInDate
        ? guest.checkInDate.substring(0, 10)
        : "",
    });

    setEditingId(guest.id);
  };

  // Delete guest
  const handleDelete = (id) => {
    setGuests((previousGuests) =>
      previousGuests.filter((guest) => guest.id !== id)
    );
  };

  // Cancel editing
  const handleCancel = () => {
    resetForm();
  };

  return (
    <div className="container">
      <h1>Hotel Guest Management System</h1>
      <p>Register and manage your hotel guests.</p>

      <h2>
        {editingId !== null ? "Update Guest" : "Register Guest"}
      </h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Guest Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <input
          type="tel"
          name="phone"
          placeholder="Phone Number"
          value={formData.phone}
          onChange={handleChange}
          required
        />

        <select
          name="roomType"
          value={formData.roomType}
          onChange={handleChange}
        >
          <option value="Standard">Standard Room</option>
          <option value="Deluxe">Deluxe Room</option>
          <option value="Suite">Suite Room</option>
        </select>

        <label>Check-in Date</label>

        <input
          type="date"
          name="checkInDate"
          value={formData.checkInDate}
          onChange={handleChange}
          required
        />

        <button type="submit" disabled={loading}>
          {loading
            ? "Please wait..."
            : editingId !== null
              ? "Update Guest"
              : "Add Guest"}
        </button>

        {editingId !== null && (
          <button type="button" onClick={handleCancel}>
            Cancel
          </button>
        )}
      </form>

      <h2>Guest Records ({guests.length})</h2>

      {guests.length === 0 ? (
        <p>No guests registered yet.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Room</th>
              <th>Check-in</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {guests.map((guest) => (
              <tr key={guest.id}>
                <td>{guest.name}</td>
                <td>{guest.email}</td>
                <td>{guest.phone}</td>
                <td>{guest.roomType}</td>
                <td>{guest.checkInDate?.substring(0, 10)}</td>
                <td>
                  <button
                    type="button"
                    onClick={() => handleEdit(guest)}
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDelete(guest.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default App;
