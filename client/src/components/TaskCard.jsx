import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { motion } from "framer-motion";

const PRIORITY_STYLES = {
  low:      "bg-gray-800 text-gray-400",
  medium:   "bg-blue-950 text-blue-400",
  high:     "bg-amber-950 text-amber-400",
  critical: "bg-red-950 text-red-400",
};

// onClick is new — passed from BoardPage
const TaskCard = ({ task, onClick }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task._id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
  };
    return (
    <motion.div
      ref={setNodeRef}
      style={style}
      layout
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: isDragging ? 0.4 : 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.15 }}
      className="bg-gray-900 border border-gray-800 hover:border-gray-700
                 rounded-xl overflow-hidden group"
    >
      {/* Drag handle bar — ONLY this part drags */}
      <div
        {...attributes}
        {...listeners}
        className="h-1.5 bg-gray-800 group-hover:bg-gray-700
                   cursor-grab active:cursor-grabbing transition"
      />
 {/* Clickable content area — opens detail modal */}
      <div
        onClick={onClick}
        className="p-4 cursor-pointer"
      >
        {/* AI badge */}
        {task.isAiGenerated && (
          <div className="text-xs bg-indigo-950 text-indigo-400
                          border border-indigo-900 px-2 py-0.5
                          rounded-full inline-block mb-2">
            AI generated
          </div>
        )}

        {/* Title */}
        <p className="text-white text-sm font-medium mb-3 leading-snug">
          {task.title}
        </p>

        {/* AI Tags */}
        {task.aiTags?.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-3">
            {task.aiTags.map((tag) => (
              <span
                key={tag}
                className="text-xs bg-gray-800 text-gray-400
                           px-2 py-0.5 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

     {/* Footer */}
        <div className="flex items-center justify-between mt-2">
          <span className={`text-xs px-2 py-0.5 rounded-full
            ${PRIORITY_STYLES[task.priority]}`}>
            {task.priority}
          </span>
          {task.dueDate && (
            <span className="text-xs text-gray-600">
              {new Date(task.dueDate).toLocaleDateString("en-GB",{
                day:"numeric", month:"short"
              })}
            </span>
          )}
        </div>

        {/* Subtasks count */}
        {task.subTasks?.length > 0 && (
          <p className="text-xs text-gray-600 mt-2">
            {task.subTasks.length} sub-tasks
          </p>
        )}
      </div>
    </motion.div>
  );
};

export default TaskCard;
