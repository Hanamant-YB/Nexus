import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import api from "../api/axios";

const PRIORITIES = ["low","medium","high","critical"];
const STATUSES   = ["todo","in-progress","review","done"];

const PRIORITY_COLORS = {
  low:      "text-gray-400",
  medium:   "text-blue-400",
  high:     "text-amber-400",
  critical: "text-red-400",
};

const TaskDetailModal = ({ task, projectId, onClose, onDelete, editTask }) => {
  const [form, setForm] = useState({
    title:      task.title       || "",
    description:task.description || "",
    priority:   task.priority    || "medium",
    status:     task.status      || "todo",
    assignedTo: task.assignedTo?._id || task.assignedTo || "",
    dueDate:    task.dueDate
                  ? new Date(task.dueDate).toISOString().split("T")[0]
                  : "",
  });
  const [members,   setMembers]   = useState([]);
  const [saving,    setSaving]    = useState(false);
  const [deleting,  setDeleting]  = useState(false);
  const [confirmDel,setConfirmDel]= useState(false);
  const [isDirty,   setIsDirty]   = useState(false);

  // Fetch members for assignee dropdown
  useEffect(() => {
    api.get(`/projects/${projectId}/members`)
      .then(r => setMembers(r.data.data))
      .catch(() => {});
  }, [projectId]);

  const handleChange = (e) => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
    setIsDirty(true);
  };

  // Save changes
  const handleSave = async () => {
    if (!form.title.trim()) {
      toast.error("Title cannot be empty");
      return;
    }
    setSaving(true);
    try {
      await editTask(task._id, {
        title:      form.title.trim(),
        description:form.description.trim(),
        priority:   form.priority,
        status:     form.status,
        assignedTo: form.assignedTo || null,
        dueDate:    form.dueDate    || null,
      });
      toast.success("Task updated");
      setIsDirty(false);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  // Delete task
  const handleDelete = async () => {
    setDeleting(true);
    try {
      await onDelete(task._id);
      toast.success("Task deleted");
      onClose();
    } catch (err) {
      toast.error(err.message);
      setDeleting(false);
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
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{    opacity: 0, x: 40 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          onClick={e => e.stopPropagation()}
          className="bg-gray-900 border border-gray-800 rounded-2xl
                     w-full max-w-2xl max-h-[90vh] overflow-y-auto
                     shadow-2xl"
        >
          {/* Header */}
          <div className="flex items-start justify-between
                          px-6 py-5 border-b border-gray-800 sticky top-0
                          bg-gray-900 z-10">
            <div className="flex items-center gap-3 flex-1 min-w-0">
              {task.isAiGenerated && (
                <span className="text-xs bg-indigo-950 text-indigo-400
                                 border border-indigo-900 px-2 py-0.5
                                 rounded-full flex-shrink-0">
                  AI
                </span>
              )}
              <h2 className="text-white font-semibold truncate">
                Task detail
              </h2>
            </div>
            <div className="flex items-center gap-2 ml-4">
              {/* Save button — only shown when form is dirty */}
              {isDirty && (
                <motion.button
                  initial={{ opacity:0, scale:0.9 }}
                  animate={{ opacity:1, scale:1 }}
                  onClick={handleSave}
                  disabled={saving}
                  className="px-3 py-1.5 text-xs font-medium text-white
                             bg-indigo-600 hover:bg-indigo-500 rounded-lg
                             disabled:opacity-50 transition"
                >
                  {saving ? "Saving..." : "Save changes"}
                </motion.button>
              )}
              <button
                onClick={onClose}
                className="text-gray-500 hover:text-white transition
                           w-7 h-7 flex items-center justify-center
                           rounded-lg hover:bg-gray-800 text-xl"
              >
                ×
              </button>
            </div>
          </div>

          <div className="px-6 py-6 flex flex-col gap-6">

            {/* Title */}
            <div>
              <label className="text-gray-500 text-xs mb-1.5 block uppercase tracking-wide">
                Title
              </label>
              <input
                name="title"
                value={form.title}
                onChange={handleChange}
                className="w-full bg-transparent border-b border-gray-700
                           focus:border-indigo-500 text-white text-lg
                           font-medium py-1 focus:outline-none transition"
              />
            </div>

            {/* Description */}
            <div>
              <label className="text-gray-500 text-xs mb-1.5 block uppercase tracking-wide">
                Description
              </label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                rows={3}
                placeholder="Add a description..."
                className="w-full bg-gray-800 border border-gray-700
                           text-white text-sm rounded-lg px-4 py-3
                           focus:outline-none focus:border-indigo-500
                           placeholder-gray-600 resize-none"
              />
            </div>

            {/* Status + Priority + Assignee + Due date — 2x2 grid */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-gray-500 text-xs mb-1.5 block uppercase tracking-wide">
                  Status
                </label>
                <select
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                  className="w-full bg-gray-800 border border-gray-700
                             text-white rounded-lg px-3 py-2.5 text-sm
                             focus:outline-none focus:border-indigo-500"
                >
                  {STATUSES.map(s => (
                    <option key={s} value={s}>
                      {s.charAt(0).toUpperCase()+s.slice(1).replace("-"," ")}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-gray-500 text-xs mb-1.5 block uppercase tracking-wide">
                  Priority
                </label>
                <select
                  name="priority"
                  value={form.priority}
                  onChange={handleChange}
                  className={`w-full bg-gray-800 border border-gray-700
                    rounded-lg px-3 py-2.5 text-sm focus:outline-none
                    focus:border-indigo-500 ${PRIORITY_COLORS[form.priority]}`}
                >
                  {PRIORITIES.map(p => (
                    <option key={p} value={p} className="text-white">
                      {p.charAt(0).toUpperCase()+p.slice(1)}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-gray-500 text-xs mb-1.5 block uppercase tracking-wide">
                  Assignee
                </label>
                <select
                  name="assignedTo"
                  value={form.assignedTo}
                  onChange={handleChange}
                  className="w-full bg-gray-800 border border-gray-700
                             text-white rounded-lg px-3 py-2.5 text-sm
                             focus:outline-none focus:border-indigo-500"
                >
                  <option value="">Unassigned</option>
                  {members.map(m => (
                    <option key={m.id} value={m.id}>{m.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-gray-500 text-xs mb-1.5 block uppercase tracking-wide">
                  Due date
                </label>
                <input
                  type="date"
                  name="dueDate"
                  value={form.dueDate}
                  onChange={handleChange}
                  className="w-full bg-gray-800 border border-gray-700
                             text-white rounded-lg px-3 py-2.5 text-sm
                             focus:outline-none focus:border-indigo-500
                             [color-scheme:dark]"
                />
              </div>
            </div>

            {/* AI metadata — show only if AI generated */}
            {task.isAiGenerated && (
              <div className="bg-indigo-950/40 border border-indigo-900/50
                              rounded-xl p-4">
                <p className="text-indigo-400 text-xs font-medium mb-3">
                  AI analysis
                </p>
                <div className="flex items-center gap-4 mb-3">
                  {task.difficultyRating && (
                    <div>
                      <p className="text-gray-500 text-xs">Difficulty</p>
                      <p className="text-white text-sm font-medium">
                        {task.difficultyRating}/5
                      </p>
                    </div>
                  )}
                  {task.aiTags?.length > 0 && (
                    <div>
                      <p className="text-gray-500 text-xs mb-1">Tags</p>
                      <div className="flex gap-1 flex-wrap">
                        {task.aiTags.map(tag => (
                          <span key={tag}
                            className="text-xs bg-indigo-900/50 text-indigo-300
                                       px-2 py-0.5 rounded-full">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Sub-tasks list */}
            {task.subTasks?.length > 0 && (
              <div>
                <label className="text-gray-500 text-xs mb-2 block uppercase tracking-wide">
                  Sub-tasks ({task.subTasks.length})
                </label>
                <div className="flex flex-col gap-2">
                  {task.subTasks.map((st, i) => (
                    <div key={i}
                      className="flex items-start gap-3 bg-gray-800
                                 rounded-lg px-4 py-3">
                      <div className="w-4 h-4 rounded border border-gray-600
                                      flex-shrink-0 mt-0.5" />
                      <p className="text-gray-300 text-sm">{st}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Meta info */}
            <div className="flex items-center gap-4 text-xs text-gray-600
                            pt-2 border-t border-gray-800">
              <span>Created {new Date(task.createdAt).toLocaleDateString()}</span>
              {task.createdBy?.name && (
                <span>by {task.createdBy.name}</span>
              )}
            </div>

            {/* Delete section */}
            <div className="border-t border-gray-800 pt-4">
              {!confirmDel ? (
                <button
                  onClick={() => setConfirmDel(true)}
                  className="text-sm text-red-500 hover:text-red-400
                             transition px-3 py-1.5 rounded-lg
                             hover:bg-red-950/30"
                >
                  Delete task
                </button>
              ) : (
                <motion.div
                  initial={{ opacity:0, y:4 }}
                  animate={{ opacity:1, y:0 }}
                  className="bg-red-950/30 border border-red-900/50
                             rounded-xl p-4"
                >
                  <p className="text-red-400 text-sm font-medium mb-1">
                    Delete this task?
                  </p>
                  <p className="text-gray-500 text-xs mb-4">
                    This cannot be undone. The task will be permanently removed.
                  </p>
                  <div className="flex gap-3">
                    <button
                      onClick={handleDelete}
                      disabled={deleting}
                      className="px-4 py-2 bg-red-600 hover:bg-red-500
                                 text-white text-sm rounded-lg
                                 disabled:opacity-50 transition"
                    >
                      {deleting ? "Deleting..." : "Yes, delete"}
                    </button>
                    <button
                      onClick={() => setConfirmDel(false)}
                      className="px-4 py-2 bg-gray-800 text-gray-400
                                 text-sm rounded-lg hover:text-white transition"
                    >
                      Cancel
                    </button>
                  </div>
                </motion.div>
              )}
            </div>

          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default TaskDetailModal;