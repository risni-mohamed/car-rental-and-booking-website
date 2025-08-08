import React, { useEffect, useState } from "react";
import {
  collection,
  addDoc,
  deleteDoc,
  doc,
  onSnapshot,
  updateDoc,
} from "firebase/firestore";
import { db } from "../../firebase";
import { Pencil, Trash2 } from "lucide-react";

function getBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
  });
}

const ManageBlogs = () => {
  const [blogs, setBlogs] = useState([]);
  const [formOpen, setFormOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [blogData, setBlogData] = useState({
    title: "",
    date: "",
    description: "",
    photo: null,
  });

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

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "photo") {
      setBlogData((prev) => ({ ...prev, photo: files[0] }));
    } else {
      setBlogData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { photo, ...data } = blogData;
      const blogPayload = { ...data, createdAt: new Date() };

      if (photo) {
        blogPayload.imageUrl = await getBase64(photo);
      }

      if (editId) {
        await updateDoc(doc(db, "blogs", editId), blogPayload);
      } else {
        await addDoc(collection(db, "blogs"), blogPayload);
      }

      setBlogData({
        title: "",
        date: "",
        description: "",
        photo: null,
      });
      setEditId(null);
      setFormOpen(false);
    } catch (err) {
      console.error("Error saving blog:", err);
    }
  };

  const handleEdit = (blog) => {
    setBlogData({
      title: blog.title,
      date: blog.date,
      description: blog.description,
      photo: null,
    });
    setEditId(blog.id);
    setFormOpen(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this blog?")) {
      await deleteDoc(doc(db, "blogs", id));
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-4xl font-bold mb-6 text-gray-800 mt-10">
        Manage Blogs
      </h1>

      {!formOpen && (
        <div className="text-center mb-6">
          <button
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition shadow"
            onClick={() => {
              setFormOpen(true);
              setEditId(null);
              setBlogData({
                title: "",
                date: "",
                description: "",
                photo: null,
              });
            }}
          >
            Add New Blog
          </button>
        </div>
      )}

      {formOpen && (
        <div className="bg-white p-6 rounded-2xl shadow-xl max-w-2xl mx-auto mb-8 hover:shadow-2xl transition">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            {editId ? "Edit Blog" : "Add New Blog"}
          </h2>
          <form onSubmit={handleSubmit} className="grid gap-4">
            <input
              type="text"
              name="title"
              placeholder="Blog Title"
              value={blogData.title}
              onChange={handleChange}
              required
              className="p-3 border border-gray-300 rounded-lg"
            />
            <input
              type="date"
              name="date"
              value={blogData.date}
              onChange={handleChange}
              required
              className="p-3 border border-gray-300 rounded-lg"
            />
            <textarea
              name="description"
              placeholder="Short Description"
              value={blogData.description}
              onChange={handleChange}
              required
              className="p-3 border border-gray-300 rounded-lg h-28"
            />
            <input
              type="file"
              name="photo"
              accept="image/*"
              onChange={handleChange}
              className="p-2 border border-gray-300 rounded-lg"
            />
            <div className="flex gap-4 mt-2">
              <button
                type="submit"
                className="bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700"
              >
                {editId ? "Update Blog" : "Add Blog"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setFormOpen(false);
                  setEditId(null);
                }}
                className="bg-gray-500 text-white px-5 py-2 rounded-lg hover:bg-gray-600"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {blogs.map((blog) => (
          <div
            key={blog.id}
            className="bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden hover:shadow-lg transition cursor-pointer flex flex-col"
          >
            {blog.imageUrl && (
              <img
                src={blog.imageUrl}
                alt={blog.title}
                className="w-full h-48 object-cover rounded-t-xl"
                loading="lazy"
              />
            )}
            <div className="p-5 flex flex-col flex-grow">
              <h2 className="text-2xl font-semibold text-gray-900 mb-2 line-clamp-2">
                {blog.title}
              </h2>
              <p className="text-sm text-gray-400 mb-3">{new Date(blog.date).toLocaleDateString()}</p>
              <p className="text-gray-700 flex-grow line-clamp-3 mb-4">{blog.description}</p>
              <div className="flex gap-3 mt-auto">
                <button
                  onClick={() => handleEdit(blog)}
                  className="flex items-center gap-1 text-blue-600 font-semibold border border-blue-600 px-4 py-2 rounded-lg hover:bg-blue-50 transition"
                  aria-label={`Edit blog titled ${blog.title}`}
                >
                  <Pencil size={18} /> Edit
                </button>
                <button
                  onClick={() => handleDelete(blog.id)}
                  className="flex items-center gap-1 text-red-600 font-semibold border border-red-600 px-4 py-2 rounded-lg hover:bg-red-50 transition"
                  aria-label={`Delete blog titled ${blog.title}`}
                >
                  <Trash2 size={18} /> Delete
                </button>
              </div>
            </div>
          </div>
        ))}

      </div>
    </div>
  );
};

export default ManageBlogs;
