import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ListTodo,
  Clock3,
  CircleCheck,
  AlertCircle,
  CalendarClock,
  CalendarDays,
  Circle,
  ArrowUpRight,
  Sparkles,
  SlidersHorizontal,
  Inbox,
  Loader2,
  X,
} from "lucide-react";
import toast from "react-hot-toast";

import PageWrapper from "../components/PageWrapper";
import Sidebar from "../components/Sidebar";
import useMyTasks from "../hooks/useMyTasks";
import useProjects from "../hooks/useProjects";
import {
  isOverdue,
  formatDueDate,
} from "../utils/taskDates";

const PRIORITY_STYLES = {
  low: "bg-success/10 text-success",
  medium: "bg-info/10 text-info",
  high: "bg-warning/10 text-warning",
  critical: "bg-danger/10 text-danger",
};

const STATUS_STYLES = {
  todo: "bg-surface-hover text-secondary",
  "in-progress": "bg-info/10 text-info",
  review: "bg-primary/10 text-primary",
  done: "bg-success/10 text-success",
};

const STATUS_LABELS = {
  todo: "To do",
  "in-progress": "In progress",
  review: "Review",
  done: "Done",
};

const NEXT_STATUS = {
  todo: "in-progress",
  "in-progress": "review",
  review: "done",
  done: "todo",
};

const selectClass =
  "bg-background border border-border rounded-lg " +
  "px-3 py-2.5 text-sm text-secondary outline-none " +
  "focus:border-primary transition";

const SummaryCard = ({
  label,
  count,
  icon: Icon,
  color,
  active,
  onClick,
}) => (
  <button
    type="button"
    onClick={onClick}
    aria-pressed={active}
    className={`text-left p-4 rounded-xl border transition
      ${
        active
          ? "bg-primary/5 border-primary/60"
          : "bg-surface border-border hover:border-primary/30"
      }`}
  >
    <div className="flex items-center justify-between mb-4">
      <div
        className={`w-9 h-9 rounded-lg flex items-center
          justify-center bg-background ${color}`}
      >
        <Icon size={18} />
      </div>

      {active && (
        <span className="w-2 h-2 rounded-full bg-primary" />
      )}
    </div>

    <p className="text-2xl font-semibold text-foreground">
      {count}
    </p>

    <p className="text-xs text-muted mt-1">
      {label}
    </p>
  </button>
);

const TaskRow = ({
  task,
  onStatusChange,
  onNavigate,
}) => {
  const [updating, setUpdating] = useState(false);

  const overdue = isOverdue(task);
  const completed = task.status === "done";
  const nextStatus = NEXT_STATUS[task.status];

  const handleStatusChange = async () => {
    if (updating || !nextStatus) return;

    setUpdating(true);

    try {
      await onStatusChange(task._id, nextStatus);
      toast.success("Task status updated");
    } catch (err) {
      toast.error(err.message);
    } finally {
      setUpdating(false);
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -4 }}
      className={`grid grid-cols-[auto_minmax(0,1fr)]
        xl:grid-cols-[auto_minmax(0,1fr)_100px_115px_130px]
        items-center gap-x-4 gap-y-3 px-5 py-4
        border-b border-border last:border-0
        hover:bg-surface-hover/40 transition
        ${overdue ? "bg-danger/5" : ""}`}
    >
      {/* Status quick action */}
      <button
        type="button"
        disabled={updating || !nextStatus}
        onClick={handleStatusChange}
        title={`Move to ${STATUS_LABELS[nextStatus] || "next status"}`}
        aria-label={`Change status of ${task.title}`}
        className="flex items-center justify-center
          w-7 h-7 rounded-lg hover:bg-surface-hover
          transition disabled:opacity-50"
      >
        {updating ? (
          <Loader2
            size={18}
            className="animate-spin text-primary"
          />
        ) : completed ? (
          <CircleCheck
            size={19}
            className="text-success"
          />
        ) : (
          <Circle
            size={19}
            className="text-muted hover:text-primary"
          />
        )}
      </button>

      {/* Task information */}
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <p
            className={`text-sm font-medium truncate
              ${
                completed
                  ? "line-through text-muted"
                  : "text-foreground"
              }`}
          >
            {task.title}
          </p>

          {task.isAiGenerated && (
            <span
              title="AI-generated task"
              className="text-primary shrink-0"
            >
              <Sparkles size={14} />
            </span>
          )}
        </div>

        {task.projectId?._id && (
          <button
            type="button"
            onClick={() => onNavigate(task.projectId._id)}
            className="inline-flex items-center gap-1
              text-xs text-muted hover:text-primary
              transition mt-1"
          >
            {task.projectId.name}
            <ArrowUpRight size={12} />
          </button>
        )}
      </div>

      {/* Priority */}
      <div className="col-start-2 xl:col-start-auto">
        <span
          className={`inline-flex items-center gap-1.5
            rounded-md px-2 py-1 text-xs capitalize
            ${
              PRIORITY_STYLES[task.priority] ||
              "bg-surface-hover text-muted"
            }`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-current" />
          {task.priority}
        </span>
      </div>

      {/* Status */}
      <div className="col-start-2 xl:col-start-auto">
        <span
          className={`inline-flex px-2 py-1 rounded-md text-xs
            ${
              STATUS_STYLES[task.status] ||
              "bg-surface-hover text-muted"
            }`}
        >
          {STATUS_LABELS[task.status] || task.status}
        </span>
      </div>

      {/* Due date */}
      <div
        className={`col-start-2 xl:col-start-auto
          flex items-center gap-1.5 text-xs
          ${overdue ? "text-danger" : "text-muted"}`}
      >
        <CalendarDays size={14} />
        {formatDueDate(task)}
      </div>
    </motion.div>
  );
};

const MyTasksPage = () => {
  const navigate = useNavigate();
  const { projects } = useProjects();

  const {
    tasks,
    loading,
    error,
    counts,
    projects: taskProjects,
    statusFilter,
    setStatusFilter,
    priorityFilter,
    setPriorityFilter,
    projectFilter,
    setProjectFilter,
    updateStatus,
    clearFilters,
  } = useMyTasks();

  const hasFilters =
    statusFilter !== "all" ||
    priorityFilter !== "all" ||
    projectFilter !== "all";

  const summaryCards = [
    {
      label: "Total tasks",
      count: counts.total,
      icon: ListTodo,
      color: "text-primary",
      filter: "all",
    },
    {
      label: "In progress",
      count: counts.inProgress,
      icon: Clock3,
      color: "text-info",
      filter: "in-progress",
    },
    {
      label: "Completed",
      count: counts.done,
      icon: CircleCheck,
      color: "text-success",
      filter: "done",
    },
    {
      label: "Overdue",
      count: counts.overdue,
      icon: AlertCircle,
      color: "text-danger",
      filter: "overdue",
    },
    {
      label: "Due soon",
      count: counts.dueSoon,
      icon: CalendarClock,
      color: "text-warning",
      filter: "dueSoon",
    },
  ];

  return (
    <PageWrapper>
      <div className="flex min-h-screen bg-background">
        <Sidebar projects={projects} />

        <main className="flex-1 min-w-0">
          {/* Header */}
          <header className="border-b border-border px-6 py-6 lg:px-8">
            <div className="flex items-center gap-2 text-xs text-muted mb-3">
              <span>Workspace</span>
              <span>/</span>
              <span className="text-secondary">My Tasks</span>
            </div>

            <h1 className="text-2xl font-semibold text-foreground">
              My Tasks
            </h1>

            <p className="text-sm text-muted mt-1">
              Manage your assigned work across all projects.
            </p>
          </header>

          <div className="p-6 lg:p-8">
            {loading ? (
              <div className="space-y-6 animate-pulse">
                <div className="grid grid-cols-2 md:grid-cols-3 2xl:grid-cols-5 gap-3">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <div
                      key={index}
                      className="h-32 bg-surface border border-border rounded-xl"
                    />
                  ))}
                </div>

                <div className="h-12 bg-surface rounded-lg" />

                <div className="h-72 bg-surface border border-border rounded-xl" />
              </div>
            ) : error ? (
              <div className="flex flex-col items-center text-center
                border border-border rounded-xl bg-surface py-16 px-4">
                <AlertCircle
                  size={32}
                  className="text-danger mb-3"
                />

                <h2 className="font-medium text-foreground">
                  Unable to load tasks
                </h2>

                <p className="text-sm text-muted mt-1">
                  {error}
                </p>

                <button
                  onClick={() => window.location.reload()}
                  className="mt-4 px-4 py-2 rounded-lg
                    bg-primary hover:bg-primary-hover
                    text-white text-sm transition"
                >
                  Try again
                </button>
              </div>
            ) : (
              <>
                {/* Summary cards */}
                <div className="grid grid-cols-2 md:grid-cols-3
                  2xl:grid-cols-5 gap-3 mb-8">
                  {summaryCards.map((card) => (
                    <SummaryCard
                      key={card.filter}
                      {...card}
                      active={
                        card.filter === "all"
                          ? !hasFilters
                          : statusFilter === card.filter
                      }
                      onClick={() => {
                        if (card.filter === "all") {
                          clearFilters();
                        } else {
                          setStatusFilter(card.filter);
                        }
                      }}
                    />
                  ))}
                </div>

                {/* Filters */}
                <div className="flex flex-wrap items-center gap-3 mb-6">
                  <div className="flex items-center gap-2
                    text-sm text-muted mr-1">
                    <SlidersHorizontal size={16} />
                    Filters
                  </div>

                  <select
                    aria-label="Filter by status"
                    value={statusFilter}
                    onChange={(e) =>
                      setStatusFilter(e.target.value)
                    }
                    className={selectClass}
                  >
                    <option value="all">All statuses</option>
                    <option value="todo">To do</option>
                    <option value="in-progress">In progress</option>
                    <option value="review">Review</option>
                    <option value="done">Done</option>
                    <option value="overdue">Overdue</option>
                    <option value="dueSoon">Due soon</option>
                  </select>

                  <select
                    aria-label="Filter by priority"
                    value={priorityFilter}
                    onChange={(e) =>
                      setPriorityFilter(e.target.value)
                    }
                    className={selectClass}
                  >
                    <option value="all">All priorities</option>
                    <option value="critical">Critical</option>
                    <option value="high">High</option>
                    <option value="medium">Medium</option>
                    <option value="low">Low</option>
                  </select>

                  <select
                    aria-label="Filter by project"
                    value={projectFilter}
                    onChange={(e) =>
                      setProjectFilter(e.target.value)
                    }
                    className={`${selectClass} max-w-52`}
                  >
                    <option value="all">All projects</option>

                    {taskProjects.map((project) => (
                      <option
                        key={project._id}
                        value={project._id}
                      >
                        {project.name}
                      </option>
                    ))}
                  </select>

                  {hasFilters && (
                    <button
                      onClick={clearFilters}
                      className="inline-flex items-center gap-1.5
                        text-xs text-muted hover:text-foreground
                        transition px-2 py-2"
                    >
                      <X size={14} />
                      Clear filters
                    </button>
                  )}
                </div>

                {/* Task list heading */}
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-sm font-semibold text-foreground">
                    Assigned tasks
                  </h2>

                  <span className="text-xs text-muted">
                    {tasks.length} of {counts.total} tasks
                  </span>
                </div>

                {/* Empty state */}
                {tasks.length === 0 ? (
                  <div className="flex flex-col items-center
                    justify-center text-center border border-dashed
                    border-border rounded-xl py-20 px-4">
                    <div className="w-14 h-14 rounded-xl bg-surface
                      flex items-center justify-center mb-4">
                      <Inbox size={25} className="text-muted" />
                    </div>

                    <h3 className="text-sm font-medium text-foreground">
                      {hasFilters
                        ? "No matching tasks"
                        : "No assigned tasks yet"}
                    </h3>

                    <p className="text-xs text-muted mt-2">
                      {hasFilters
                        ? "Try changing or clearing your filters."
                        : "Tasks assigned to you will appear here."}
                    </p>

                    {hasFilters && (
                      <button
                        onClick={clearFilters}
                        className="text-sm text-primary hover:underline mt-4"
                      >
                        Clear filters
                      </button>
                    )}
                  </div>
                ) : (
                  <div className="bg-surface border border-border
                    rounded-xl overflow-hidden">

                    {/* Desktop table header */}
                    <div className="hidden xl:grid
                      grid-cols-[auto_minmax(0,1fr)_100px_115px_130px]
                      items-center gap-4 px-5 py-3
                      bg-sidebar border-b border-border
                      text-xs font-medium text-muted">
                      <span className="w-7" />
                      <span>Task name</span>
                      <span>Priority</span>
                      <span>Status</span>
                      <span>Due date</span>
                    </div>

                    <AnimatePresence initial={false}>
                      {tasks.map((task) => (
                        <TaskRow
                          key={task._id}
                          task={task}
                          onStatusChange={updateStatus}
                          onNavigate={(projectId) =>
                            navigate(`/board/${projectId}`)
                          }
                        />
                      ))}
                    </AnimatePresence>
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