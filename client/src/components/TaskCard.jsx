
import { useDraggable } from "@dnd-kit/core";
import {
  GripVertical,
  Sparkles,
  CalendarDays,
  ListChecks,
} from "lucide-react";

const PRIORITY_STYLES = {
  low: "bg-success/10 text-success",
  medium: "bg-info/10 text-info",
  high: "bg-warning/10 text-warning",
  critical: "bg-danger/10 text-danger",
};

export const TaskCardContent = ({
  task,
  onClick,
  dragHandle,
}) => {
  const priority = task.priority || "medium";

  return (
    <article className="bg-surface border border-border
                        hover:border-muted/50 rounded-xl
                        transition-colors overflow-hidden group">
      {/* Card header */}
      <div className="flex items-center justify-between gap-2 px-3 pt-3">
        <span
          className={`text-xs font-medium capitalize px-2 py-1
                      rounded-md ${
                        PRIORITY_STYLES[priority] ||
                        PRIORITY_STYLES.medium
                      }`}
        >
          {priority}
        </span>

        {dragHandle}
      </div>

      {/* Clickable content */}
      <button
        type="button"
        onClick={onClick}
        disabled={!onClick}
        className="block w-full text-left p-3
                   disabled:cursor-default"
      >
        <h3 className="text-sm font-medium text-foreground
                       leading-relaxed break-words">
          {task.title}
        </h3>

        {task.description && (
          <p className="text-xs text-muted mt-2 line-clamp-2">
            {task.description}
          </p>
        )}

        {task.isAiGenerated && (
          <div className="flex items-center gap-1.5
                          text-xs text-primary mt-3">
            <Sparkles size={13} />
            AI generated
          </div>
        )}

        {task.aiTags?.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-3">
            {task.aiTags.map((tag, index) => (
              <span
                key={`${tag}-${index}`}
                className="text-xs bg-surface-hover text-secondary
                           rounded-md px-2 py-1"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Footer */}
        {(task.dueDate || task.subTasks?.length > 0) && (
          <div className="flex flex-wrap items-center justify-between
                          gap-2 border-t border-border pt-3 mt-3">
            {task.dueDate && (
              <span className="flex items-center gap-1.5 text-xs text-muted">
                <CalendarDays size={13} />

                {new Date(task.dueDate).toLocaleDateString("en-GB", {
                  day: "numeric",
                  month: "short",
                })}
              </span>
            )}

            {task.subTasks?.length > 0 && (
              <span className="flex items-center gap-1.5 text-xs text-muted">
                <ListChecks size={14} />
                {task.subTasks.length} subtasks
              </span>
            )}
          </div>
        )}
      </button>
    </article>
  );
};

const TaskCard = ({ task, onClick }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    setActivatorNodeRef,
    isDragging,
  } = useDraggable({
    id: task._id,
  });

  return (
    <div
      ref={setNodeRef}
      className={isDragging ? "opacity-30" : "opacity-100"}
    >
      <TaskCardContent
        task={task}
        onClick={onClick}
        dragHandle={
          <button
            ref={setActivatorNodeRef}
            type="button"
            {...attributes}
            {...listeners}
            aria-label={`Drag ${task.title}`}
            className="p-1 rounded-md text-muted touch-none
                       hover:text-foreground hover:bg-surface-hover
                       cursor-grab active:cursor-grabbing"
          >
            <GripVertical size={18} />
          </button>
        }
      />
    </div>
  );
};

export default TaskCard;
