import {useSortable} from "@dnd-kit/sortable";
import {CSS} from "@dnd-kit/utilities";

const PRIORITY_STYLES = {
     low:      "bg-gray-800 text-gray-400",
     medium:   "bg-blue-950 text-blue-400",
     high:     "bg-amber-950 text-amber-400",
     critical: "bg-red-950 text-red-400",
};

const TaskCard = ({task})=>{
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging,
    } = useSortable({id:task._id});

    const style = {
        transform : CSS.Transform.toString(transform),
        transition,
        opacity:isDragging ? 0.4 : 1,  
    };

    return(
           <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className="bg-gray-900 border border-gray-800 hover:border-gray-700 rounded-xl p-4 cursor-grab active:cursor-grabbing"
    >
      {/* AI badge */}
      {task.isAiGenerated && (
        <div className="text-xs bg-indigo-950 text-indigo-400 border border-indigo-900 px-2 py-0.5 rounded-full inline-block mb-2">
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
              className="text-xs bg-gray-800 text-gray-400 px-2 py-0.5 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between mt-2">
        <span className={`text-xs px-2 py-0.5 rounded-full ${PRIORITY_STYLES[task.priority]}`}>
          {task.priority}
        </span>
        {task.difficultyRating && (
          <span className="text-xs text-gray-600">
            Difficulty {task.difficultyRating}/5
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
  );
};

export default TaskCard;
