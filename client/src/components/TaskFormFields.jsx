import { Field, fieldClass } from "./ModalShell";

const PRIORITIES = ["low", "medium", "high", "critical"];

const STATUSES = [
  { value: "todo", label: "To do" },
  { value: "in-progress", label: "In progress" },
  { value: "review", label: "Review" },
  { value: "done", label: "Done" },
];

const TaskFormFields = ({
  form,
  onChange,
  members,
  fetching,
  membersError,
  disabled,
  prefix,
}) => {
  return (
    <div className="space-y-5">
      <Field
        htmlFor={`${prefix}-title`}
        label={
          <>
            Title <span className="text-danger">*</span>
          </>
        }
      >
        <input
          id={`${prefix}-title`}
          name="title"
          value={form.title}
          onChange={onChange}
          placeholder="What needs to be done?"
          required
          autoFocus
          disabled={disabled}
          className={fieldClass}
        />
      </Field>

      <Field
        label="Description"
        htmlFor={`${prefix}-description`}
      >
        <textarea
          id={`${prefix}-description`}
          name="description"
          value={form.description}
          onChange={onChange}
          placeholder="Add more details..."
          rows={3}
          disabled={disabled}
          className={`${fieldClass} resize-none`}
        />
      </Field>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label="Priority" htmlFor={`${prefix}-priority`}>
          <select
            id={`${prefix}-priority`}
            name="priority"
            value={form.priority}
            onChange={onChange}
            disabled={disabled}
            className={fieldClass}
          >
            {PRIORITIES.map((priority) => (
              <option key={priority} value={priority}>
                {priority.charAt(0).toUpperCase() +
                  priority.slice(1)}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Status" htmlFor={`${prefix}-status`}>
          <select
            id={`${prefix}-status`}
            name="status"
            value={form.status}
            onChange={onChange}
            disabled={disabled}
            className={fieldClass}
          >
            {STATUSES.map((status) => (
              <option key={status.value} value={status.value}>
                {status.label}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Assignee" htmlFor={`${prefix}-assignee`}>
          <select
            id={`${prefix}-assignee`}
            name="assignedTo"
            value={form.assignedTo}
            onChange={onChange}
            disabled={disabled || fetching || !!membersError}
            className={fieldClass}
          >
            <option value="">
              {fetching ? "Loading members..." : "Unassigned"}
            </option>

            {form.assignedTo &&
              !members.some(
                (member) => String(member.id) === String(form.assignedTo)
              ) && (
                <option value={form.assignedTo}>
                  Current assignee
                </option>
              )}

            {members.map((member) => (
              <option key={member.id} value={member.id}>
                {member.name}
              </option>
            ))}
          </select>

          {membersError && (
            <p className="text-xs text-warning mt-2">
              {membersError}
            </p>
          )}
        </Field>

        <Field label="Due date" htmlFor={`${prefix}-date`}>
          <input
            id={`${prefix}-date`}
            type="date"
            name="dueDate"
            value={form.dueDate}
            onChange={onChange}
            disabled={disabled}
            className={fieldClass}
          />
        </Field>
      </div>
    </div>
  );
};

export default TaskFormFields;