import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

// Mock posts data
const posts = Array.from({ length: 5 }, (_, i) => ({
  id: i + 1,
  title: `Sample Post Title #${i + 1}`,
  summary:
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed non risus. Suspendisse lectus tortor, dignissim sit amet.",
  author: `Author ${i + 1}`,
  date: "2025-10-28",
}));

const Home: React.FC = () => {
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

      {/* Main body */}
      <main className="container">
        <div className="row justify-content-center">
          <div className="col-md-8 col-lg-8">
            <div className="p-4 p-md-5 mb-4 text-white rounded bg-primary">
              <div className="col-md-8 px-0">
                <h1 className="display-4 fw-bold">Welcome to SocialFeed</h1>
                <p className="lead my-3">
                  Stay up to date with the latest posts and insights.
                </p>
              </div>
            </div>

            {/* Posts List */}
            {posts.map((post) => (
              <div className="card mb-4 shadow-sm" key={post.id}>
                <div className="card-body">
                  <h3 className="card-title">{post.title}</h3>
                  <div className="mb-2 text-muted">
                    By {post.author} &middot; {post.date}
                  </div>
                  <p className="card-text">{post.summary}</p>
                  <a href="#" className="btn btn-sm btn-outline-primary">
                    Read more
                  </a>
                </div>
              </div>
            ))}

            {/* Pagination */}
            <nav aria-label="Page navigation example">
              <ul className="pagination justify-content-center mt-4">
                <li className="page-item disabled">
                  <span className="page-link">Previous</span>
                </li>
                <li className="page-item active">
                  <span className="page-link">1</span>
                </li>
                <li className="page-item">
                  <button className="page-link">2</button>
                </li>
                <li className="page-item">
                  <button className="page-link">3</button>
                </li>
                <li className="page-item">
                  <button className="page-link">Next</button>
                </li>
              </ul>
            </nav>
          </div>
        </div>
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

export default Home;