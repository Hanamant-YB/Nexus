
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  DragOverlay,
} from "@dnd-kit/core";
import {
  Plus,
  Users,
  Sparkles,
  LayoutGrid,
  ChevronRight,
  X,
} from "lucide-react";
import toast from "react-hot-toast";

import Sidebar from "../components/Sidebar";
import KanbanCol from "../components/KanbanCol";
import { TaskCardContent } from "../components/TaskCard";
import AiPanel from "../components/AiPanel";
import useTasks from "../hooks/useTasks";
import useProjects from "../hooks/useProjects";
import PageWrapper from "../components/PageWrapper";
import CreateTaskModal from "../components/CreateTaskModal";
import TaskDetailModal from "../components/TaskDetailModal";
import MembersModal from "../components/MembersModal";

const COLUMNS = ["todo", "in-progress", "review", "done"];

const BoardPage = () => {
  const { projectId } = useParams();
  const { projects } = useProjects();

  const {
    tasks,
    loading,
    updateTaskStatus,
    createAiTask,
    createTask,
    deleteTask,
    editTask,
  } = useTasks(projectId);

  const [activeTask, setActiveTask] = useState(null);
  const [showAi, setShowAi] = useState(false);
  const [showCreateTask, setShowCreateTask] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [showMembers, setShowMembers] = useState(false);
  const [currentProject, setCurrentProject] = useState(null);

  useEffect(() => {
    const found = projects.find((p) => p._id === projectId);
    setCurrentProject(found || null);
  }, [projects, projectId]);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 5 },
    })
  );

  const project =
    currentProject?._id === projectId
      ? currentProject
      : projects.find((p) => p._id === projectId);

  const tasksByStatus = (status) =>
    tasks.filter((task) => task.status === status);

  const completedTasks = tasksByStatus("done").length;

  const progress = tasks.length
    ? Math.round((completedTasks / tasks.length) * 100)
    : 0;

  const handleDragStart = (event) => {
    const task = tasks.find((t) => t._id === event.active.id);
    setActiveTask(task || null);
  };

  const handleDragEnd = async (event) => {
    const { active, over } = event;

    setActiveTask(null);

    if (!over) return;

    const taskId = active.id;
    const newStatus = over.id;

    if (!COLUMNS.includes(newStatus)) return;

    const task = tasks.find((t) => t._id === taskId);

    if (task && task.status !== newStatus) {
      try {
        await updateTaskStatus(taskId, newStatus);
      } catch (err) {
        toast.error(err.message || "Failed to move task");
      }
    }
  };

  return (
    <PageWrapper>
      <div className="flex min-h-screen bg-background">
        <Sidebar projects={projects} />

        <main className="flex-1 flex flex-col min-w-0">
          {/* Project header */}
          <header className="px-6 lg:px-8 pt-7 pb-6 border-b border-border">
            <div className="flex items-center gap-2 text-xs text-muted mb-5">
              <span>Workspace</span>
              <ChevronRight size={14} />
              <span className="text-secondary">
                {project?.name || "Project"}
              </span>
            </div>

            <div className="flex flex-wrap items-start justify-between gap-5">
              <div className="min-w-0">
                <h1 className="text-2xl font-semibold tracking-tight text-foreground">
                  {project?.name || "Board"}
                </h1>

                <p className="text-sm text-muted mt-2 max-w-xl">
                  {project?.description ||
                    "Manage, organize and track your project tasks."}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => setShowMembers(true)}
                  disabled={!project}
                  className="flex items-center gap-2 px-3.5 py-2.5
                             border border-border rounded-lg text-sm
                             text-secondary hover:bg-surface-hover
                             hover:text-foreground transition
                             disabled:opacity-50"
                >
                  <Users size={16} />
                  Members
                  <span className="text-xs text-muted">
                    {project?.members?.length ?? 0}
                  </span>
                </button>

                <button
                  onClick={() => setShowCreateTask(true)}
                  className="flex items-center gap-2 px-3.5 py-2.5
                             bg-surface border border-border rounded-lg
                             text-sm font-medium text-foreground
                             hover:bg-surface-hover transition"
                >
                  <Plus size={17} />
                  New task
                </button>

                <button
                  onClick={() => setShowAi((prev) => !prev)}
                  aria-expanded={showAi}
                  className="flex items-center gap-2 px-3.5 py-2.5
                             bg-primary hover:bg-primary-hover
                             text-white text-sm font-medium rounded-lg
                             transition"
                >
                  <Sparkles size={16} />
                  {showAi ? "Hide AI" : "Decompose with AI"}
                </button>
              </div>
            </div>
          </header>

          {/* Board toolbar */}
          <div className="px-6 lg:px-8 py-4 border-b border-border">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-primary text-sm font-medium">
                <LayoutGrid size={17} />
                Board
              </div>

              <div className="flex items-center gap-3">
                <span className="text-xs text-muted">
                  {loading
                    ? "Loading tasks..."
                    : `${completedTasks} of ${tasks.length} completed`}
                </span>

                <div
                  role="progressbar"
                  aria-label="Project completion"
                  aria-valuenow={progress}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  className="w-24 h-1.5 bg-surface-hover rounded-full overflow-hidden"
                >
                  <div
                    style={{ width: `${progress}%` }}
                    className="h-full bg-success rounded-full transition-all"
                  />
                </div>

                <span className="text-xs font-medium text-secondary">
                  {loading ? "—" : `${progress}%`}
                </span>
              </div>
            </div>
          </div>

          {/* Board workspace */}
          <div className="flex flex-1 min-w-0 items-start">
            <div className="flex-1 min-w-0 overflow-x-auto p-6 lg:p-8">
              {loading ? (
                <div className="flex gap-4 min-w-max">
                  {COLUMNS.map((col) => (
                    <div
                      key={col}
                      className="w-68 min-h-96 bg-sidebar border
                                 border-border rounded-xl p-3
                                 animate-pulse space-y-3"
                    >
                      <div className="h-5 w-24 bg-surface-hover rounded mb-5" />
                      <div className="h-32 bg-surface rounded-lg" />
                      <div className="h-32 bg-surface rounded-lg" />
                    </div>
                  ))}
                </div>
              ) : (
                <DndContext
                  sensors={sensors}
                  collisionDetection={closestCenter}
                  onDragStart={handleDragStart}
                  onDragEnd={handleDragEnd}
                  onDragCancel={() => setActiveTask(null)}
                >
                  <div className="flex gap-4 min-w-max">
                    {COLUMNS.map((col) => (
                      <div key={col} className="w-68 shrink-0">
                        <KanbanCol
                          status={col}
                          tasks={tasksByStatus(col)}
                          onTaskClick={setSelectedTask}
                        />
                      </div>
                    ))}
                  </div>

                  <DragOverlay>
                    {activeTask && (
                      <div className="rotate-2 opacity-95 shadow-2xl">
                        <TaskCardContent task={activeTask} />
                      </div>
                    )}
                  </DragOverlay>
                </DndContext>
              )}
            </div>

            {/* AI panel */}
            {showAi && (
              <aside className="w-80 shrink-0 border-l border-border
                                bg-sidebar p-5 min-h-96">
                <div className="flex items-center justify-between mb-5">
                  <span className="text-sm font-medium text-secondary">
                    AI assistant
                  </span>

                  <button
                    onClick={() => setShowAi(false)}
                    aria-label="Close AI panel"
                    className="p-1.5 rounded-lg text-muted
                               hover:text-foreground hover:bg-surface-hover"
                  >
                    <X size={18} />
                  </button>
                </div>

                <AiPanel
                  projectId={projectId}
                  createAiTask={createAiTask}
                />
              </aside>
            )}
          </div>
        </main>

        <AnimatePresence>
            {showCreateTask && (
              <CreateTaskModal
                key="create-task"
                projectId={projectId}
                createTask={createTask}
                onClose={() => setShowCreateTask(false)}
              />
            )}

            {selectedTask && (
              <TaskDetailModal
                key={selectedTask._id}
                task={selectedTask}
                projectId={projectId}
                editTask={editTask}
                onDelete={deleteTask}
                onClose={() => setSelectedTask(null)}
              />
            )}

            {showMembers && project && (
              <MembersModal
                key={`members-${projectId}`}
                project={project}
                onClose={() => setShowMembers(false)}
                onProjectUpdate={(updated) => setCurrentProject(updated)}
              />
            )}
        </AnimatePresence>
      </div>
    </PageWrapper>
  );
};

export default BoardPage;
