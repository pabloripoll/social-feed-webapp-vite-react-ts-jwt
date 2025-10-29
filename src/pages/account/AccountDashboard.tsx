import React, { useEffect, useState } from 'react';

type Post = {
  id: number;
  title: string;
  summary: string;
  date: string;
};

// Mock posts data (simulate many posts)
const mockPosts: Post[] = Array.from({ length: 22 }, (_, i) => ({
  id: i + 1,
  title: `Sample Post Title #${i + 1}`,
  summary:
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed non risus. Suspendisse lectus tortor, dignissim sit amet.",
  date: "2025-10-28",
}));

const POSTS_PER_PAGE = 5;

const AccountDashboard: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);

  useEffect(() => {
    // Simulate API delay
    setTimeout(() => {
      setPosts(mockPosts);
      setLoading(false);
    }, 300);
  }, []);

  const totalPages = Math.ceil(posts.length / POSTS_PER_PAGE);
  const paginatedPosts = posts.slice(
    (page - 1) * POSTS_PER_PAGE,
    page * POSTS_PER_PAGE
  );

  const goToPage = (newPage: number) => {
    if (newPage < 1 || newPage > totalPages) return;
    setPage(newPage);
  };

  if (loading) return <div>Loading posts...</div>;
  if (!posts.length) return <div>No posts found.</div>;

  return (
    <div className="container">
      <h2 className="mb-4">Following Posts</h2>
      {paginatedPosts.map(post => (
        <div className="card mb-3 shadow-sm" key={post.id}>
          <div className="card-body">
            <h5 className="card-title">{post.title}</h5>
            <div className="mb-2 text-muted">{post.date}</div>
            <p className="card-text">{post.summary}</p>
          </div>
        </div>
      ))}

      {/* Pagination Controls */}
      <nav>
        <ul className="pagination justify-content-center">
          <li className={`page-item${page === 1 ? " disabled" : ""}`}>
            <button className="page-link" onClick={() => goToPage(page - 1)}>&laquo; Prev</button>
          </li>
          {Array.from({ length: totalPages }, (_, i) => (
            <li key={i+1} className={`page-item${page === i + 1 ? " active" : ""}`}>
              <button className="page-link" onClick={() => goToPage(i + 1)}>{i + 1}</button>
            </li>
          ))}
          <li className={`page-item${page === totalPages ? " disabled" : ""}`}>
            <button className="page-link" onClick={() => goToPage(page + 1)}>Next &raquo;</button>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default AccountDashboard;