
import { useDroppable } from "@dnd-kit/core";
import { Inbox } from "lucide-react";
import TaskCard from "./TaskCard";

const COL_STYLES = {
  todo: {
    dot: "bg-muted",
    label: "To do",
  },
  "in-progress": {
    dot: "bg-info",
    label: "In progress",
  },
  review: {
    dot: "bg-warning",
    label: "Review",
  },
  done: {
    dot: "bg-success",
    label: "Done",
  },
};

const KanbanCol = ({ status, tasks, onTaskClick }) => {
  const { setNodeRef, isOver } = useDroppable({
    id: status,
  });

  const style = COL_STYLES[status];

  return (
    <section
      ref={setNodeRef}
      className={`flex flex-col min-h-120 rounded-xl p-3
                  border transition-colors ${
                    isOver
                      ? "bg-primary/5 border-primary/50"
                      : "bg-sidebar border-border"
                  }`}
    >
      {/* Column header */}
      <div className="flex items-center gap-2.5 px-1 py-2 mb-3">
        <div className={`w-2 h-2 rounded-full ${style.dot}`} />

        <h2 className="text-sm font-semibold text-foreground">
          {style.label}
        </h2>

        <span className="ml-auto text-xs text-muted
                         bg-surface-hover rounded-md px-2 py-0.5">
          {tasks.length}
        </span>
      </div>

      {/* Tasks */}
      <div className="flex flex-col gap-3 flex-1">
        {tasks.map((task) => (
          <TaskCard
            key={task._id}
            task={task}
            onClick={() => onTaskClick(task)}
          />
        ))}

        {tasks.length === 0 && (
          <div className="flex flex-col items-center justify-center
                          min-h-36 border border-dashed border-border
                          rounded-xl gap-2 text-muted">
            <Inbox size={23} strokeWidth={1.5} />

            <p className="text-xs font-medium">
              No tasks yet
            </p>

            <p className="text-xs">
              Drop tasks here
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default KanbanCol;
