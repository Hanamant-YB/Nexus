import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import Sidebar from "../components/Sidebar";
import EditProjectModal from "../components/EditProjectModal";
import useProjects from "../hooks/useProjects";
import useAuthStore from "../store/authStore";

// Three-dot menu for each project card
const ProjectMenu = ({ project, ownerId, userId, onEdit, onDelete }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  // Close menu when clicking outside
  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const isOwner = ownerId?.toString() === userId?.toString();

  // Non-owners can't edit or delete — don't show the menu
  if (!isOwner) return null;

  return (
    <div ref={ref} className="relative" onClick={e => e.stopPropagation()}>
      <button
        onClick={() => setOpen(v => !v)}
        className="w-7 h-7 flex items-center justify-center rounded-lg
                   text-gray-600 hover:text-white hover:bg-gray-800
                   transition text-lg leading-none"
      >
        ⋯
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -4 }}
            animate={{ opacity: 1, scale: 1,    y: 0  }}
            exit={{    opacity: 0, scale: 0.95, y: -4 }}
            transition={{ duration: 0.1 }}
            className="absolute right-0 top-9 z-20 bg-gray-800
                       border border-gray-700 rounded-xl shadow-xl
                       overflow-hidden min-w-36"
          >
            <button
              onClick={() => { setOpen(false); onEdit(); }}
              className="w-full text-left px-4 py-2.5 text-sm
                         text-gray-300 hover:text-white hover:bg-gray-700
                         transition"
            >
              Edit project
            </button>
            <button
              onClick={() => { setOpen(false); onDelete(); }}
              className="w-full text-left px-4 py-2.5 text-sm
                         text-red-400 hover:text-red-300 hover:bg-gray-700
                         transition"
            >
              Delete project
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// Delete confirmation card — replaces the project card
const DeleteConfirmCard = ({ project, onConfirm, onCancel, deleting }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.97 }}
    animate={{ opacity: 1, scale: 1 }}
    className="bg-gray-900 border border-red-900/60 rounded-2xl p-6"
  >
    <p className="text-white font-medium mb-1">Delete "{project.name}"?</p>
    <p className="text-gray-500 text-sm mb-5">
      This will permanently delete the project and all its tasks.
      This cannot be undone.
    </p>
    <div className="flex gap-3">
      <button
        onClick={onConfirm}
        disabled={deleting}
        className="px-4 py-2 bg-red-600 hover:bg-red-500 text-white
                   text-sm rounded-lg disabled:opacity-50 transition"
      >
        {deleting ? "Deleting..." : "Yes, delete"}
      </button>
      <button
        onClick={onCancel}
        className="px-4 py-2 bg-gray-800 text-gray-400 text-sm
                   rounded-lg hover:text-white transition"
      >
        Cancel
      </button>
    </div>
  </motion.div>
);

const DashboardPage = () => {
  const navigate  = useNavigate();
  const { user }  = useAuthStore();
  const { projects, loading, createProject, editProject, deleteProject } =
    useProjects();

  const [showCreateForm, setShowCreateForm] = useState(false);
  const [name,    setName]    = useState("");
  const [desc,    setDesc]    = useState("");
  const [creating, setCreating] = useState(false);

  // Edit modal state
  const [editingProject, setEditingProject] = useState(null);

  // Delete confirmation state — stores the project being deleted
  const [deletingProject, setDeletingProject] = useState(null);
  const [deleteLoading,   setDeleteLoading]   = useState(false);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    setCreating(true);
    try {
      const project = await createProject(name, desc);
      setShowCreateForm(false);
      setName(""); setDesc("");
      toast.success("Project created!");
      navigate(`/board/${project._id}`);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setCreating(false);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!deletingProject) return;
    setDeleteLoading(true);
    try {
      await deleteProject(deletingProject._id);
      toast.success(`"${deletingProject.name}" deleted`);
      setDeletingProject(null);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setDeleteLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-950">
      <Sidebar projects={projects} />

      <main className="flex-1 px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-white text-2xl font-semibold">Dashboard</h1>
            <p className="text-gray-500 text-sm mt-1">
              {projects.length} project{projects.length !== 1 ? "s" : ""}
            </p>
          </div>
          <button
            onClick={() => setShowCreateForm(true)}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500
                       text-white text-sm rounded-lg transition"
          >
            + New project
          </button>
        </div>

        {/* Create form */}
        {showCreateForm && (
          <div className="bg-gray-900 border border-gray-800 rounded-2xl
                          p-6 mb-6">
            <h3 className="text-white font-medium mb-4">New project</h3>
            <form onSubmit={handleCreate} className="flex flex-col gap-3">
              <input
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="Project name"
                required
                autoFocus
                className="bg-gray-800 border border-gray-700 text-white
                           rounded-lg px-4 py-3 text-sm focus:outline-none
                           focus:border-indigo-500"
              />
              <input
                value={desc}
                onChange={e => setDesc(e.target.value)}
                placeholder="Description (optional)"
                className="bg-gray-800 border border-gray-700 text-white
                           rounded-lg px-4 py-3 text-sm focus:outline-none
                           focus:border-indigo-500"
              />
              <div className="flex gap-3">
                <button
                  type="submit"
                  disabled={creating}
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500
                             disabled:opacity-40 text-white text-sm
                             rounded-lg transition"
                >
                  {creating ? "Creating..." : "Create"}
                </button>
                <button
                  type="button"
                  onClick={() => setShowCreateForm(false)}
                  className="px-4 py-2 bg-gray-800 text-gray-400 text-sm
                             rounded-lg hover:text-white transition"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Projects grid */}
        {loading ? (
          <p className="text-gray-500 text-sm">Loading projects...</p>
        ) : projects.length === 0 ? (
          <div className="text-center py-24">
            <p className="text-gray-500 text-sm mb-4">No projects yet</p>
            <button
              onClick={() => setShowCreateForm(true)}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500
                         text-white text-sm rounded-lg transition"
            >
              Create your first project
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {projects.map((p) => (
              <div key={p._id}>
                {/* Show delete confirmation in place of card */}
                {deletingProject?._id === p._id ? (
                  <DeleteConfirmCard
                    project={p}
                    onConfirm={handleDeleteConfirm}
                    onCancel={() => setDeletingProject(null)}
                    deleting={deleteLoading}
                  />
                ) : (
                  <div
                    onClick={() => navigate(`/board/${p._id}`)}
                    className="bg-gray-900 border border-gray-800
                               hover:border-gray-700 rounded-2xl p-6
                               cursor-pointer transition group"
                  >
                    {/* Card top row */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-8 h-8 bg-indigo-950 border
                                      border-indigo-900 rounded-lg flex
                                      items-center justify-center">
                        <div className="w-3 h-3 bg-indigo-500 rounded-full" />
                      </div>

                      {/* Three-dot menu */}
                      <ProjectMenu
                        project={p}
                        ownerId={p.ownerId}
                        userId={user?.id}
                        onEdit={() => setEditingProject(p)}
                        onDelete={() => setDeletingProject(p)}
                      />
                    </div>

                    <h3 className="text-white font-medium mb-1">{p.name}</h3>
                    <p className="text-gray-500 text-sm mb-4 line-clamp-2">
                      {p.description || "No description"}
                    </p>
                    <p className="text-xs text-gray-700">
                      {p.tasks?.length || 0} tasks
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Edit modal */}
      {editingProject && (
        <EditProjectModal
          project={editingProject}
          editProject={editProject}
          onClose={() => setEditingProject(null)}
        />
      )}
    </div>
  );
};

export default DashboardPage;