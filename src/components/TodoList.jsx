import React from "react";
import { motion } from "framer-motion";
import { Pencil, Trash2 } from "lucide-react";

const statusColors = {
  "Pending": "bg-yellow-100 text-yellow-700 border-yellow-300",
  "In-Progress": "bg-blue-100 text-blue-700 border-blue-300",
  "Completed": "bg-green-100 text-green-700 border-green-300",
};

const TodoList = ({ todos, onDelete, onEdit, onStatusChange }) => {
  if (!todos?.length)
    return (
      <p className="text-center text-gray-500 p-6 bg-white rounded-xl shadow">
        No todos found. Add one!
      </p>
    );

  return (
    <div className="space-y-4 mt-4">
      {todos.map((todo, index) => (
        <motion.div
          key={todo._id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.05 }}
          className="bg-white rounded-2xl p-5 shadow-md border border-gray-100 hover:shadow-xl transition-all duration-300"
        >
          <div className="flex justify-between items-start">
            {/* LEFT SECTION */}
            <div className="flex flex-col gap-1 w-full">
              <h3 className="text-xl font-semibold text-gray-800">
                {todo.title}
              </h3>

              {todo.description && (
                <p className="text-gray-600 text-sm leading-relaxed">
                  {todo.description}
                </p>
              )}

              {/* STATUS + SELECT */}
              <div className="mt-2 flex flex-wrap items-center gap-3">
                {/* STATUS BADGE */}
                <span
                  className={`px-3 py-1 text-sm rounded-full border ${statusColors[todo.status]}`}
                >
                  {todo.status}
                </span>

                {/* CHANGE STATUS */}
                <select
                  className="border border-gray-300 p-2 rounded-lg text-sm focus:ring-2 focus:ring-blue-400 focus:border-blue-500 outline-none"
                  value={todo.status}
                  onChange={(e) =>
                    onStatusChange(todo._id, e.target.value)
                  }
                >
                  <option value="Pending">Pending</option>
                  <option value="In-Progress">In-Progress</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>
            </div>

            {/* ACTION BUTTONS */}
            <div className="flex gap-2 ml-4">
              <button
                onClick={() => onEdit(todo)}
                className="p-2 bg-yellow-100 border border-yellow-300 rounded-xl hover:bg-yellow-200 transition-all"
              >
                <Pencil size={18} className="text-yellow-700" />
              </button>

              <button
                onClick={() => onDelete(todo._id)}
                className="p-2 bg-red-100 border border-red-300 rounded-xl hover:bg-red-200 transition-all"
              >
                <Trash2 size={18} className="text-red-600" />
              </button>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default TodoList;
