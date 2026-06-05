import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

const Login = () => {
    const [form, setForm] = useState({ username: "", password: "" });
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        try {
            const { data } = await axios.post("/api/auth/login", form);
            localStorage.setItem("token", data.token);
            localStorage.setItem("username", data.username);
            navigate("/");
        } catch (err) {
            if (!err.response) {
                setError("Unable to connect. Please check your internet connection.");
            } else if (err.response.status === 401 || err.response.status === 403) {
                setError("Invalid username or password.");
            } else {
                setError("Login failed. Please try again later.");
            }
        }
    };

    return (
        <div className="auth-wrapper">
            <form className="auth-form" onSubmit={handleSubmit}>
                <h2>Sign In</h2>
                {error && <div className="error">{error}</div>}
                <input name="username" value={form.username} onChange={handleChange} placeholder="Username" required />
                <input name="password" value={form.password} onChange={handleChange} type="password" placeholder="Password" required />
                <button type="submit">Login</button>
                <p>
                    Don't have an account? <Link to="/register">Sign Up</Link>
                </p>
            </form>
        </div>
    );
};

export default Login;
