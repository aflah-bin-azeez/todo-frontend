import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

const TodoForm = ({ onSubmit, editTodo }) => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
  });

  const isEditMode = Boolean(editTodo);

  // Only run when clicking edit, not on every re-render
  useEffect(() => {
    if (isEditMode) {
      setFormData({
        title: editTodo?.title || "",
        description: editTodo?.description || "",
      });
    }
  }, [editTodo?._id]); // important fix

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      return alert("Title is required");
    }

    onSubmit(formData);

    if (!isEditMode) {
      setFormData({ title: "", description: "" });
    }
  };

  return (
    <motion.div
      key={isEditMode ? editTodo?._id : "new-form"} // force reset when switching edit/new
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="w-full max-w-xl mx-auto"
    >
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 flex flex-col gap-5 transition-all duration-300 hover:shadow-xl"
      >
        <h2 className="text-2xl font-semibold text-gray-800 flex items-center gap-2">
          {isEditMode ? "✏️ Edit Todo" : "📝 Create New Todo"}
        </h2>

        <div>
          <label className="block text-gray-600 font-medium mb-1">
            Title <span className="text-red-500">*</span>
          </label>
          <input
            name="title"
            className="border border-gray-300 w-full p-3 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-blue-500 outline-none transition-all bg-gray-50 hover:bg-white"
            placeholder="Enter todo title..."
            value={formData.title}
            onChange={handleChange}
          />
        </div>

        <div>
          <label className="block text-gray-600 font-medium mb-1">
            Description
          </label>
          <textarea
            name="description"
            className="border border-gray-300 w-full p-3 rounded-lg min-h-24 focus:ring-2 focus:ring-blue-400 focus:border-blue-500 outline-none transition-all bg-gray-50 hover:bg-white"
            placeholder="Short description (optional)"
            value={formData.description}
            onChange={handleChange}
          ></textarea>
        </div>

        <motion.button
          type="submit"
          whileTap={{ scale: 0.96 }}
          className="w-full py-3 rounded-lg bg-blue-600 text-white text-lg font-semibold hover:bg-blue-700 shadow-md transition-all"
        >
          {isEditMode ? "Update Todo" : "Add Todo"}
        </motion.button>
      </form>
    </motion.div>
  );
};

export default TodoForm;
