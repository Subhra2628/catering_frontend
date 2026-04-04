// import React, { useEffect, useState } from "react";
// import safeFetch from "../Utils/safeFetch";

// const AdminDashboard = () => {
//   const [bookings, setBookings] = useState([]);
//   const [ratings, setRatings] = useState([]);
//   const [events, setEvents] = useState([]);
//   const [loading, setLoading] = useState(true);

//   const [editId, setEditId] = useState(null);
//   const [showModal, setShowModal] = useState(false);

//   const [formData, setFormData] = useState({
//     name: "",
//     price_per_head: "",
//     description: "",
//   });

//   const API_BASE = "https://catering-backend-production-3584.up.railway.app";

//   useEffect(() => {
//     const token = localStorage.getItem("token");

//     if (!token) {
//       alert("No admin token found. Please log in.");
//       window.location.href = "/admin-login";
//     } else {
//       fetchData();
//     }
//   }, []);

//   const fetchData = async () => {
//     setLoading(true);
//     try {
//       const bookingsData = await safeFetch(`${API_BASE}/api/admin/bookings`);
//       const ratingsData = await safeFetch(`${API_BASE}/api/admin/ratings`);
//       const eventsData = await safeFetch(`${API_BASE}/api/events`);

//       setBookings(bookingsData);
//       setRatings(ratingsData);
//       setEvents(eventsData);

//     } catch (error) {
//       console.error(error);
//       alert(error.message || "Failed to fetch data");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // ===== EDIT =====
//   const handleEdit = (event) => {
//     setFormData(event);
//     setEditId(event.id);
//     setShowModal(true);
//   };

//   const closeModal = () => {
//     setShowModal(false);
//     setEditId(null);
//   };

//   // ===== DELETE =====
//   const handleDelete = async (type, id) => {
//     if (!window.confirm("Are you sure?")) return;

//     try {
//       const url =
//         type === "events"
//           ? `${API_BASE}/api/admin/events/${id}`
//           : `${API_BASE}/api/admin/${type}/${id}`;

//       await safeFetch(url, { method: "DELETE" });

//       if (type === "events") {
//         setEvents(prev => prev.filter(e => e.id !== id));
//       }
//       if (type === "bookings") {
//         setBookings(prev => prev.filter(b => b.id !== id));
//       }
//       if (type === "ratings") {
//         setRatings(prev => prev.filter(r => r.id !== id));
//       }

//     } catch (error) {
//       alert(error.message);
//     }
//   };

//   // ===== FORM =====
//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       await safeFetch(`${API_BASE}/api/admin/events/${editId}`, {
//         method: "PUT",
//         body: JSON.stringify({
//           name: formData.name,
//           price_per_head: Number(formData.price_per_head),
//           description: formData.description,
//         }),
//       });

//       closeModal();
//       fetchData();

//     } catch (err) {
//       alert(err.message);
//     }
//   };

//   const handleLogout = () => {
//     localStorage.removeItem("token");
//     window.location.href = "/admin-login";
//   };

//   if (loading) {
//     return (
//       <div className="flex justify-center items-center h-screen text-xl">
//         Loading Dashboard...
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-100 p-4 md:p-6">

//       {/* HEADER */}
//       <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-3">
//         <h1 className="text-3xl font-bold text-gray-800">Admin Dashboard</h1>

//         <button
//           onClick={handleLogout}
//           className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg shadow"
//         >
//           Logout
//         </button>
//       </div>

//       {/* STATS */}
//       <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
//         <div className="bg-white p-4 rounded-xl shadow text-center">
//           <p className="text-gray-500">Events</p>
//           <h2 className="text-2xl font-bold">{events.length}</h2>
//         </div>

//         <div className="bg-white p-4 rounded-xl shadow text-center">
//           <p className="text-gray-500">Bookings</p>
//           <h2 className="text-2xl font-bold">{bookings.length}</h2>
//         </div>

//         <div className="bg-white p-4 rounded-xl shadow text-center">
//           <p className="text-gray-500">Ratings</p>
//           <h2 className="text-2xl font-bold">{ratings.length}</h2>
//         </div>
//       </div>

//       {/* EVENTS */}
//       <Section title="Events">
//         <Table
//           headers={["Name", "Price", "Action"]}
//           data={events}
//           renderRow={(e) => (
//             <>
//               <td className="p-3">{e.name}</td>
//               <td className="p-3">₹{e.price_per_head}</td>
//               <td className="p-3 space-x-2">
//                 <button
//                   onClick={() => handleEdit(e)}
//                   className="btn-yellow"
//                 >
//                   Edit
//                 </button>
//                 <button
//                   onClick={() => handleDelete("events", e.id)}
//                   className="btn-red"
//                 >
//                   Delete
//                 </button>
//               </td>
//             </>
//           )}
//         />
//       </Section>

//       {/* BOOKINGS */}
//       <Section title="Bookings">
//         <Table
//           headers={["ID", "Name", "Email", "Guests", "Action"]}
//           data={bookings}
//           renderRow={(b) => (
//             <>
//               <td className="p-3">{b.id}</td>
//               <td className="p-3">{b.customer_name}</td>
//               <td className="p-3">{b.user_email}</td>
//               <td className="p-3">{b.guests}</td>
//               <td className="p-3">
//                 <button
//                   onClick={() => handleDelete("bookings", b.id)}
//                   className="btn-red"
//                 >
//                   Delete
//                 </button>
//               </td>
//             </>
//           )}
//         />
//       </Section>

//       {/* RATINGS */}
//       <Section title="Ratings">
//         <Table
//           headers={["ID", "Rating", "Comment", "Action"]}
//           data={ratings}
//           renderRow={(r) => (
//             <>
//               <td className="p-3">{r.id}</td>
//               <td className="p-3 text-blue-600 font-bold">{r.rating}/10</td>
//               <td className="p-3">{r.comments}</td>
//               <td className="p-3">
//                 <button
//                   onClick={() => handleDelete("ratings", r.id)}
//                   className="btn-red"
//                 >
//                   Delete
//                 </button>
//               </td>
//             </>
//           )}
//         />
//       </Section>

//       {/* MODAL */}
//       {showModal && (
//         <div className="fixed inset-0 bg-black/40 flex justify-center items-center px-4 z-50">
//           <div className="bg-white w-full max-w-md rounded-xl p-6 shadow-lg">

//             <h2 className="text-xl font-semibold mb-4 text-center">
//               Edit Event
//             </h2>

//             <form onSubmit={handleSubmit} className="space-y-3">
//               <input
//                 name="name"
//                 value={formData.name}
//                 onChange={handleChange}
//                 className="input"
//                 placeholder="Name"
//               />
//               <input
//                 name="price_per_head"
//                 value={formData.price_per_head}
//                 onChange={handleChange}
//                 className="input"
//                 type="number"
//               />
//               <textarea
//                 name="description"
//                 value={formData.description}
//                 onChange={handleChange}
//                 className="input"
//               />

//               <div className="flex gap-2">
//                 <button className="btn-blue w-full">Update</button>
//                 <button
//                   type="button"
//                   onClick={closeModal}
//                   className="btn-gray w-full"
//                 >
//                   Cancel
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// // ===== REUSABLE COMPONENTS =====

// const Section = ({ title, children }) => (
//   <div className="bg-white p-4 md:p-6 rounded-xl shadow mb-6">
//     <h2 className="text-xl font-semibold mb-4">{title}</h2>
//     <div className="overflow-x-auto">{children}</div>
//   </div>
// );

// const Table = ({ headers, data, renderRow }) => (
//   <table className="w-full text-sm min-w-[600px]">
//     <thead>
//       <tr className="bg-gray-200">
//         {headers.map((h, i) => (
//           <th key={i} className="p-3 text-left">{h}</th>
//         ))}
//       </tr>
//     </thead>
//     <tbody>
//       {data.map((item) => (
//         <tr key={item.id} className="border-b hover:bg-gray-50">
//           {renderRow(item)}
//         </tr>
//       ))}
//     </tbody>
//   </table>
// );

// // ===== BUTTON + INPUT STYLES =====
// const styles = `
// .btn-red { @apply bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded; }
// .btn-yellow { @apply bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded; }
// .btn-blue { @apply bg-blue-600 hover:bg-blue-700 text-white py-2 rounded; }
// .btn-gray { @apply bg-gray-400 hover:bg-gray-500 text-white py-2 rounded; }
// .input { @apply w-full border p-2 rounded; }
// `;

// export default AdminDashboard;

import React, { useEffect, useState } from "react";
import safeFetch from "../Utils/safeFetch";

const AdminDashboard = () => {
  const [bookings, setBookings] = useState([]);
  const [ratings, setRatings] = useState([]);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  const [editId, setEditId] = useState(null);
  const [showModal, setShowModal] = useState(false);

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
      const ratingsData = await safeFetch(`${API_BASE}/api/admin/ratings`);
      const eventsData = await safeFetch(`${API_BASE}/api/events`);

      setBookings(bookingsData);
      setRatings(ratingsData);
      setEvents(eventsData);

    } catch (error) {
      alert(error.message || "Fetch failed");
    } finally {
      setLoading(false);
    }
  };

  // ===== EDIT =====
  const handleEdit = (event) => {
    setFormData(event);
    setEditId(event.id);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditId(null);
  };

  // ===== DELETE =====
  const handleDelete = async (type, id) => {
    if (!window.confirm("Are you sure?")) return;

    try {
      const url =
        type === "events"
          ? `${API_BASE}/api/admin/events/${id}`
          : `${API_BASE}/api/admin/${type}/${id}`;

      await safeFetch(url, { method: "DELETE" });

      if (type === "events") {
        setEvents(prev => prev.filter(e => e.id !== id));
      }
      if (type === "bookings") {
        setBookings(prev => prev.filter(b => b.id !== id));
      }
      if (type === "ratings") {
        setRatings(prev => prev.filter(r => r.id !== id));
      }

    } catch (error) {
      alert(error.message);
    }
  };

  // ===== FORM =====
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await safeFetch(`${API_BASE}/api/admin/events/${editId}`, {
        method: "PUT",
        body: JSON.stringify({
          name: formData.name,
          price_per_head: Number(formData.price_per_head),
          description: formData.description,
        }),
      });

      closeModal();
      fetchData();

    } catch (err) {
      alert(err.message);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/admin-login";
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen text-xl">
        Loading Dashboard...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-6">

      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-3">
        <h1 className="text-3xl font-bold text-gray-800">Admin Dashboard</h1>

        <button
          onClick={handleLogout}
          className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-full shadow hover:scale-105 transition"
        >
          Logout
        </button>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="bg-white p-4 rounded-xl shadow text-center">
          <p className="text-gray-500">Events</p>
          <h2 className="text-2xl font-bold">{events.length}</h2>
        </div>

        <div className="bg-white p-4 rounded-xl shadow text-center">
          <p className="text-gray-500">Bookings</p>
          <h2 className="text-2xl font-bold">{bookings.length}</h2>
        </div>

        <div className="bg-white p-4 rounded-xl shadow text-center">
          <p className="text-gray-500">Ratings</p>
          <h2 className="text-2xl font-bold">{ratings.length}</h2>
        </div>
      </div>

      {/* EVENTS */}
      <Section title="Events">
        <Table
          headers={["Name", "Price", "Action"]}
          data={events}
          renderRow={(e) => (
            <>
              <td className="p-3">{e.name}</td>
              <td className="p-3">₹{e.price_per_head}</td>
              <td className="p-3 flex gap-2 flex-wrap">
                <button
                  onClick={() => handleEdit(e)}
                  className="bg-amber-400 hover:bg-amber-500 text-white px-4 py-1 rounded-full shadow hover:scale-105 transition"
                >
                  ✏️ Edit
                </button>

                <button
                  onClick={() => handleDelete("events", e.id)}
                  className="bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded-full shadow hover:scale-105 transition"
                >
                  🗑 Delete
                </button>
              </td>
            </>
          )}
        />
      </Section>

      {/* BOOKINGS */}
      <Section title="Bookings">
        <Table
          headers={["ID", "Name", "Email", "Guests", "Action"]}
          data={bookings}
          renderRow={(b) => (
            <>
              <td className="p-3">{b.id}</td>
              <td className="p-3">{b.customer_name}</td>
              <td className="p-3">{b.user_email}</td>
              <td className="p-3">{b.guests}</td>
              <td className="p-3">
                <button
                  onClick={() => handleDelete("bookings", b.id)}
                  className="bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded-full shadow hover:scale-105 transition"
                >
                  🗑 Delete
                </button>
              </td>
            </>
          )}
        />
      </Section>

      {/* RATINGS */}
      <Section title="Ratings">
        <Table
          headers={["ID", "Rating", "Comment", "Action"]}
          data={ratings}
          renderRow={(r) => (
            <>
              <td className="p-3">{r.id}</td>
              <td className="p-3 text-blue-600 font-bold">{r.rating}/10</td>
              <td className="p-3">{r.comments}</td>
              <td className="p-3">
                <button
                  onClick={() => handleDelete("ratings", r.id)}
                  className="bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded-full shadow hover:scale-105 transition"
                >
                  🗑 Delete
                </button>
              </td>
            </>
          )}
        />
      </Section>

      {/* MODAL */}
      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center px-4 z-50">
          <div className="bg-white w-full max-w-md rounded-xl p-6 shadow-lg">

            <h2 className="text-xl font-semibold mb-4 text-center">
              Edit Event
            </h2>

            <form onSubmit={handleSubmit} className="space-y-3">

              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full border p-2 rounded"
                placeholder="Name"
              />

              <input
                name="price_per_head"
                value={formData.price_per_head}
                onChange={handleChange}
                type="number"
                className="w-full border p-2 rounded"
              />

              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                className="w-full border p-2 rounded"
              />

              <div className="flex gap-3 mt-2">
                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-full shadow">
                  🚀 Update
                </button>

                <button
                  type="button"
                  onClick={closeModal}
                  className="w-full bg-gray-400 hover:bg-gray-500 text-white py-2 rounded-full shadow"
                >
                  Cancel
                </button>
              </div>

            </form>
          </div>
        </div>
      )}
    </div>
  );
};

// ===== COMPONENTS =====

const Section = ({ title, children }) => (
  <div className="bg-white p-4 md:p-6 rounded-xl shadow mb-6">
    <h2 className="text-xl font-semibold mb-4">{title}</h2>
    <div className="overflow-x-auto">{children}</div>
  </div>
);

const Table = ({ headers, data, renderRow }) => (
  <table className="w-full text-sm min-w-[600px]">
    <thead>
      <tr className="bg-gray-200">
        {headers.map((h, i) => (
          <th key={i} className="p-3 text-left">{h}</th>
        ))}
      </tr>
    </thead>
    <tbody>
      {data.map((item) => (
        <tr key={item.id} className="border-b hover:bg-gray-50">
          {renderRow(item)}
        </tr>
      ))}
    </tbody>
  </table>
);

export default AdminDashboard;