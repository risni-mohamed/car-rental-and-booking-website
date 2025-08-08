import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase";
import { ArrowLeft } from "lucide-react";

const BlogPost = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPost() {
      const docRef = doc(db, "blogs", id);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        setPost(docSnap.data());
      } else {
        setPost(null);
      }
      setLoading(false);
    }

    fetchPost();
  }, [id]);

  if (loading)
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-xl text-gray-600">Loading...</p>
      </div>
    );

  if (!post)
    return (
      <div className="text-center py-20 text-xl text-red-500">
        Blog post not found.
      </div>
    );

  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      <div className="bg-white rounded-xl shadow-xl p-6">
        <h1 className="text-4xl font-bold text-blue-800 mb-3">{post.title}</h1>
        <p className="text-gray-500 mb-5 text-sm">Posted on {post.date}</p>

        {post.imageUrl && (
          <img
            src={post.imageUrl}
            alt={post.title}
            className="w-full h-64 object-cover rounded-lg mb-6 shadow"
          />
        )}

        <p className="whitespace-pre-line text-lg text-gray-800 leading-relaxed">
          {post.description}
        </p>

        <div className="mt-10 text-center">
          <button
            onClick={() => navigate("/blog")}
            className="inline-flex items-center gap-2 text-white bg-blue-600 hover:bg-blue-700 px-5 py-2.5 rounded-lg transition"
          >
            <ArrowLeft size={18} />
            Back to Blogs
          </button>
        </div>
      </div>
    </div>
  );
};

export default BlogPost;
