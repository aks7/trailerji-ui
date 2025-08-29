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
                Trailerji
            </Link>
            <nav>
                {!token ? (
                    <>
                        <Link to="/login">Login</Link>
                        <Link to="/register">Sign Up</Link>
                    </>
                ) : (
                    <>
                        <Link to="/profile">{username || "Profile"}</Link>
                        <button onClick={logout}>Logout</button>
                    </>
                )}
            </nav>
        </header>
    );
};

export default Header;
