import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar/Nav";
import Home from "./Pages/Home";
import Book from "./Pages/Book";
import About from "./Pages/About";
import Members from "./Pages/Members";
import AdminDashboard from "./Pages/Adminpages";
import ProtectedRoute from "./Protectedroute/protectroute";
import AdminLogin from "./AdminLogin/adminlogin";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/book" element={<Book />} />
        <Route path="/members" element={<Members />} />
        <Route path="/about" element={<About />} />

        {/* Login */}
        <Route path="/admin-login" element={<AdminLogin />} />

        {/* Protected Dashboard */}
        <Route
          path="/admin-dashboard"
          element={
            <ProtectedRoute>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;