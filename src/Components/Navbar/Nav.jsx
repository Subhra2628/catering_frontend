// import React, { useState } from "react";
// import { NavLink, Link } from "react-router-dom";

// const Navbar = () => {
//   const [isOpen, setIsOpen] = useState(false);

//   return (
//     <nav className="sticky top-0 bg-gray-900 text-white px-6 py-4 flex justify-between items-center shadow-md z-50">
      
//       {/* Logo */}
//       <div className="flex items-center space-x-2">
//         <img
//           src="Logo.jpg"
//           alt="Catering Service Logo"
//           className="h-8 w-8 object-contain rounded-full"
//         />
//         <h1 className="text-xl font-bold">
//           <NavLink to="/">Catering Service</NavLink>
//         </h1>
//       </div>

//       {/* Desktop Menu */}
//       <ul className="hidden md:flex space-x-6 text-sm font-medium">
//         {["/", "/book", "/members", "/about"].map((path, index) => {
//           const label = ["Home", "Book", "Members", "About"][index];
//           return (
//             <li key={path}>
//               <NavLink
//                 to={path}
//                 end={path === "/"}
//                 className={({ isActive }) =>
//                   isActive
//                     ? "text-yellow-400 font-bold transition-colors"
//                     : "hover:text-yellow-400 transition-colors"
//                 }
//               >
//                 {label}
//               </NavLink>
//             </li>
//           );
//         })}
//          <li>
//     <Link
//       to="/admin-dashboard"
//       className="px-3 py-1 bg-red-400 text-white rounded hover:bg-red-600"
//     >
//       Admin Dashboard
//     </Link>
//   </li>
//      </ul>
//       {/* Mobile Hamburger */}
//       <div className="md:hidden flex items-center">
//         <button
//           onClick={() => setIsOpen(!isOpen)}
//           className="focus:outline-none"
//         >
//           <svg
//             className="w-6 h-6"
//             fill="none"
//             stroke="currentColor"
//             viewBox="0 0 24 24"
//           >
//             {isOpen ? (
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth={2}
//                 d="M6 18L18 6M6 6l12 12"
//               />
//             ) : (
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth={2}
//                 d="M4 6h16M4 12h16M4 18h16"
//               />
//             )}
//           </svg>
//         </button>
//       </div>

//       {/* Mobile Menu */}
//       {isOpen && (
//         <ul className="absolute top-full left-0 w-full bg-gray-900 text-white flex flex-col items-center space-y-4 py-4 md:hidden shadow-lg">
//           {["/", "/book", "/members", "/about", ].map((path, index) => {
//             const label = ["Home", "Book", "Members", "About",][index];
//             return (
//               <li key={path}>
//                 <NavLink
//                   to={path}
//                   end={path === "/"}
//                   onClick={() => setIsOpen(false)}
//                   className={({ isActive }) =>
//                     isActive
//                       ? "text-yellow-400 font-bold transition-colors"
//                       : "hover:text-yellow-400 transition-colors"
//                   }
//                 >
//                   {label}
//                 </NavLink>
//               </li>
//             );
//           })}
//          <Link
//       to="/admin-dashboard"
  
//   className="px-2 py-2 text-sm bg-red-400 text-white rounded hover:bg-red-600"
// >
//   Admin Dashboard
// </Link>
//         </ul>
//       )}
//     </nav>
//   );
// };

// export default Navbar;

import React, { useState } from "react";
import { NavLink, Link } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { path: "/", label: "Home" },
    { path: "/book", label: "Book" },
    { path: "/members", label: "Members" },
    { path: "/about", label: "About" },
  ];

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-white/70 shadow-md px-6 py-3 flex justify-between items-center">

      {/* Logo */}
      <div className="flex items-center gap-3">
        <img
          src="Logo.jpg"
          alt="logo"
          className="h-10 w-10 rounded-full border-2 border-yellow-400 shadow"
        />
        <NavLink to="/" className="text-xl font-extrabold text-gray-800">
          Catering Service
        </NavLink>
      </div>

      {/* Desktop Menu */}
      <ul className="hidden md:flex items-center gap-8 font-medium">
        {navItems.map((item) => (
          <li key={item.path}>
            <NavLink
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `relative transition ${
                  isActive
                    ? "text-yellow-500 font-semibold"
                    : "text-gray-700 hover:text-yellow-500"
                }`
              }
            >
              {item.label}
              <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-yellow-400 transition-all duration-300 group-hover:w-full"></span>
            </NavLink>
          </li>
        ))}

        <li>
          <Link
            to="/admin-dashboard"
            className="px-4 py-2 bg-gradient-to-r from-red-500 to-red-700 text-white rounded-full shadow hover:scale-105 transition"
          >
            Admin
          </Link>
        </li>
      </ul>

      {/* Mobile Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden text-gray-800"
      >
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          {isOpen ? (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          )}
        </svg>
      </button>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-white shadow-lg rounded-b-2xl md:hidden">
          <ul className="flex flex-col items-center py-6 gap-5">
            {navItems.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  end={item.path === "/"}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    isActive
                      ? "text-yellow-500 font-semibold"
                      : "text-gray-700 hover:text-yellow-500"
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}

            <Link
              to="/admin-dashboard"
              onClick={() => setIsOpen(false)}
              className="px-5 py-2 bg-gradient-to-r from-red-500 to-red-700 text-white rounded-full shadow"
            >
              Admin Dashboard
            </Link>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;