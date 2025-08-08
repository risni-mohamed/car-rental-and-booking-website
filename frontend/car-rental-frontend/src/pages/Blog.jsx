import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import heroImage from "../assets/blog-hero.jpg";
import { motion } from "framer-motion";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "../firebase";

const Blog = () => {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "blogs"), (snapshot) => {
      const blogList = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setBlogs(blogList);
    });

    return () => unsub();
  }, []);

  return (
    <div>
      <div
        className="relative bg-cover bg-center h-[320px] flex items-center justify-center text-white"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="text-center px-4"
        >
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-2 drop-shadow-md">
            Our <span className="text-blue-400">Blogs</span>
          </h1>
          <p className="text-lg md:text-xl font-light text-gray-200">
            Insights, tips, and stories to make your rental journey smarter.
          </p>
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        {blogs.length === 0 ? (
          <p className="text-center text-gray-500">No blogs available.</p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogs.map((post) => (
              <div
                key={post.id}
                className="bg-white border rounded-lg shadow hover:shadow-lg transition overflow-hidden"
              >
                {post.imageUrl && (
                  <img
                    src={post.imageUrl}
                    alt={post.title}
                    className="h-40 w-full object-cover"
                  />
                )}
                <div className="p-4">
                  <h2 className="text-lg font-semibold text-blue-800 line-clamp-2">
                    {post.title}
                  </h2>
                  <p className="text-xs text-gray-500 mt-1">{post.date}</p>
                  <p className="text-sm text-gray-700 mt-2 line-clamp-3">
                    {post.description || post.summary}
                  </p>
                  <Link
                    to={`/blog/${post.id}`}
                    className="mt-3 inline-block text-sm text-blue-600 font-medium hover:underline"
                  >
                    Read More →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Blog;
