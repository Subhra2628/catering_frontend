// import React, { useState } from "react";

// const BASE_URL = "https://catering-backend-production-3584.up.railway.app";

// const Book = () => {
//   const [selectedEvent, setSelectedEvent] = useState("");
//   const [guests, setGuests] = useState(1);
//   const [date, setDate] = useState("");
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [phone, setPhone] = useState("");
//   const [notes, setNotes] = useState("");
//   const [otpSent, setOtpSent] = useState(false);
//   const [emailOtp, setEmailOtp] = useState("");
//   const [success, setSuccess] = useState(false);
//   const [loading, setLoading] = useState(false);

//   const handleSendOtp = async () => {
//     if (!email || !phone) return alert("Enter email & phone first");
//     try {
//       setLoading(true);
//       const res = await fetch(`${BASE_URL}/api/otp`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ email }),
//       });
//       const data = await res.json();
//       if (res.ok) {
//         setOtpSent(true);
//         alert("OTP sent!");
//       } else alert(data.message || "Failed to send OTP");
//     } catch (err) {
//       console.error(err);
//       alert("Server error");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleBooking = async (e) => {
//     e.preventDefault();
//     if (!otpSent) return alert("Send OTP first");
//     if (!emailOtp) return alert("Enter OTP");

//     try {
//       setLoading(true);
//       const res = await fetch(`${BASE_URL}/api/bookings`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           event_id: selectedEvent,
//           customer_name: name,
//           contact: phone,
//           event_date: date,
//           guests,
//           SetNotes: notes,
//           emailOtp,
//           email,
//           phone,
//         }),
//       });
//       const data = await res.json();
//       if (res.ok) {
//         setSuccess(true);
//         alert("Booking confirmed!");
//         setSelectedEvent("");
//         setGuests(1);
//         setDate("");
//         setName("");
//         setEmail("");
//         setPhone("");
//         setNotes("");
//         setOtpSent(false);
//         setEmailOtp("");
//       } else alert(data.message || "Booking failed");
//     } catch (err) {
//       console.error(err);
//       alert("Server error");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="relative min-h-screen flex items-center justify-center px-3">
//       {/* Dark Overlay + Background */}
//       <div
//         className="absolute inset-0 bg-black/50 bg-cover bg-center"
//         style={{ backgroundImage: "url('Bookk.jpg')" }}
//       ></div>

//       {/* Form */}
//       <form
//         onSubmit={handleBooking}
//         className="relative w-full max-w-lg p-8 bg-white/20 backdrop-blur-lg rounded-3xl shadow-2xl space-y-5 border border-white/20 z-10"
//       >
//         <h2 className="text-3xl font-extrabold text-center text-yellow-300 drop-shadow">
//           Book Your Event ✨
//         </h2>

//         <div className="grid grid-cols-2 gap-3">
//           <select
//             value={selectedEvent}
//             onChange={(e) => setSelectedEvent(e.target.value)}
//             required
//             className="col-span-2 p-3 rounded-lg border focus:ring-2 focus:ring-yellow-400"
//           >
//             <option value="">Select Event</option>
//             <option value="1">Wedding</option>
//             <option value="2">Birthday</option>
//             <option value="3">Anniversary</option>
//             <option value="4">Others</option>
//           </select>

//           <input
//             type="number"
//             placeholder="Guests"
//             value={guests}
//             onChange={(e) => setGuests(Number(e.target.value))}
//             min={1}
//             className="p-3 rounded-lg border focus:ring-2 focus:ring-yellow-400"
//             required
//           />

//           <input
//             type="date"
//             value={date}
//             onChange={(e) => setDate(e.target.value)}
//             className="p-3 rounded-lg border focus:ring-2 focus:ring-red-400"
//             required
//           />
//         </div>

//         <input
//           type="text"
//           placeholder="Your Name"
//           value={name}
//           onChange={(e) => setName(e.target.value)}
//           className="w-full p-3 rounded-lg border focus:ring-2 focus:ring-yellow-400"
//           required
//         />

//         <div className="grid grid-cols-2 gap-3">
//           <input
//             type="email"
//             placeholder="Email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             className="p-3 rounded-lg border focus:ring-2 focus:ring-yellow-400"
//             required
//           />

//           <input
//             type="tel"
//             placeholder="Phone"
//             value={phone}
//             onChange={(e) => setPhone(e.target.value)}
//             className="p-3 rounded-lg border focus:ring-2 focus:ring-yellow-400"
//             required
//           />
//         </div>

//         <textarea
//           placeholder="Additional Notes"
//           value={notes}
//           onChange={(e) => setNotes(e.target.value)}
//           className="w-full p-3 rounded-lg border focus:ring-2 focus:ring-yellow-400 resize-none"
//         />

//         {!otpSent ? (
//           <button
//             type="button"
//             onClick={handleSendOtp}
//             disabled={loading}
//             className="w-full py-3 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-bold hover:scale-105 transition"
//           >
//             {loading ? "Sending OTP..." : "Send OTP"}
//           </button>
//         ) : (
//           <>
//             <input
//               type="text"
//               placeholder="Enter OTP"
//               value={emailOtp}
//               onChange={(e) => setEmailOtp(e.target.value)}
//               className="w-full p-3 rounded-lg border focus:ring-2 focus:ring-yellow-400"
//               required
//             />

//             <button
//               type="submit"
//               disabled={loading}
//               className="w-full py-3 rounded-full bg-gradient-to-r from-green-400 to-emerald-600 text-white font-bold hover:scale-105 transition"
//             >
//               {loading ? "Processing..." : "Confirm Booking"}
//             </button>
//           </>
//         )}

//         {success && (
//           <p className="text-green-400 text-center font-semibold animate-pulse">
//             🎉 Booking Successful!
//           </p>
//         )}
//       </form>
//     </div>
//   );
// };

// export default Book;
import React, { useState } from "react";

const BASE_URL = "https://catering-backend-production-3584.up.railway.app";

const Book = () => {
  const [selectedEvent, setSelectedEvent] = useState("");
  const [guests, setGuests] = useState(1);
  const [date, setDate] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleBooking = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      const res = await fetch(`${BASE_URL}/api/bookings`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          event_id: selectedEvent,
          customer_name: name,
          contact: phone,        // matches backend
          event_date: date,
          guests: Number(guests),
          SetNotes: notes,       // matches DB column
          user_email: email,     // matches backend
        }),
      });

      const data = await res.json();

      if (res.ok) {
        setSuccess(true);
        alert("Booking confirmed!");
        // Reset form
        setSelectedEvent("");
        setGuests(1);
        setDate("");
        setName("");
        setEmail("");
        setPhone("");
        setNotes("");
      } else {
        alert(data.message || "Booking failed");
      }
    } catch (err) {
      console.error(err);
      alert("Server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center px-3">
      <div
        className="absolute inset-0 bg-black/50 bg-cover bg-center"
        style={{ backgroundImage: "url('Bookk.jpg')" }}
      ></div>

      <form
        onSubmit={handleBooking}
        className="relative w-full max-w-lg p-8 bg-white/20 backdrop-blur-lg rounded-3xl shadow-2xl space-y-5 border border-white/20 z-10"
      >
        <h2 className="text-3xl font-extrabold text-center text-yellow-300 drop-shadow">
          Book Your Event ✨
        </h2>

        <div className="grid grid-cols-2 gap-3">
          <select
            value={selectedEvent}
            onChange={(e) => setSelectedEvent(e.target.value)}
            required
            className="col-span-2 p-3 rounded-lg border focus:ring-2 focus:ring-yellow-400"
          >
            <option value="">Select Event</option>
            <option value="1">Wedding</option>
            <option value="2">Birthday</option>
            <option value="3">Anniversary</option>
            <option value="4">Others</option>
          </select>

          <input
            type="number"
            placeholder="Guests"
            value={guests}
            onChange={(e) => setGuests(Number(e.target.value))}
            min={1}
            className="p-3 rounded-lg border focus:ring-2 focus:ring-yellow-400"
            required
          />

          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="p-3 rounded-lg border focus:ring-2 focus:ring-red-400"
            required
          />
        </div>

        <input
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-3 rounded-lg border focus:ring-2 focus:ring-yellow-400"
          required
        />

        <div className="grid grid-cols-2 gap-3">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="p-3 rounded-lg border focus:ring-2 focus:ring-yellow-400"
            required
          />

          <input
            type="tel"
            placeholder="Phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="p-3 rounded-lg border focus:ring-2 focus:ring-yellow-400"
            required
          />
        </div>

        <textarea
          placeholder="Additional Notes"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className="w-full p-3 rounded-lg border focus:ring-2 focus:ring-yellow-400 resize-none"
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 rounded-full bg-gradient-to-r from-green-400 to-emerald-600 text-white font-bold hover:scale-105 transition"
        >
          {loading ? "Processing..." : "Submit"}
        </button>

        {success && (
          <p className="text-green-400 text-center font-semibold animate-pulse">
            🎉 Booking Successful!
          </p>
        )}
      </form>
    </div>
  );
};

export default Book;