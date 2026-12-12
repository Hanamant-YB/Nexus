import { useState } from "react";
import { motion } from "framer-motion";
import { X, FolderPlus, Loader2 } from "lucide-react";
import toast from "react-hot-toast";

const CreateProjectModal = ({ createProject, onClose, onCreated }) => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [creating, setCreating] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name.trim() || creating) return;

    setCreating(true);

    try {
      const project = await createProject(
        name.trim(),
        description.trim()
      );

      toast.success("Project created successfully");
      onCreated(project);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setCreating(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center
                 justify-center bg-black/60 backdrop-blur-sm p-4"
      onClick={() => !creating && onClose()}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="create-project-title"
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 12 }}
        transition={{ duration: 0.2 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg bg-surface border
                   border-border rounded-2xl shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-start justify-between
                        p-6 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-primary/10
                            flex items-center justify-center">
              <FolderPlus size={22} className="text-primary" />
            </div>

            <div>
              <h2
                id="create-project-title"
                className="text-lg font-semibold text-foreground"
              >
                Create project
              </h2>

              <p className="text-sm text-muted mt-1">
                Start organizing your next idea.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={creating}
            aria-label="Close modal"
            className="p-2 rounded-lg text-muted
                       hover:text-foreground hover:bg-surface-hover
                       transition-colors disabled:opacity-50"
          >
            <X size={20} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <div className="p-6 space-y-5">

            {/* Project name */}
            <div>
              <label
                htmlFor="project-name"
                className="block text-sm font-medium
                           text-foreground mb-2"
              >
                Project name
                <span className="text-danger ml-1">*</span>
              </label>

              <input
                id="project-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Product development"
                required
                autoFocus
                disabled={creating}
                className="w-full bg-background border border-border
                           rounded-lg px-4 py-3 text-sm text-foreground
                           placeholder:text-muted outline-none
                           focus:border-primary focus:ring-2
                           focus:ring-primary/10 transition"
              />
            </div>

            {/* Description */}
            <div>
              <label
                htmlFor="project-description"
                className="block text-sm font-medium
                           text-foreground mb-2"
              >
                Description
                <span className="text-muted font-normal ml-2">
                  Optional
                </span>
              </label>

              <textarea
                id="project-description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="What is this project about?"
                rows={4}
                disabled={creating}
                className="w-full bg-background border border-border
                           rounded-lg px-4 py-3 text-sm text-foreground
                           placeholder:text-muted outline-none
                           focus:border-primary focus:ring-2
                           focus:ring-primary/10 resize-none transition"
              />
            </div>

          </div>

          {/* Footer */}
          <div className="flex items-center justify-end gap-3
                          px-6 py-4 border-t border-border">

            <button
              type="button"
              onClick={onClose}
              disabled={creating}
              className="px-4 py-2.5 rounded-lg text-sm
                         font-medium text-secondary border border-border
                         hover:bg-surface-hover transition
                         disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={creating || !name.trim()}
              className="flex items-center justify-center gap-2
                         px-4 py-2.5 rounded-lg bg-primary
                         hover:bg-primary-hover text-white
                         text-sm font-medium transition
                         disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {creating ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Creating...
                </>
              ) : (
                <>
                  <FolderPlus size={16} />
                  Create project
                </>
              )}
            </button>

          </div>
        </form>
      </motion.div>
    </motion.div>
  );
};

export default CreateProjectModal;