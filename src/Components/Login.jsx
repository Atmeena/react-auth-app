import React, { useState } from "react";

/**
 * Login Component
 * Includes email & password validation with clean UI
 */
function Login({ switchToSignup }) {
  // Form state
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  // Error state for validation messages
  const [errors, setErrors] = useState({});

  // Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Email validation function
  const validateEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  // Handle login submit
  const handleSubmit = (e) => {
    e.preventDefault();
    let newErrors = {};

    // Email validation
    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!validateEmail(formData.email)) {
      newErrors.email = "Enter a valid email address";
    }

    // Password validation
    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);

    // If no errors
    if (Object.keys(newErrors).length === 0) {
      alert("Login Successful!");
    }
  };

  return (
    <div className="card">
      <h2>Login</h2>
      <p className="subtitle">Welcome back! Please login.</p>

      <form onSubmit={handleSubmit}>
        {/* Email Field */}
        <label>Email</label>
        <input
          type="email"
          name="email"
          placeholder="Enter your email"
          value={formData.email}
          onChange={handleChange}
        />
        {errors.email && <p className="error">{errors.email}</p>}

        {/* Password Field */}
        <label>Password</label>
        <input
          type="password"
          name="password"
          placeholder="Enter your password"
          value={formData.password}
          onChange={handleChange}
        />
        
        {errors.password && <p className="error">{errors.password}</p>}

        <button type="submit">Login</button>
      </form>

      <p className="switch">
        Don’t have an account?{" "}
        <span onClick={switchToSignup}>Signup</span>
      </p>
    </div>
  );
}

export default Login;