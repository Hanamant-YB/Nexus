
import { useState } from "react";
import { ListPlus, Plus, Loader2 } from "lucide-react";
import toast from "react-hot-toast";

import ModalShell, {
  primaryButton,
  secondaryButton,
} from "./ModalShell";

import TaskFormFields from "./TaskFormFields";
import useProjectMembers from "../hooks/useProjectMembers";

const CreateTaskModal = ({ projectId, onClose, createTask }) => {
  const [form, setForm] = useState({
    title: "",
    description: "",
    priority: "medium",
    status: "todo",
    assignedTo: "",
    dueDate: "",
  });

  const [loading, setLoading] = useState(false);

  const { members, fetching, membersError } =
    useProjectMembers(projectId);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.title.trim() || loading) return;

    setLoading(true);

    try {
      await createTask({
        title: form.title.trim(),
        description: form.description.trim(),
        priority: form.priority,
        status: form.status,
        assignedTo: form.assignedTo || null,
        dueDate: form.dueDate || null,
      });

      toast.success("Task created successfully");
      onClose();
    } catch (err) {
      toast.error(err.message || "Failed to create task");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ModalShell
      title="Create task"
      subtitle="Add a new task to your project."
      icon={ListPlus}
      onClose={onClose}
      busy={loading}
      footer={
        <>
          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            className={secondaryButton}
          >
            Cancel
          </button>

          <button
            type="submit"
            form="create-task-form"
            disabled={loading || !form.title.trim()}
            className={primaryButton}
          >
            {loading ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                Creating...
              </>
            ) : (
              <>
                <Plus size={16} />
                Create task
              </>
            )}
          </button>
        </>
      }
    >
      <form id="create-task-form" onSubmit={handleSubmit}>
        <TaskFormFields
          form={form}
          onChange={handleChange}
          members={members}
          fetching={fetching}
          membersError={membersError}
          disabled={loading}
          prefix="create-task"
        />
      </form>
    </ModalShell>
  );
};

export default CreateTaskModal;
