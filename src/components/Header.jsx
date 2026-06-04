import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Header = () => {
  const token = localStorage.getItem("token");
  const username = localStorage.getItem("username");
  const navigate = useNavigate();

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <header className="header">
      <Link className="logo" to="/">
        TrailerJi
      </Link>
      <nav className="header-nav">
        {!token ? (
          <>
            <Link to="/login" className="header-btn">Login</Link>
            <Link to="/register" className="header-btn header-btn-primary">Sign Up</Link>
          </>
        ) : (
          <>
            <Link to="/profile" className="header-btn">{username || "Profile"}</Link>
            <button onClick={logout} className="header-btn">Logout</button>
          </>
        )}
      </nav>
    </header>
  );
};

export default Header;
