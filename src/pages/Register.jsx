import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

const Register = () => {
    const [form, setForm] = useState({ username: "", email: "", password: "" });
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const navigate = useNavigate();

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(""); setSuccess("");
        try {
            await axios.post("/api/auth/register", form);
            setSuccess("Registration successful! Redirecting to login...");
            setTimeout(() => navigate("/login"), 1500);
        } catch (err) {
            if (!err.response) {
                setError("Unable to connect. Please check your internet connection.");
            } else if (err.response.status === 409) {
                setError("Username or email already taken.");
            } else if (err.response.data && err.response.data.message) {
                setError(err.response.data.message);
            } else {
                setError("Registration failed. Please try again later.");
            }
        }
    };

    return (
        <div className="auth-wrapper">
            <form className="auth-form" onSubmit={handleSubmit}>
                <h2>Sign Up</h2>
                {error && <div className="error">{error}</div>}
                {success && <div className="success">{success}</div>}
                <input name="username" value={form.username} onChange={handleChange} placeholder="Username" required minLength={3} />
                <input name="email" value={form.email} onChange={handleChange} placeholder="Email" required type="email" />
                <input name="password" value={form.password} onChange={handleChange} type="password" placeholder="Password" required minLength={6} />
                <button type="submit">Register</button>
                <p>
                    Already have an account? <Link to="/login">Sign In</Link>
                </p>
            </form>
        </div>
    );
};

export default Register;
