// src/components/Navbar.jsx
import React from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  const activeClassName = "text-pink-600 font-bold";

  return (
    <nav className="bg-yellow-100 shadow-md py-4 px-6 flex justify-between items-center">
      <h1 className="text-2xl font-bold text-pink-600">Cake n Bake</h1>
      <ul className="flex space-x-6">
        <li>
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? activeClassName : "hover:text-pink-500"
            }
          >
            Home
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/menu"
            className={({ isActive }) =>
              isActive ? activeClassName : "hover:text-pink-500"
            }
          >
            Menu
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              isActive ? activeClassName : "hover:text-pink-500"
            }
          >
            About
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/contact"
            className={({ isActive }) =>
              isActive ? activeClassName : "hover:text-pink-500"
            }
          >
            Contact
          </NavLink>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
