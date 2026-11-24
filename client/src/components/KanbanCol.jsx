import { useDroppable } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import TaskCard from "./TaskCard";

const COL_STYLES = {
  "todo":        { dot: "bg-gray-500",   label: "To do" },
  "in-progress": { dot: "bg-blue-500",   label: "In progress" },
  "review":      { dot: "bg-amber-500",  label: "Review" },
  "done":        { dot: "bg-green-500",  label: "Done" },
};

const KanbanCol = ({ status, tasks,onTaskClick }) => {
  const { setNodeRef, isOver } = useDroppable({ id: status });
  const style = COL_STYLES[status];

  return (
    <div
      ref={setNodeRef}
      className={`flex flex-col min-h-96 rounded-xl p-3 transition ${
        isOver ? "bg-gray-800" : "bg-gray-900/50"
      }`}
    >
      {/* Column header */}
      <div className="flex items-center gap-2 mb-4 px-1">
        <div className={`w-2 h-2 rounded-full ${style.dot}`} />
        <span className="text-sm font-medium text-gray-300">{style.label}</span>
        <span className="ml-auto text-xs text-gray-600 bg-gray-800 px-2 py-0.5 rounded-full">
          {tasks.length}
        </span>
      </div>

      {/* Task cards */}
      <SortableContext
        items={tasks.map((t) => t._id)}
        strategy={verticalListSortingStrategy}
      >
        <div className="flex flex-col gap-3 flex-1">
          {tasks.map((task) => (
            <TaskCard key={task._id}
             task={task}       
             onClick={() => onTaskClick(task)}/>
          ))}
          {tasks.length === 0 && (
            <div className="flex-1 border-2 border-dashed border-gray-800 rounded-xl flex items-center justify-center">
              <p className="text-xs text-gray-700">Drop tasks here</p>
            </div>
          )}
        </div>
      </SortableContext>
    </div>
  );
};

export default KanbanCol;