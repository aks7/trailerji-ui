import React from "react";
import { NavLink } from "react-router-dom";

const navItems = [
  { to: "/", label: "Latest Trailers" },
  { to: "/category/hollywood", label: "Hollywood Trailers" },
  { to: "/category/bollywood", label: "Bollywood Trailers" },
  { to: "/favorites", label: "My Favorites" },
  { to: "/watch-later", label: "Watch Later" },
];

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === "/"}
            className={({ isActive }) =>
              `sidebar-link${isActive ? " active" : ""}`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
