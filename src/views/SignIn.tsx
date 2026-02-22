import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import { API_URL } from '../api';

const SignIn: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("");
    try {
      const res = await fetch(`${API_URL}/api/v1/account/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      console.log(res)
      if (res.ok) {
        const data = await res.json();
        login(data.token);
        navigate("/account");
      } else {
        setMessage("Invalid credentials");
      }
    } catch {
      setMessage("Network error");
    }
  };

  return (
    <>
      {/* Main Sign In Body */}
      <div className="row justify-content-center">
        <div className="col-md-8 d-none d-md-block"></div>
        <div className="col-12 col-md-4">
          <form onSubmit={handleSubmit}>
            <h1 className="h3 mb-3 fw-normal text-center"><i className="fa fa-user"></i> Account</h1>
            <div className="form-floating mb-2">
              <input
                type="email"
                className="form-control"
                id="floatingInput"
                placeholder="name@example.com"
                value={email}
                autoComplete="username"
                required
                onChange={e => setEmail(e.target.value)}
              />
              <label htmlFor="floatingInput">Email address</label>
            </div>
            <div className="form-floating mb-2">
              <input
                type={showPassword ? "text" : "password"}
                className="form-control"
                id="floatingPassword"
                placeholder="Password"
                value={password}
                autoComplete="current-password"
                required
                onChange={e => setPassword(e.target.value)}
              />
              <label htmlFor="floatingPassword">Password</label>
              <button
                type="button"
                className="btn btn-outline-secondary btn-sm position-absolute end-0 top-50 translate-middle-y me-2"
                style={{ zIndex: 2 }}
                tabIndex={-1}
                onClick={() => setShowPassword(v => !v)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                <i className={`fa-solid ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
              </button>
              <label htmlFor="floatingPassword">Password</label>
            </div>
            {message && <div className="alert alert-danger py-1">{message}</div>}
            <button className="w-100 btn btn-lg btn-primary mt-3" type="submit">
              Sign in <i className="fa fa-sign-in"></i>
            </button>
            <p className="mt-3 mb-2 text-muted text-center">
              Not registered? <Link to="/sign-up">Sign up</Link>
            </p>
          </form>
        </div>
      </div>
    </>
  );
};

export default SignIn;