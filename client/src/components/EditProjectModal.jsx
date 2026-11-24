import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";

const EditProjectModal = ({ project, onClose, editProject }) => {
  const [name, setName]       = useState(project.name);
  const [desc, setDesc]       = useState(project.description || "");
  const [saving, setSaving]   = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    setSaving(true);
    try {
      await editProject(project._id, name.trim(), desc.trim());
      toast.success("Project updated");
      onClose();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleBackdrop = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={handleBackdrop}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50
                   flex items-center justify-center px-4"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1,    y: 0  }}
          exit={{    opacity: 0, scale: 0.95, y: 10 }}
          transition={{ duration: 0.15 }}
          onClick={e => e.stopPropagation()}
          className="bg-gray-900 border border-gray-800 rounded-2xl
                     w-full max-w-md shadow-2xl"
        >
          {/* Header */}
          <div className="flex items-center justify-between
                          px-6 py-5 border-b border-gray-800">
            <h2 className="text-white font-semibold">Edit project</h2>
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-white w-7 h-7 flex
                         items-center justify-center rounded-lg
                         hover:bg-gray-800 text-xl transition"
            >
              ×
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="px-6 py-5 flex flex-col gap-4">
            <div>
              <label className="text-gray-400 text-xs mb-1.5 block">
                Project name <span className="text-red-500">*</span>
              </label>
              <input
                value={name}
                onChange={e => setName(e.target.value)}
                required
                autoFocus
                className="w-full bg-gray-800 border border-gray-700
                           text-white rounded-lg px-4 py-2.5 text-sm
                           focus:outline-none focus:border-indigo-500"
              />
            </div>
            <div>
              <label className="text-gray-400 text-xs mb-1.5 block">
                Description
              </label>
              <textarea
                value={desc}
                onChange={e => setDesc(e.target.value)}
                rows={3}
                placeholder="What is this project about?"
                className="w-full bg-gray-800 border border-gray-700
                           text-white rounded-lg px-4 py-2.5 text-sm
                           focus:outline-none focus:border-indigo-500
                           resize-none placeholder-gray-600"
              />
            </div>

            <div className="flex justify-end gap-3 pt-2 border-t border-gray-800 mt-1">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-sm text-gray-400 bg-gray-800
                           rounded-lg hover:text-white transition"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving || !name.trim()}
                className="px-5 py-2 text-sm font-medium text-white
                           bg-indigo-600 hover:bg-indigo-500 rounded-lg
                           disabled:opacity-40 transition"
              >
                {saving ? "Saving..." : "Save changes"}
              </button>
            </div>
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default EditProjectModal;
