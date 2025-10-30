import React, { useState, useEffect } from "react";
import { Link, Outlet } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

const PublicLayout: React.FC = () => {
  const { isAuthenticated } = useAuth();
  const [theme, setTheme] = useState<"light" | "dark">("dark");

  useEffect(() => {
    document.documentElement.setAttribute("data-bs-theme", theme);
  }, [theme]);

  const toggleTheme = () => setTheme(theme === "light" ? "dark" : "light");

  return (
    <>
      {/* Blog Header */}
      <header className="blog-header py-3 border-bottom mb-4 bg-body">
        <div className="container d-flex flex-wrap justify-content-between align-items-center">
          <Link className="navbar-brand fs-3 fw-bold text-primary" to="/">
            <img
              src="/react.svg"
              alt="React Logo"
              className="me-2"
              width="32"
              height="32"
            />
            <span className="fs-3 fw-bold text-primary">SocialFeed</span>
          </Link>
          <ul className="nav">
            <li className="nav-item">
              <Link className="nav-link link-secondary" to="/">
                Home
              </Link>
            </li>
            {!isAuthenticated && (
              <>
                <li className="nav-item">
                  <Link className="nav-link link-secondary" to="/sign-up">
                    Register
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link link-secondary" to="/sign-in">
                    Sign-In
                  </Link>
                </li>
              </>
            )}
            {isAuthenticated && (
              <li className="nav-item">
                <Link className="nav-link link-primary" to="/account">
                  My Account
                </Link>
              </li>
            )}
            <li className="nav-item">
              <button
                type="button"
                className="btn btn-sm bg-transparent border-0 mt-1"
                onClick={toggleTheme}
                aria-label="Toggle theme"
              >
                {theme === "light" ? (
                  <i className="fa-solid fa-moon"></i>
                ) : (
                  <i className="fa-solid fa-sun"></i>
                )}
              </button>
            </li>
          </ul>
        </div>
      </header>

      {/* Main content - renders child routes */}
      <main className="container">
        <Outlet />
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

export default PublicLayout;