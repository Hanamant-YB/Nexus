import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import api from "../api/axios";

const PRIORITIES = ["low", "medium", "high", "critical"];
const STATUSES   = ["todo", "in-progress", "review", "done"];

const CreateTaskModal = ({ projectId, onClose, createTask }) => {
  const [form, setForm] = useState({
    title:       "",
    description: "",
    priority:    "medium",
    status:      "todo",
    assignedTo:  "",
    dueDate:     "",
  });
  const [members,  setMembers]  = useState([]);
  const [loading,  setLoading]  = useState(false);
  const [fetching, setFetching] = useState(true);

  // Fetch project members for assignee dropdown
  useEffect(() => {
    const fetchMembers = async () => {
      try {
        const res = await api.get(`/projects/${projectId}/members`);
        setMembers(res.data.data);
      } catch {
        // Non-critical — assignee dropdown just stays empty
      } finally {
        setFetching(false);
      }
    };
    fetchMembers();
  }, [projectId]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    setLoading(true);

    try {
      await createTask({
        title:      form.title.trim(),
        description:form.description.trim(),
        priority:   form.priority,
        status:     form.status,
        assignedTo: form.assignedTo || null,
        dueDate:    form.dueDate    || null,
      });
      toast.success("Task created!");
      onClose();
    } catch (err) {
      toast.error(err.message || "Failed to create task");
    } finally {
      setLoading(false);
    }
  };

  // Close on backdrop click
  const handleBackdrop = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <AnimatePresence>
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={handleBackdrop}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50
                   flex items-center justify-center px-4"
      >
        {/* Modal panel */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1,    y: 0  }}
          exit={{    opacity: 0, scale: 0.95, y: 10 }}
          transition={{ duration: 0.15 }}
          className="bg-gray-900 border border-gray-800 rounded-2xl
                     w-full max-w-lg shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between
                          px-6 py-5 border-b border-gray-800">
            <h2 className="text-white font-semibold">Create task</h2>
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-white transition text-xl
                         w-7 h-7 flex items-center justify-center rounded-lg
                         hover:bg-gray-800"
            >
              ×
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="px-6 py-5 flex flex-col gap-4">

            {/* Title — required */}
            <div>
              <label className="text-gray-400 text-xs mb-1.5 block">
                Title <span className="text-red-500">*</span>
              </label>
              <input
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="What needs to be done?"
                required
                autoFocus
                className="w-full bg-gray-800 border border-gray-700 text-white
                           rounded-lg px-4 py-2.5 text-sm focus:outline-none
                           focus:border-indigo-500 placeholder-gray-600"
              />
            </div>

            {/* Description */}
            <div>
              <label className="text-gray-400 text-xs mb-1.5 block">
                Description
              </label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Add more detail (optional)"
                rows={3}
                className="w-full bg-gray-800 border border-gray-700 text-white
                           rounded-lg px-4 py-2.5 text-sm focus:outline-none
                           focus:border-indigo-500 placeholder-gray-600 resize-none"
              />
            </div>

            {/* Priority + Status — side by side */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-gray-400 text-xs mb-1.5 block">
                  Priority
                </label>
                <select
                  name="priority"
                  value={form.priority}
                  onChange={handleChange}
                  className="w-full bg-gray-800 border border-gray-700 text-white
                             rounded-lg px-3 py-2.5 text-sm focus:outline-none
                             focus:border-indigo-500"
                >
                  {PRIORITIES.map((p) => (
                    <option key={p} value={p}>
                      {p.charAt(0).toUpperCase() + p.slice(1)}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-gray-400 text-xs mb-1.5 block">
                  Status
                </label>
                <select
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                  className="w-full bg-gray-800 border border-gray-700 text-white
                             rounded-lg px-3 py-2.5 text-sm focus:outline-none
                             focus:border-indigo-500"
                >
                  {STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {s.charAt(0).toUpperCase() + s.slice(1).replace("-"," ")}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Assignee + Due date — side by side */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-gray-400 text-xs mb-1.5 block">
                  Assign to
                </label>
                <select
                  name="assignedTo"
                  value={form.assignedTo}
                  onChange={handleChange}
                  disabled={fetching}
                  className="w-full bg-gray-800 border border-gray-700 text-white
                             rounded-lg px-3 py-2.5 text-sm focus:outline-none
                             focus:border-indigo-500 disabled:opacity-50"
                >
                  <option value="">Unassigned</option>
                  {members.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-gray-400 text-xs mb-1.5 block">
                  Due date
                </label>
                <input
                  type="date"
                  name="dueDate"
                  value={form.dueDate}
                  onChange={handleChange}
                  className="w-full bg-gray-800 border border-gray-700 text-white
                             rounded-lg px-3 py-2.5 text-sm focus:outline-none
                             focus:border-indigo-500 [color-scheme:dark]"
                />
              </div>
            </div>

            {/* Footer buttons */}
            <div className="flex items-center justify-end gap-3 pt-2
                            border-t border-gray-800 mt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-sm text-gray-400 hover:text-white
                           bg-gray-800 rounded-lg transition"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading || !form.title.trim()}
                className="px-5 py-2 text-sm font-medium text-white
                           bg-indigo-600 hover:bg-indigo-500 rounded-lg
                           disabled:opacity-40 disabled:cursor-not-allowed
                           transition"
              >
                {loading ? "Creating..." : "Create task"}
              </button>
            </div>
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default CreateTaskModal;