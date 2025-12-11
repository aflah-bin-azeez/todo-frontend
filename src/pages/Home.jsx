import React, { useState } from "react";
import { useTodos } from "../hooks/useTodos";
import TodoForm from "../components/TodoForm";
import TodoList from "../components/TodoList";
import Pagination from "../components/Pagination";
import Modal from "../components/Modal";
import { motion } from "framer-motion";
import toast, { Toaster } from "react-hot-toast";

const Home = () => {
  const [page, setPage] = useState(1);
  const [editTodo, setEditTodo] = useState(null);
  const [isModalOpen, setModalOpen] = useState(false);

  const { todosQuery, addMutation, updateMutation, deleteMutation } = useTodos(page);

  const handleAdd = (data) => {
    addMutation.mutate(data, {
      onSuccess: () => toast.success("Todo added successfully!"),
      onError: (err) => toast.error(`Failed to add todo: ${err.message}`)
    });
  };

  const handleUpdate = ({ id, data }) => {
    updateMutation.mutate({ id, data }, {
      onSuccess: () => toast.success("Todo updated successfully!"),
      onError: (err) => toast.error(`Failed to update todo: ${err.message}`)
    });
  };

  const handleDelete = (id) => {
    deleteMutation.mutate(id, {
      onSuccess: () => toast.success("Todo deleted successfully!"),
      onError: (err) => toast.error(`Failed to delete todo: ${err.message}`)
    });
  };

  if (todosQuery.isLoading)
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );

  if (todosQuery.isError)
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="text-center">
          <p className="text-red-600 text-xl font-semibold">Error loading todos</p>
          <p className="text-gray-600 mt-2">{todosQuery.error.message}</p>
        </div>
      </div>
    );

  const { todos, totalPages, currentPage } = todosQuery.data.data;

  const openAddModal = () => {
    setEditTodo(null);
    setModalOpen(true);
  };

  const openEditModal = (todo) => {
    setEditTodo(todo);
    setModalOpen(true);
  };

  const handleSubmit = (data) => {
    if (editTodo) {
      handleUpdate({ id: editTodo._id, data });
    } else {
      handleAdd(data);
    }
    setModalOpen(false);
    setEditTodo(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-8 px-4">
      <Toaster position="top-right" /> {/* Toast container */}
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl font-bold text-gray-800 mb-2">📋 Todo Manager</h1>
          <p className="text-gray-600">Manage your tasks efficiently & stay organized.</p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={openAddModal}
            className="mt-4 px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold shadow-lg hover:bg-blue-700 transition-all"
          >
            + Add Todo
          </motion.button>
        </motion.div>

        <TodoList
          todos={todos}
          onEdit={openEditModal}
          onDelete={handleDelete}
          onStatusChange={(id, status) => handleUpdate({ id, data: { status } })}
        />

        {totalPages > 1 && (
          <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setPage} />
        )}
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setModalOpen(false)}>
        <TodoForm onSubmit={handleSubmit} editTodo={editTodo} />
      </Modal>
    </div>
  );
};

export default Home;
