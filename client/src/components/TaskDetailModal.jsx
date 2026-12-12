
import { useState } from "react";
import {
  ClipboardList,
  Sparkles,
  Trash2,
  Loader2,
  Check,
  AlertTriangle,
  ListChecks,
} from "lucide-react";
import toast from "react-hot-toast";

import ModalShell, {
  primaryButton,
  secondaryButton,
} from "./ModalShell";

import TaskFormFields from "./TaskFormFields";
import useProjectMembers from "../hooks/useProjectMembers";

const TaskDetailModal = ({
  task,
  projectId,
  onClose,
  onDelete,
  editTask,
}) => {
  const [form, setForm] = useState({
    title: task.title || "",
    description: task.description || "",
    priority: task.priority || "medium",
    status: task.status || "todo",
    assignedTo:
      task.assignedTo?._id || task.assignedTo || "",
    dueDate: task.dueDate
      ? new Date(task.dueDate).toISOString().split("T")[0]
      : "",
  });

  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [confirmDel, setConfirmDel] = useState(false);
  const [isDirty, setIsDirty] = useState(false);

  const { members, fetching, membersError } =
    useProjectMembers(projectId);

  const busy = saving || deleting;

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setIsDirty(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();

    if (busy || !isDirty || confirmDel) return;

    if (!form.title.trim()) {
      toast.error("Title cannot be empty");
      return;
    }

    setSaving(true);

    try {
      await editTask(task._id, {
        title: form.title.trim(),
        description: form.description.trim(),
        priority: form.priority,
        status: form.status,
        assignedTo: form.assignedTo || null,
        dueDate: form.dueDate || null,
      });

      toast.success("Task updated successfully");
      setIsDirty(false);
    } catch (err) {
      toast.error(err.message || "Failed to update task");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (busy || !confirmDel) return;

    setDeleting(true);

    try {
      await onDelete(task._id);

      toast.success("Task deleted successfully");
      onClose();
    } catch (err) {
      toast.error(err.message || "Failed to delete task");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <ModalShell
      title="Task details"
      subtitle="View and manage task information."
      icon={ClipboardList}
      onClose={onClose}
      busy={busy}
      wide
      footer={
        <>
          {isDirty && (
            <span className="mr-auto text-xs text-warning">
              Unsaved changes
            </span>
          )}

          <button
            type="button"
            onClick={onClose}
            disabled={busy}
            className={secondaryButton}
          >
            Close
          </button>

          <button
            type="submit"
            form="edit-task-form"
            disabled={
              busy ||
              !isDirty ||
              !form.title.trim() ||
              confirmDel
            }
            className={primaryButton}
          >
            {saving ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <Check size={16} />
                Save changes
              </>
            )}
          </button>
        </>
      }
    >
      <div className="space-y-6">
        <form id="edit-task-form" onSubmit={handleSave}>
          <TaskFormFields
            form={form}
            onChange={handleChange}
            members={members}
            fetching={fetching}
            membersError={membersError}
            disabled={busy || confirmDel}
            prefix="edit-task"
          />
        </form>

        {/* AI analysis */}
        {task.isAiGenerated && (
          <section className="bg-primary/5 border border-primary/20
                              rounded-xl p-4 space-y-4">
            <div className="flex items-center gap-2 text-primary">
              <Sparkles size={17} />
              <h3 className="text-sm font-semibold">
                AI analysis
              </h3>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm text-secondary">
                Difficulty
              </span>

              <span className="text-sm font-medium text-foreground">
                {task.difficultyRating != null
                  ? `${task.difficultyRating}/5`
                  : "Unavailable"}
              </span>
            </div>

            {task.aiTags?.length > 0 && (
              <div>
                <p className="text-xs text-muted mb-2">
                  Suggested tags
                </p>

                <div className="flex flex-wrap gap-2">
                  {task.aiTags.map((tag, index) => (
                    <span
                      key={`${tag}-${index}`}
                      className="text-xs bg-primary/10 text-primary
                                 rounded-md px-2 py-1"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </section>
        )}

        {/* Subtasks */}
        {task.subTasks?.length > 0 && (
          <section>
            <div className="flex items-center gap-2 mb-3">
              <ListChecks size={17} className="text-muted" />

              <h3 className="text-sm font-semibold text-foreground">
                Subtasks ({task.subTasks.length})
              </h3>
            </div>

            <div className="space-y-2">
              {task.subTasks.map((subTask, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 bg-background
                             border border-border rounded-lg p-3"
                >
                  <span className="text-xs text-muted mt-0.5">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <p className="text-sm text-secondary break-words">
                    {subTask}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Metadata */}
        <div className="flex flex-wrap gap-3 text-xs text-muted
                        border-t border-border pt-4">
          {task.createdAt && (
            <span>
              Created{" "}
              {new Date(task.createdAt).toLocaleDateString("en-IN", {
                day: "numeric",
                month: "short",
                year: "numeric",
              })}
            </span>
          )}

          {task.createdBy?.name && (
            <span>by {task.createdBy.name}</span>
          )}
        </div>

        {/* Delete section */}
        <section className="border-t border-border pt-4">
          {!confirmDel ? (
            <button
              type="button"
              disabled={busy}
              onClick={() => setConfirmDel(true)}
              className="flex items-center gap-2 text-sm text-danger
                         hover:bg-danger/10 rounded-lg px-3 py-2
                         transition disabled:opacity-50"
            >
              <Trash2 size={16} />
              Delete task
            </button>
          ) : (
            <div className="bg-danger/5 border border-danger/20
                            rounded-xl p-4 space-y-3">
              <div className="flex items-center gap-2 text-danger">
                <AlertTriangle size={18} />
                <h3 className="text-sm font-medium">
                  Delete this task?
                </h3>
              </div>

              <p className="text-xs text-secondary leading-relaxed">
                This task will be permanently removed.
                This action cannot be undone.
              </p>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => setConfirmDel(false)}
                  className={secondaryButton}
                >
                  Cancel
                </button>

                <button
                  type="button"
                  disabled={busy}
                  onClick={handleDelete}
                  className="flex items-center gap-2 px-4 py-2.5
                             bg-red-600 hover:bg-red-700 rounded-lg
                             text-sm text-white disabled:opacity-50"
                >
                  {deleting ? (
                    <Loader2 size={16} className="animate-spin" />
                  ) : (
                    <Trash2 size={16} />
                  )}

                  {deleting ? "Deleting..." : "Delete task"}
                </button>
              </div>
            </div>
          )}
        </section>
      </div>
    </ModalShell>
  );
};

export default TaskDetailModal;
