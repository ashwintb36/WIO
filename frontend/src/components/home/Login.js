import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import "./Login.css";

const Login = () => {
    const [formData, setFormData] = useState({
        username: "",
        password: "",
    });
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        try {
            const apiUrl = `${process.env.REACT_APP_API_URL}/users/login`;
            const response = await axios.post(apiUrl, formData);

            const { usertype, userId, username } = response.data;

            localStorage.setItem("userEmail", username);
            localStorage.setItem("userId", userId); 

            if (usertype === "admin") {
                navigate("/admin");
            } else if (usertype === 'user') {
                navigate("/user");
            }

        } catch (err) {
            setError(err.response?.data?.message || "Login failed. Please check your credentials.");
            console.error("Login failed:", err);
        }
    };

    return (
        <div className="login-page">
            <div className="login-card">
                {/* --- START: ADDED HOME ICON --- */}
                <Link to="/" className="home-icon" title="Back to Homepage">
                    <i className="fa fa-home"></i>
                </Link>
                {/* --- END: ADDED HOME ICON --- */}

                <h3 className="login-title">Welcome Back!</h3>
                <h6 className="login-subtitle">Sign in to continue</h6>
                
                {error && <p className="text-danger text-center small mt-3">{error}</p>}

                <form onSubmit={handleSubmit} className="mt-4">
                    <div className="mb-3">
                        <input
                            type="text"
                            name="username"
                            placeholder="Username"
                            className="form-control login-input"
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="mb-3">
                        <input
                            type="password"
                            name="password"
                            placeholder="Password"
                            className="form-control login-input"
                            onChange={handleChange}
                            required
                        />
                    </div>
                    
                    <div className="d-grid mt-4">
                        <button type="submit" className="btn btn-danger login-btn">Login</button>
                    </div>

                    <div className="text-center mt-4">
                        <small className="text-muted">
                            Don't have an account?{" "}
                            <Link to="/register" className="text-danger fw-semibold text-decoration-none">Sign Up</Link>
                        </small>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Login;

