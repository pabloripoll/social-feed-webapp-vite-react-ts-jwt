import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { API_URL } from './../api';

const SignUp: React.FC = () => {
  const [nickname, setNickname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const [theme, setTheme] = useState<"light" | "dark">("dark");
  useEffect(() => {
    document.documentElement.setAttribute("data-bs-theme", theme);
  }, [theme]);
  const toggleTheme = () => setTheme(theme === "light" ? "dark" : "light");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/v1/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      if (res.ok) {
        setMessage("Registration successful. Please sign in.");
      } else {
        const data = await res.json();
        setMessage(data.message || "Registration failed");
      }
    } catch {
      setMessage("Network error");
    }
    setLoading(false);
  };

  return (
    <>
      {/* Blog Header */}
      <header className="blog-header py-3 border-bottom mb-4 bg-body">
        <div className="container d-flex flex-wrap justify-content-between align-items-center">
          <Link className="navbar-brand fs-3 fw-bold text-primary" to="/">
            SocialFeed
          </Link>
          <ul className="nav">
            <li className="nav-item">
              <Link className="nav-link link-secondary" to="/">
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link link-secondary" to="/sign-up">
                Sign Up
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link link-secondary active" to="/sign-in">
                Sign In
              </Link>
            </li>
            <li className="nav-item">
              <button
                type="button"
                className="btn btn-sm btn-outline-secondary ms-3"
                onClick={toggleTheme}
                aria-label="Toggle theme"
              >
                {theme === "light" ? "🌙" : "☀️"}
              </button>
            </li>
          </ul>
        </div>
      </header>

      {/* Main Sign Up Body */}
      <main className="container col-md-7 col-lg-6">
        <h1 className="mb-3 fw-normal text-center">Create your user</h1>
        <form className="needs-validation" noValidate onSubmit={handleSubmit}>
          <div className="row g-3">
            <div className="col-12">
              <label htmlFor="nickname" className="form-label">
                Nickname
              </label>
              <input
                type="nickname"
                className="form-control"
                id="nickname"
                placeholder="you@example.com"
                required
                autoComplete="username"
                value={nickname}
                onChange={e => setNickname(e.target.value)}
              />
              <div className="invalid-feedback">Please you preferrable nickname.</div>
            </div>

            <div className="col-12">
              <label htmlFor="email" className="form-label">
                Email address
              </label>
              <input
                type="email"
                className="form-control"
                id="email"
                placeholder="you@example.com"
                required
                autoComplete="username"
                value={email}
                onChange={e => setEmail(e.target.value)}
              />
              <div className="invalid-feedback">Please enter a valid email.</div>
            </div>

            <div className="col-12">
              <label htmlFor="password" className="form-label">
                Password <span className="text-muted">(min 6 chars)</span>
              </label>
              <input
                type="password"
                className="form-control"
                id="password"
                placeholder="Password"
                required
                minLength={6}
                autoComplete="new-password"
                value={password}
                onChange={e => setPassword(e.target.value)}
              />
              <div className="invalid-feedback">Password is required.</div>
            </div>

            <div className="col-12">
              <label htmlFor="password-confirm" className="form-label">
                Password <span className="text-muted">(min 6 chars)</span>
              </label>
              <input
                type="password"
                className="form-control"
                id="password-confirm"
                placeholder="Confirm Password"
                required
                minLength={6}
                autoComplete="new-password"
                value={passwordConfirm}
                onChange={e => setPasswordConfirm(e.target.value)}
              />
              <div className="invalid-feedback">Password confirmation is required.</div>
            </div>
          </div>

          {message && (
            <div className={`alert mt-3 ${message.startsWith("Registration successful") ? "alert-success" : "alert-danger"}`}>
              {message}
            </div>
          )}

          <button className="w-100 btn btn-primary btn-lg mt-3" type="submit" disabled={loading}>
            {loading ? "Registering..." : "Sign up"}
          </button>
          <p className="mt-3 mb-2 text-muted text-center">
            Already have an account? <Link to="/sign-in">Sign in</Link>
          </p>
        </form>
      </main>

      {/* Footer */}
      <footer className="blog-footer py-4 mt-5 border-top">
        <div className="container text-center">
          <p>
            Blog template built for{" "}
            <a href="https://getbootstrap.com/">Bootstrap</a> &middot;{" "}
            <a href="#">Back to top</a>
          </p>
        </div>
      </footer>
    </>
  );
};

export default SignUp;