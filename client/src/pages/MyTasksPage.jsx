import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import PageWrapper from "../components/PageWrapper";
import Sidebar from "../components/Sidebar";
import Spinner from "../components/Spinner";
import useMyTasks from "../hooks/useMyTasks";
import useProjects from "../hooks/useProjects";

const PRIORITY_COLORS = {
  low:      "bg-gray-800   text-gray-400",
  medium:   "bg-blue-950   text-blue-400",
  high:     "bg-amber-950  text-amber-400",
  critical: "bg-red-950    text-red-400",
};

const STATUS_COLORS = {
  "todo":        "bg-gray-800   text-gray-400",
  "in-progress": "bg-blue-950   text-blue-400",
  "review":      "bg-purple-950 text-purple-400",
  "done":        "bg-green-950  text-green-400",
};

const isOverdue = (task) => {
  if (!task.dueDate || task.status === "done") return false;
  return new Date(task.dueDate) < new Date();
};

const formatDate = (dateStr) => {
  const d = new Date(dateStr);
  const now = new Date();
  const diff = Math.floor((d - now) / (1000 * 60 * 60 * 24));
  if (diff < 0)  return `${Math.abs(diff)}d overdue`;
  if (diff === 0) return "Due today";
  if (diff === 1) return "Due tomorrow";
  return d.toLocaleDateString("en-GB", { day:"numeric", month:"short" });
};

// Single task row
const TaskRow = ({ task, onStatusChange, onNavigate }) => {
  const overdue = isOverdue(task);

  return (
    <motion.div
      layout
      initial={{ opacity:0, y:4 }}
      animate={{ opacity:1, y:0 }}
      exit={{    opacity:0, y:-4 }}
      className={`flex items-center gap-4 px-5 py-4 border-b
        border-gray-800 last:border-0 hover:bg-gray-800/40
        transition group ${overdue ? "bg-red-950/10" : ""}`}
    >
      {/* Status quick-change dot */}
      <button
        onClick={() => {
          const next = {
            "todo":"in-progress",
            "in-progress":"review",
            "review":"done",
            "done":"todo",
          }[task.status];
          onStatusChange(task._id, next);
        }}
        title="Click to advance status"
        className="flex-shrink-0"
      >
        <div className={`w-4 h-4 rounded-full border-2 transition
          ${task.status === "done"
            ? "bg-green-500 border-green-500"
            : "border-gray-600 hover:border-indigo-400"}`}
        />
      </button>

      {/* Task info */}
      <div className="flex-1 min-w-0">
        <p className={`text-sm font-medium truncate
          ${task.status === "done"
            ? "line-through text-gray-600"
            : "text-white"}`}>
          {task.title}
        </p>
        {/* Project name — click to go to board */}
        {task.projectId && (
          <button
            onClick={() => onNavigate(task.projectId._id)}
            className="text-xs text-gray-600 hover:text-indigo-400
                       transition mt-0.5 text-left"
          >
            {task.projectId.name} →
          </button>
        )}
      </div>

      {/* Priority badge */}
      <span className={`text-xs px-2 py-0.5 rounded-full flex-shrink-0
        ${PRIORITY_COLORS[task.priority]}`}>
        {task.priority}
      </span>

      {/* Status badge */}
      <span className={`text-xs px-2 py-0.5 rounded-full flex-shrink-0
        hidden sm:inline ${STATUS_COLORS[task.status]}`}>
        {task.status.replace("-"," ")}
      </span>

      {/* Due date */}
      {task.dueDate && (
        <span className={`text-xs flex-shrink-0 font-medium
          ${overdue ? "text-red-400" : "text-gray-500"}`}>
          {formatDate(task.dueDate)}
        </span>
      )}

      {/* AI badge */}
      {task.isAiGenerated && (
        <span className="text-xs bg-indigo-950 text-indigo-500
                         px-2 py-0.5 rounded-full flex-shrink-0
                         hidden lg:inline">
          AI
        </span>
      )}
    </motion.div>
  );
};

// Summary pill
const SummaryPill = ({ label, count, color, onClick, active }) => (
  <button
    onClick={onClick}
    className={`flex items-center gap-2 px-4 py-2.5 rounded-xl
      border transition text-sm font-medium
      ${active
        ? "bg-indigo-600 border-indigo-500 text-white"
        : "bg-gray-900 border-gray-800 text-gray-400 hover:border-gray-700"}`}
  >
    <span className={`text-lg font-bold ${active ? "text-white" : color}`}>
      {count}
    </span>
    <span>{label}</span>
  </button>
);

const MyTasksPage = () => {
  const navigate = useNavigate();
  const { projects } = useProjects();
  const {
    tasks, loading, error, counts,
    projects: taskProjects,
    statusFilter,   setStatusFilter,
    priorityFilter, setPriorityFilter,
    projectFilter,  setProjectFilter,
    updateStatus,
  } = useMyTasks();

  return (
    <PageWrapper>
      <div className="flex min-h-screen bg-gray-950">
        <Sidebar projects={projects} />

        <main className="flex-1 min-w-0">
          {/* Page header */}
          <div className="px-8 py-7 border-b border-gray-800">
            <h1 className="text-white text-2xl font-semibold">My Tasks</h1>
            <p className="text-gray-500 text-sm mt-1">
              All tasks assigned to you across every project
            </p>
          </div>

          <div className="px-8 py-6">

            {loading ? (
              <div className="flex justify-center py-24">
                <Spinner size="lg" text="Loading your tasks..." />
              </div>
            ) : error ? (
              <p className="text-red-400 text-sm">{error}</p>
            ) : (
              <>
                {/* Summary pills */}
                <div className="flex flex-wrap gap-3 mb-6">
                  <SummaryPill
                    label="Total"
                    count={counts.total}
                    color="text-white"
                    onClick={() => {
                      setStatusFilter("all");
                      setPriorityFilter("all");
                      setProjectFilter("all");
                    }}
                    active={
                      statusFilter==="all" &&
                      priorityFilter==="all" &&
                      projectFilter==="all"
                    }
                  />
                  {counts.overdue > 0 && (
                    <SummaryPill
                      label="Overdue"
                      count={counts.overdue}
                      color="text-red-400"
                      onClick={() => setStatusFilter("overdue")}
                      active={statusFilter==="overdue"}
                    />
                  )}
                  <SummaryPill
                    label="In progress"
                    count={counts.inProgress}
                    color="text-blue-400"
                    onClick={() => setStatusFilter("in-progress")}
                    active={statusFilter==="in-progress"}
                  />
                  {counts.dueSoon > 0 && (
                    <SummaryPill
                      label="Due soon"
                      count={counts.dueSoon}
                      color="text-amber-400"
                      onClick={() => setStatusFilter("dueSoon")}
                      active={statusFilter==="dueSoon"}
                    />
                  )}
                  <SummaryPill
                    label="Done"
                    count={counts.done}
                    color="text-green-400"
                    onClick={() => setStatusFilter("done")}
                    active={statusFilter==="done"}
                  />
                </div>

                {/* Filter bar */}
                <div className="flex flex-wrap gap-3 mb-6">
                  <select
                    value={statusFilter}
                    onChange={e => setStatusFilter(e.target.value)}
                    className="bg-gray-900 border border-gray-800 text-gray-300
                               rounded-lg px-3 py-2 text-sm focus:outline-none
                               focus:border-indigo-500"
                  >
                    <option value="all">All statuses</option>
                    <option value="todo">To do</option>
                    <option value="in-progress">In progress</option>
                    <option value="review">Review</option>
                    <option value="done">Done</option>
                  </select>

                  <select
                    value={priorityFilter}
                    onChange={e => setPriorityFilter(e.target.value)}
                    className="bg-gray-900 border border-gray-800 text-gray-300
                               rounded-lg px-3 py-2 text-sm focus:outline-none
                               focus:border-indigo-500"
                  >
                    <option value="all">All priorities</option>
                    <option value="critical">Critical</option>
                    <option value="high">High</option>
                    <option value="medium">Medium</option>
                    <option value="low">Low</option>
                  </select>

                  <select
                    value={projectFilter}
                    onChange={e => setProjectFilter(e.target.value)}
                    className="bg-gray-900 border border-gray-800 text-gray-300
                               rounded-lg px-3 py-2 text-sm focus:outline-none
                               focus:border-indigo-500"
                  >
                    <option value="all">All projects</option>
                    {taskProjects.map(p => (
                      <option key={p._id} value={p._id}>{p.name}</option>
                    ))}
                  </select>

                  {/* Clear filters */}
                  {(statusFilter!=="all" ||
                    priorityFilter!=="all" ||
                    projectFilter!=="all") && (
                    <button
                      onClick={() => {
                        setStatusFilter("all");
                        setPriorityFilter("all");
                        setProjectFilter("all");
                      }}
                      className="text-xs text-gray-500 hover:text-white
                                 px-3 py-2 rounded-lg border border-gray-800
                                 hover:border-gray-700 transition"
                    >
                      Clear filters
                    </button>
                  )}
                </div>

                {/* Task count */}
                <p className="text-xs text-gray-600 mb-3">
                  {tasks.length} task{tasks.length !== 1 ? "s" : ""}
                  {(statusFilter !== "all" ||
                    priorityFilter !== "all" ||
                    projectFilter !== "all") && " (filtered)"}
                </p>

                {/* Task list */}
                {tasks.length === 0 ? (
                  <div className="text-center py-24 border border-dashed
                                  border-gray-800 rounded-2xl">
                    <p className="text-gray-500 text-sm mb-1">
                      {statusFilter !== "all" ||
                       priorityFilter !== "all" ||
                       projectFilter !== "all"
                        ? "No tasks match your filters"
                        : "No tasks assigned to you yet"}
                    </p>
                    {statusFilter === "all" &&
                     priorityFilter === "all" &&
                     projectFilter === "all" && (
                      <p className="text-gray-700 text-xs">
                        Ask a project owner to assign tasks to you
                      </p>
                    )}
                  </div>
                ) : (
                  <div className="bg-gray-900 border border-gray-800
                                  rounded-2xl overflow-hidden">
                    {tasks.map(task => (
                      <TaskRow
                        key={task._id}
                        task={task}
                        onStatusChange={updateStatus}
                        onNavigate={(pid) => navigate(`/board/${pid}`)}
                      />
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        </main>
      </div>
    </PageWrapper>
  );
};

export default MyTasksPage;