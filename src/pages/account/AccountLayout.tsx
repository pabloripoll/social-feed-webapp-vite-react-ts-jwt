import React, { useState, useEffect } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../auth/AuthContext';

const AccountLayout: React.FC = () => {
  const { logout } = useAuth();
  const [theme, setTheme] = useState<"light" | "dark">("dark");
  const location = useLocation();
  const avatarUrl = "https://cdn.jsdelivr.net/npm/bootstrap-icons@1.10.5/icons/person-circle.svg";

  useEffect(() => {
    document.documentElement.setAttribute("data-bs-theme", theme);
  }, [theme]);
  const toggleTheme = () => setTheme(theme === "light" ? "dark" : "light");

  return (
    <>
      <header className="navbar sticky-top bg-primary flex-md-nowrap p-0 shadow">
        <Link className="navbar-brand col-md-3 col-lg-2 me-0 px-3" to="/">
          <span className="fw-bold">SocialFeed</span>
        </Link>
        <ul className="navbar-nav flex-row ms-auto align-items-center">
          <li className="nav-item text-nowrap">
            <Link className="nav-link px-3 text-light" to="/">Home</Link>
          </li>
          {/* Avatar Dropdown */}
          <li className="nav-item dropdown position-relative ms-2">
            <button
              className="btn btn-link p-0 border-0 bg-transparent dropdown-toggle"
              type="button"
              id="navbarAvatarDropdown"
              data-bs-toggle="dropdown"
              aria-expanded="false"
              style={{ boxShadow: "none" }}
            >
              <img
                src={avatarUrl}
                alt="Avatar"
                width={40}
                height={40}
                className="rounded-circle"
                style={{ objectFit: 'cover', background: "#fff" }}
              />
            </button>
            <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="navbarAvatarDropdown">
              <li>
                <Link className="dropdown-item" to="/account/posts">
                  <i className="fa-solid fa-user me-2"></i>Posts
                </Link>
              </li>
              <li>
                <Link className="dropdown-item" to="/account/settings">
                  <i className="fa-solid fa-gear me-2"></i>Settings
                </Link>
              </li>
              <li><hr className="dropdown-divider" /></li>
              <li>
                <button className="dropdown-item text-danger" onClick={logout}>
                  <i className="fa-solid fa-right-from-bracket me-2"></i>Logout
                </button>
              </li>
            </ul>
          </li>
          {/* Theme toggle */}
          <li className="nav-item text-nowrap d-flex align-items-center ms-3">
            <button
              type="button"
              className="btn btn-sm bg-transparent border-0"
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
      </header>
      <div className="container-fluid">
        <div className="row">
          <nav className="col-md-2 d-none d-md-block sidebar pt-4">
            <div className="position-sticky">
              <ul className="nav flex-column">
                <li className="nav-item">
                  <Link className={`nav-link${location.pathname === "/account" ? " active" : ""}`} to="/account">
                    Dashboard
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className={`nav-link${location.pathname === "/account/profile" ? " active" : ""}`} to="/account/profile">
                    Profile
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className={`nav-link${location.pathname === "/account/posts" ? " active" : ""}`} to="/account/posts">
                    Posts
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className={`nav-link${location.pathname === "/account/settings" ? " active" : ""}`} to="/account/settings">
                    Settings
                  </Link>
                </li>
              </ul>
            </div>
          </nav>
          <main className="col-md-9 ms-sm-auto col-lg-10 px-md-4 py-5">
            <Outlet />
          </main>
        </div>
      </div>
    </>
  );
};

export default AccountLayout;