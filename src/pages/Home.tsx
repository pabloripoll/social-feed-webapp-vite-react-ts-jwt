import React from "react";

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
  return (
    <>
      {/* Main body */}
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
    </>
  );
};

export default Home;