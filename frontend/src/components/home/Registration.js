import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import "./Login.css"; // Shared CSS

const Register = () => {
    const [formData, setFormData] = useState({
        name: "",
        phonenumber: "",
        address: "",
        email: "",
        username: "",
        password: "",
        confirmPassword: "",
    });
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(""); 

        if (formData.password !== formData.confirmPassword) {
            setError("Passwords do not match!");
            return;
        }

        try {
            const apiUrl = `${process.env.REACT_APP_API_URL}/users/register`;
            const { confirmPassword, ...postData } = formData;

            await axios.post(apiUrl, postData);
            
            alert("Registration successful! Please log in.");
            navigate("/login");

        } catch (err) {
            setError(err.response?.data?.message || "Registration failed. Please try again.");
            console.error("Registration failed:", err);
        }
    };

    return (
        <div className="login-page">
            <div className="login-card">
                <h3 className="login-title">Create Account</h3>
                {error && <p className="text-danger text-center small mt-3">{error}</p>}

                <form onSubmit={handleSubmit} className="mt-4">
                    <div className="mb-3">
                        <input type="text" name="name" placeholder="Full Name" className="form-control login-input" onChange={handleChange} required />
                    </div>
                    <div className="mb-3">
                        <input type="text" name="phonenumber" placeholder="Phone Number" className="form-control login-input" onChange={handleChange} required />
                    </div>
                    <div className="mb-3">
                        <input type="text" name="address" placeholder="Address" className="form-control login-input" onChange={handleChange} required />
                    </div>
                    <div className="mb-3">
                        <input type="email" name="email" placeholder="Email Address" className="form-control login-input" onChange={handleChange} required />
                    </div>
                    <hr className="my-3" />
                    <div className="mb-3">
                        <input type="text" name="username" placeholder="Username" className="form-control login-input" onChange={handleChange} required />
                    </div>
                    <div className="mb-3">
                        <input type="password" name="password" placeholder="Password" className="form-control login-input" onChange={handleChange} required />
                    </div>
                    <div className="mb-3">
                        <input type="password" name="confirmPassword" placeholder="Confirm Password" className="form-control login-input" onChange={handleChange} required />
                    </div>
                    
                    <div className="d-grid">
                        <button type="submit" className="btn btn-danger login-btn">Sign Up</button>
                    </div>

                    <div className="text-center mt-4">
                        <small className="text-muted">
                            Already have an account?{" "}
                            <Link to="/login" className="text-danger fw-semibold text-decoration-none">Login</Link>
                        </small>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Register;