import React from "react";
import type { Post } from "./../types/posts";

interface HomeViewProps {
  posts: Post[];
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  posts,
  currentPage,
  totalPages,
  onPageChange,
}) => {
  return (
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
              <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
                <span className="page-link">Previous</span>
              </li>
              <li className="page-item active">
                <span className="page-link">{currentPage}</span>
              </li>
              {Array.from({ length: totalPages - 1 }, (_, i) => i + 2).map((page) => (
                <li className="page-item" key={page}>
                  <button className="page-link" onClick={() => onPageChange(page)}>
                    {page}
                  </button>
                </li>
              ))}
              <li
                className={`page-item ${
                  currentPage === totalPages ? "disabled" : ""
                }`}
              >
                <button
                  className="page-link"
                  onClick={() => onPageChange(currentPage + 1)}
                >
                  Next
                </button>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </main>
  );
};