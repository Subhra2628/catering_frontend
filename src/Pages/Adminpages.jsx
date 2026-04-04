import React, { useEffect, useState } from "react";
 import safeFetch from "../Utils/safeFetch";

const AdminDashboard = () => {
  const [bookings, setBookings] = useState([]);
  const [ratings, setRatings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [events, setEvents] = useState([]);
  const [editId, setEditId] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    price_per_head: "",
    description: "",
  });

  const API_BASE = "https://catering-backend-production-3584.up.railway.app";


  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("No admin token found. Please log in.");
      window.location.href = "/admin-login";
    } else {
      fetchData();
    }
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const bookingsData = await safeFetch(`${API_BASE}/api/admin/bookings`);
      setBookings(bookingsData);

      const ratingsData = await safeFetch(`${API_BASE}/api/admin/ratings`);
      setRatings(ratingsData);

      const eventsData = await safeFetch(`${API_BASE}/api/events`);
      setEvents(eventsData);

    } catch (error) {
      console.error("Fetch error:", error);
      alert(error.message || "Failed to fetch admin data");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (event) => {
    setFormData({
      name: event.name || "",
      price_per_head: event.price_per_head || "",
      description: event.description || "",
    });
    setEditId(event.id);
  };

  const handleDelete = async (type, id) => {
    if (!window.confirm("Are you sure?")) return;

    try {
      let url = "";

      if (type === "events") {
        url = `${API_BASE}/api/admin/events/${id}`;
      } else {
        url = `${API_BASE}/api/admin/${type}/${id}`;
      }

      await safeFetch(url, { method: "DELETE" });

      if (type === "bookings") {
        setBookings((prev) => prev.filter((b) => Number(b.id) !== Number(id)));
      }

      if (type === "ratings") {
        setRatings((prev) => prev.filter((r) => Number(r.id) !== Number(id)));
      }

      if (type === "events") {
       setEvents((prev) => prev.filter((e) => e.id != id));
      }

    } catch (error) {
      console.error(error);
      alert(error.message || "Delete failed");
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const url = editId
        ? `${API_BASE}/api/admin/events/${editId}`
        : `${API_BASE}/api/events`;

      const method = editId ? "PUT" : "POST";

      await safeFetch(url, {
        method,
        body: JSON.stringify({
          name: formData.name,
          price_per_head: Number(formData.price_per_head),
          description: formData.description,
        }),
      });

      setFormData({
        name: "",
        price_per_head: "",
        description: "",
      });

      setEditId(null);
      fetchData();

    } catch (err) {
      console.error(err);
      alert(err.message || "Operation failed");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/admin-login";
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-xl animate-pulse">Loading Dashboard...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 p-6">

      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-extrabold text-gray-800">
          Admin Dashboard 🚀
        </h1>

        <button
          onClick={handleLogout}
          className="bg-gradient-to-r from-red-500 to-red-700 text-white px-6 py-2 rounded-full shadow-lg hover:scale-105 transition"
        >
          Logout
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white p-6 rounded-2xl shadow-lg text-center">
          <h2 className="text-lg text-gray-500">Total Bookings</h2>
          <p className="text-3xl font-bold text-blue-600">{bookings.length}</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-lg text-center">
          <h2 className="text-lg text-gray-500">Total Ratings</h2>
          <p className="text-3xl font-bold text-green-600">{ratings.length}</p>
        </div>
      </div>
{/* Events Section */}
<div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
  <h2 className="text-2xl font-semibold mb-4 text-gray-700">
    Manage Events
  </h2>

  {/* Form */}
  <form onSubmit={handleSubmit} className="grid gap-4 mb-6">
    <input
      type="text"
      name="name"
      placeholder="Event Name"
      value={formData.name}
      onChange={handleChange}
      className="p-2 border rounded"
      required
    />

    <input
      type="number"
      name="price_per_head"
      placeholder="Price per head"
      value={formData.price_per_head}
      onChange={handleChange}
      className="p-2 border rounded"
      required
    />

    <textarea
      name="description"
      placeholder="Description"
      value={formData.description}
      onChange={handleChange}
      className="p-2 border rounded"
      required
    />

    <button className="bg-blue-600 text-white py-2 rounded">
      {editId ? "Update Event" : "Add Event"}
    </button>
  </form>

  {/* Events Table */}
  <table className="w-full text-sm">
    <thead className="bg-gray-100">
      <tr>
        <th className="p-3">Name</th>
        <th className="p-3">Price</th>
        <th className="p-3">Actions</th>
      </tr>
    </thead>

    <tbody>
      {events.map((e) => (
        <tr key={e.id} className="border-b">
          <td className="p-3">{e.name}</td>
          <td className="p-3">₹{e.price_per_head}</td>
          <td className="p-3 space-x-2">
            <button
              onClick={() => handleEdit(e)}
              className="bg-yellow-500 text-white px-3 py-1 rounded"
            >
              Edit
            </button>

            <button
              onClick={() => handleDelete("events", e.id)}
              className="bg-red-500 text-white px-3 py-1 rounded"
            >
              Delete
            </button>
          </td>
        </tr>
      ))}
    </tbody>
  </table>
</div>
      {/* Bookings Table */}
      <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
        <h2 className="text-2xl font-semibold mb-4 text-gray-700">
          Bookings
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-3">ID</th>
                <th className="p-3">Name</th>
                <th className="p-3">Email</th>
                <th className="p-3">Contact</th>
                <th className="p-3">Date</th>
                <th className="p-3">Guests</th>
                <th className="p-3 text-center">Action</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b) => (
                <tr key={b.id} className="border-b hover:bg-gray-50">
                  <td className="p-3">{b.id}</td>
                  <td className="p-3">{b.customer_name}</td>
                  <td className="p-3">{b.user_email}</td>
                  <td className="p-3">{b.contact}</td>
                  <td className="p-3">{b.event_date}</td>
                  <td className="p-3">{b.guests}</td>
                  <td className="p-3 text-center">
                    <button
                      onClick={() => handleDelete("bookings", b.id)}
                      className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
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

      {/* Ratings Table */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h2 className="text-2xl font-semibold mb-4 text-gray-700">
          Ratings
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-3">Rating</th>
                <th className="p-3">Comment</th>
                <th className="p-3 text-center">Action</th>
              </tr>
            </thead>
            <tbody>
              {ratings.map((r) => (
                <tr key={r.id} className="border-b hover:bg-gray-50">
                  <td className="p-3 font-bold text-blue-600">
                    {r.rating}/10
                  </td>
                  <td className="p-3">{r.comments}</td>
                  <td className="p-3 text-center">
                    <button
                      onClick={() => handleDelete("ratings", r.id)}
                      className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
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
    </div>
  )
};

export default AdminDashboard;