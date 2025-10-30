import React from "react";

export interface Post {
  id: number;
  title: string;
  summary: string;
  author: string;
  date: string;
}

interface PostCardProps {
  post: Post;
}

const PostCard: React.FC<PostCardProps> = ({ post }) => {
  return (
    <div className="card mb-4 shadow-sm">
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
  );
};

export default PostCard;