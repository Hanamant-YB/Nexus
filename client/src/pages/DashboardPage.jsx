import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Layers,
  ShieldCheck,
  FolderInput,
  Users,
  Plus,
  Search,
  Folder,
  MoreHorizontal,
  Pencil,
  Trash2,
  ArrowUpRight,
  AlertTriangle,
  FolderPlus,
  Loader2,
  AlertCircle,
} from "lucide-react";
import toast from "react-hot-toast";

import Sidebar from "../components/Sidebar";
import CreateProjectModal from "../components/CreateProjectModal";
import EditProjectModal from "../components/EditProjectModal";
import useProjects from "../hooks/useProjects";
import useAuthStore from "../store/authStore";

const projectColors = [
  "text-violet-400 bg-violet-500/10",
  "text-blue-400 bg-blue-500/10",
  "text-emerald-400 bg-emerald-500/10",
  "text-amber-400 bg-amber-500/10",
  "text-pink-400 bg-pink-500/10",
];

// Check project ownership
const isProjectOwner = (project, userId) => {
  return Boolean(userId && project.ownerId) &&
    String(project.ownerId) === String(userId);
};

// Format project date
const formatDate = (date) => {
  if (!date) return "Unknown";

  return new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

// Statistics card
const StatCard = ({ label, value, icon: Icon, color }) => (
  <div className="bg-surface border border-border rounded-xl p-5">
    <div className={`w-10 h-10 rounded-lg flex items-center
                     justify-center mb-4 ${color}`}>
      <Icon size={20} strokeWidth={1.8} />
    </div>

    <h3 className="text-3xl font-semibold text-foreground">
      {value}
    </h3>

    <p className="text-sm text-secondary mt-1">{label}</p>
  </div>
);

// Project action menu
const ProjectMenu = ({ onEdit, onDelete }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handler);

    return () => {
      document.removeEventListener("mousedown", handler);
    };
  }, []);

  return (
    <div
      ref={ref}
      className="relative"
      onClick={(e) => e.stopPropagation()}
    >
      <button
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Project actions"
        aria-expanded={open}
        className="p-2 rounded-lg text-muted
                   hover:text-foreground hover:bg-surface-hover
                   transition-colors"
      >
        <MoreHorizontal size={20} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -5, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -5, scale: 0.96 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 top-10 z-20
                       min-w-44 bg-surface border border-border
                       rounded-xl shadow-xl p-1.5"
          >
            <button
              onClick={() => {
                setOpen(false);
                onEdit();
              }}
              className="flex items-center gap-3 w-full
                         px-3 py-2.5 rounded-lg text-sm
                         text-secondary hover:text-foreground
                         hover:bg-surface-hover transition"
            >
              <Pencil size={15} />
              Edit project
            </button>

            <button
              onClick={() => {
                setOpen(false);
                onDelete();
              }}
              className="flex items-center gap-3 w-full
                         px-3 py-2.5 rounded-lg text-sm
                         text-danger hover:bg-danger/10 transition"
            >
              <Trash2 size={15} />
              Delete project
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// Individual project card
const ProjectCard = ({
  project,
  index,
  isOwner,
  onOpen,
  onEdit,
  onDelete,
}) => {
  const color = projectColors[index % projectColors.length];

  return (
    <div
      className="relative flex flex-col h-full bg-surface
                 border border-border rounded-xl p-5
                 hover:border-zinc-600 transition-colors group"
    >
      {/* Card header */}
      <div className="flex items-start justify-between mb-5">
        <div className={`w-11 h-11 rounded-xl flex
                         items-center justify-center ${color}`}>
          <Folder size={22} strokeWidth={1.8} />
        </div>

        {isOwner && (
          <ProjectMenu onEdit={onEdit} onDelete={onDelete} />
        )}
      </div>

      {/* Project information */}
      <button onClick={onOpen} className="text-left">
        <h3 className="text-base font-semibold text-foreground
                       truncate hover:text-violet-300 transition">
          {project.name}
        </h3>
      </button>

      <p className="text-sm text-secondary mt-2 mb-5
                    line-clamp-2 min-h-10">
        {project.description || "No description provided"}
      </p>

      {/* Role and members */}
      <div className="flex items-center justify-between gap-2 mb-5">
        <span
          className={`inline-flex items-center gap-1.5
                      px-2.5 py-1 rounded-md text-xs font-medium ${
            isOwner
              ? "bg-primary/10 text-violet-300"
              : "bg-blue-500/10 text-blue-400"
          }`}
        >
          {isOwner ? (
            <ShieldCheck size={13} />
          ) : (
            <Users size={13} />
          )}

          {isOwner ? "Owner" : "Member"}
        </span>

        <div className="flex items-center gap-1.5 text-muted text-xs">
          <Users size={15} />

          {project.members?.length ?? 0}{" "}
          {project.members?.length === 1 ? "member" : "members"}
        </div>
      </div>

      {/* Card footer */}
      <div className="mt-auto pt-4 border-t border-border
                      flex items-center justify-between gap-2">
        <p className="text-xs text-muted">
          Updated {formatDate(project.updatedAt)}
        </p>

        <button
          onClick={onOpen}
          aria-label={`Open ${project.name}`}
          className="p-1.5 rounded-md text-secondary
                     hover:bg-primary/10 hover:text-primary transition"
        >
          <ArrowUpRight size={18} />
        </button>
      </div>
    </div>
  );
};

// Delete confirmation modal
const DeleteProjectModal = ({
  project,
  deleting,
  onConfirm,
  onCancel,
}) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    onClick={() => !deleting && onCancel()}
    className="fixed inset-0 z-50 flex items-center
               justify-center bg-black/60 backdrop-blur-sm p-4"
  >
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-project-title"
      initial={{ scale: 0.96, y: 10 }}
      animate={{ scale: 1, y: 0 }}
      exit={{ scale: 0.96, y: 10 }}
      onClick={(e) => e.stopPropagation()}
      className="w-full max-w-md bg-surface border
                 border-border rounded-2xl p-6 shadow-2xl"
    >
      <div className="w-12 h-12 rounded-xl bg-danger/10
                      flex items-center justify-center mb-5">
        <AlertTriangle size={24} className="text-danger" />
      </div>

      <h2
        id="delete-project-title"
        className="text-lg font-semibold text-foreground"
      >
        Delete project?
      </h2>

      <p className="text-sm text-secondary mt-3 leading-relaxed">
        You are about to delete{" "}
        <span className="text-foreground font-medium">
          "{project.name}"
        </span>{" "}
        and all its tasks. This action cannot be undone.
      </p>

      <div className="flex justify-end gap-3 mt-7">
        <button
          onClick={onCancel}
          disabled={deleting}
          className="px-4 py-2.5 rounded-lg border border-border
                     text-sm text-secondary hover:bg-surface-hover
                     disabled:opacity-50 transition"
        >
          Cancel
        </button>

        <button
          onClick={onConfirm}
          disabled={deleting}
          className="flex items-center gap-2 px-4 py-2.5
                     rounded-lg bg-red-600 hover:bg-red-500
                     text-white text-sm font-medium
                     disabled:opacity-50 transition"
        >
          {deleting ? (
            <Loader2 size={16} className="animate-spin" />
          ) : (
            <Trash2 size={16} />
          )}

          {deleting ? "Deleting..." : "Delete project"}
        </button>
      </div>
    </motion.div>
  </motion.div>
);

// Loading skeleton
const ProjectSkeleton = () => (
  <div className="bg-surface border border-border rounded-xl
                  p-5 animate-pulse space-y-5">
    <div className="w-11 h-11 rounded-xl bg-surface-hover" />
    <div className="h-4 w-2/3 rounded bg-surface-hover" />
    <div className="h-3 w-full rounded bg-surface-hover" />
    <div className="h-3 w-1/2 rounded bg-surface-hover" />
    <div className="border-t border-border pt-4">
      <div className="h-3 w-1/3 rounded bg-surface-hover" />
    </div>
  </div>
);

// Main dashboard
const DashboardPage = () => {
  const navigate = useNavigate();
  const { user } = useAuthStore();

  const {
    projects,
    loading,
    error,
    createProject,
    editProject,
    deleteProject,
  } = useProjects();

  const [search, setSearch] = useState("");
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [deletingProject, setDeletingProject] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  // Derived statistics
  const totalProjects = projects.length;

  const ownedProjects = projects.filter((project) =>
    isProjectOwner(project, user?.id)
  ).length;

  const joinedProjects = totalProjects - ownedProjects;

  const collaborators = new Set(
    projects
      .flatMap((project) => project.members || [])
      .map((member) => String(member.userId))
      .filter((id) => id !== String(user?.id))
  ).size;

  const stats = [
    {
      label: "Total projects",
      value: totalProjects,
      icon: Layers,
      color: "bg-violet-500/10 text-violet-400",
    },
    {
      label: "Owned projects",
      value: ownedProjects,
      icon: ShieldCheck,
      color: "bg-blue-500/10 text-blue-400",
    },
    {
      label: "Joined projects",
      value: joinedProjects,
      icon: FolderInput,
      color: "bg-amber-500/10 text-amber-400",
    },
    {
      label: "Collaborators",
      value: collaborators,
      icon: Users,
      color: "bg-emerald-500/10 text-emerald-400",
    },
  ];

  // Filter projects by name or description
  const searchTerm = search.trim().toLowerCase();

  const filteredProjects = projects.filter((project) =>
    project.name.toLowerCase().includes(searchTerm) ||
    (project.description || "").toLowerCase().includes(searchTerm)
  );

  // Handle successful project creation
  const handleProjectCreated = (project) => {
    setShowCreateForm(false);
    navigate(`/board/${project._id}`);
  };

  // Handle project deletion
  const handleDeleteConfirm = async () => {
    if (!deletingProject || deleteLoading) return;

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
    <div className="flex min-h-screen bg-background">
      <Sidebar projects={projects} />

      <main className="flex-1 min-w-0 px-6 lg:px-8 py-8">
        <div className="max-w-7xl mx-auto">

          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm
                          text-muted mb-8">
            <span>Workspace</span>
            <span>/</span>
            <span className="text-foreground">Overview</span>
          </div>

          {/* Welcome header */}
          <div className="flex flex-wrap items-center
                          justify-between gap-4 mb-8">
            <div>
              <h1 className="text-2xl lg:text-3xl
                             font-semibold tracking-tight text-foreground">
                Welcome back, {user?.name?.split(" ")[0] || "User"}
              </h1>

              <p className="text-sm text-secondary mt-2">
                Here's what's happening in your workspace.
              </p>
            </div>

            <button
              onClick={() => setShowCreateForm(true)}
              className="flex items-center gap-2 px-4 py-2.5
                         bg-primary hover:bg-primary-hover rounded-lg
                         text-white text-sm font-medium transition"
            >
              <Plus size={18} />
              New project
            </button>
          </div>

          {/* Workspace statistics */}
          <div className="grid grid-cols-2 xl:grid-cols-4
                          gap-4 mb-10">
            {stats.map((stat) => (
              <StatCard
                key={stat.label}
                {...stat}
                value={loading || error ? "—" : stat.value}
              />
            ))}
          </div>

          {/* Projects section header */}
          <div className="flex flex-wrap items-center
                          justify-between gap-4 mb-6">
            <div>
              <h2 className="text-xl font-semibold text-foreground">
                Your projects
              </h2>

              <p className="text-sm text-muted mt-1">
                Manage and organize your projects.
              </p>
            </div>

            {/* Search */}
            <div className="relative w-full sm:w-64">
              <Search
                size={17}
                className="absolute left-3 top-1/2
                           -translate-y-1/2 text-muted"
              />

              <input
                type="search"
                aria-label="Search projects"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search projects..."
                className="w-full bg-surface border border-border
                           rounded-lg pl-10 pr-4 py-2.5 text-sm
                           text-foreground placeholder:text-muted
                           outline-none focus:border-primary transition"
              />
            </div>
          </div>

          {/* Loading, error and project states */}
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2
                            xl:grid-cols-3 gap-4">
              {[1, 2, 3].map((item) => (
                <ProjectSkeleton key={item} />
              ))}
            </div>
          ) : error ? (
            <div className="flex flex-col items-center
                            justify-center py-20 border border-border
                            rounded-xl bg-surface">
              <AlertCircle size={36} className="text-danger mb-4" />

              <h3 className="font-medium text-foreground">
                Unable to load projects
              </h3>

              <p className="text-sm text-secondary mt-2">
                {error}
              </p>

              <button
                onClick={() => window.location.reload()}
                className="mt-5 px-4 py-2 rounded-lg
                           bg-surface-hover text-sm text-foreground"
              >
                Try again
              </button>
            </div>
          ) : projects.length === 0 ? (
            <div className="flex flex-col items-center
                            justify-center text-center py-20
                            border border-dashed border-border rounded-xl">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl
                              flex items-center justify-center mb-5">
                <FolderPlus size={30} className="text-primary" />
              </div>

              <h3 className="text-lg font-semibold text-foreground">
                Create your first project
              </h3>

              <p className="text-sm text-secondary mt-2">
                Organize your ideas and start collaborating.
              </p>

              <button
                onClick={() => setShowCreateForm(true)}
                className="flex items-center gap-2 mt-6 px-4 py-2.5
                           rounded-lg bg-primary hover:bg-primary-hover
                           text-white text-sm transition"
              >
                <Plus size={17} />
                Create project
              </button>
            </div>
          ) : filteredProjects.length === 0 ? (
            <div className="text-center py-20">
              <Search size={32} className="mx-auto text-muted mb-4" />

              <h3 className="text-foreground font-medium">
                No matching projects
              </h3>

              <p className="text-sm text-secondary mt-2">
                Try searching with a different keyword.
              </p>

              <button
                onClick={() => setSearch("")}
                className="text-sm text-violet-400 mt-4"
              >
                Clear search
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2
                            xl:grid-cols-3 gap-4">
              {filteredProjects.map((project) => (
                <ProjectCard
                  key={project._id}
                  project={project}
                  index={projects.findIndex(
                    (p) => p._id === project._id
                  )}
                  isOwner={isProjectOwner(project, user?.id)}
                  onOpen={() => navigate(`/board/${project._id}`)}
                  onEdit={() => setEditingProject(project)}
                  onDelete={() => setDeletingProject(project)}
                />
              ))}

              {!searchTerm && (
                <button
                  onClick={() => setShowCreateForm(true)}
                  className="min-h-64 flex flex-col items-center
                             justify-center border border-dashed
                             border-zinc-700 rounded-xl
                             hover:border-primary/50 hover:bg-primary/5
                             transition-colors group"
                >
                  <div className="w-12 h-12 rounded-xl bg-surface
                                  flex items-center justify-center mb-4
                                  group-hover:bg-primary/10 transition">
                    <Plus
                      size={24}
                      className="text-muted group-hover:text-primary"
                    />
                  </div>

                  <h3 className="text-sm font-medium text-foreground">
                    Create new project
                  </h3>

                  <p className="text-xs text-muted mt-2">
                    Start organizing your next idea
                  </p>
                </button>
              )}
            </div>
          )}
        </div>
      </main>

      {/* Create modal */}
      <AnimatePresence>
        {showCreateForm && (
          <CreateProjectModal
            createProject={createProject}
            onClose={() => setShowCreateForm(false)}
            onCreated={handleProjectCreated}
          />
        )}
      </AnimatePresence>

      {/* Existing edit modal */}
      {editingProject && (
        <EditProjectModal
          project={editingProject}
          editProject={editProject}
          onClose={() => setEditingProject(null)}
        />
      )}

      {/* Delete modal */}
      <AnimatePresence>
        {deletingProject && (
          <DeleteProjectModal
            project={deletingProject}
            deleting={deleteLoading}
            onConfirm={handleDeleteConfirm}
            onCancel={() => setDeletingProject(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default DashboardPage;