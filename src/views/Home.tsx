import React, { useState } from "react";
import { HomeView } from "./Home.view";
import type { Post } from "./../types/posts";

// Mock posts data
const posts: Post[] = Array.from({ length: 5 }, (_, i) => ({
  id: i + 1,
  title: `Sample Post Title #${i + 1}`,
  summary:
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed non risus. Suspendisse lectus tortor, dignissim sit amet.",
  author: `Author ${i + 1}`,
  date: "2025-10-28",
}));

const Home: React.FC = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = 3;

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  return (
    <HomeView
      posts={posts}
      currentPage={currentPage}
      totalPages={totalPages}
      onPageChange={handlePageChange}
    />
  );
};

export default Home;