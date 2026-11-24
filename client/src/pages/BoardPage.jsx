import { useState,useEffect } from "react";
import { useParams } from "react-router-dom";
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  DragOverlay,
} from "@dnd-kit/core";
import Sidebar from "../components/Sidebar";
import KanbanCol from "../components/KanbanCol";
import TaskCard from "../components/TaskCard";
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
  const { projects }  = useProjects();
  const { tasks, loading, updateTaskStatus, createAiTask, createTask, deleteTask, editTask,  } = useTasks(projectId);
  const [activeTask, setActiveTask] = useState(null);
  const [showAi, setShowAi]         = useState(false);
  const [showCreateTask, setShowCreateTask] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [showMembers, setShowMembers] = useState(false);
  const [currentProject, setCurrentProject] = useState(null);

    // 3. Set currentProject when projects load — add this useEffect:
  useEffect(() => {
    const found = projects.find((p) => p._id === projectId);
    if (found) setCurrentProject(found);
  }, [projects, projectId]);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 5 },
    })
  );

  // Find current project name
  const project = projects.find((p) => p._id === projectId);

  // Group tasks by status
  const tasksByStatus = (status) =>
    tasks.filter((t) => t.status === status);

  const handleDragStart = (event) => {
    const task = tasks.find((t) => t._id === event.active.id);
    setActiveTask(task || null);
  };

  const handleDragEnd = async (event) => {
    const { active, over } = event;
    setActiveTask(null);

    if (!over) return;

    const taskId   = active.id;
    const newStatus = over.id;

    // Only update if dropped on a different column
    if (COLUMNS.includes(newStatus)) {
      const task = tasks.find((t) => t._id === taskId);
      if (task && task.status !== newStatus) {
        await updateTaskStatus(taskId, newStatus);
      }
    }
  };

  return (
    <PageWrapper>
    <div className="min-h-screen bg-gray-950 text-white flex flex-col">
    <div className="flex min-h-screen bg-gray-950">
      <Sidebar projects={projects} />

      <main className="flex-1 flex flex-col min-w-0">
        {/* Board header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-800">
          <div>
            <h1 className="text-white font-semibold">
              {project?.name || "Board"}
            </h1>
            <p className="text-gray-500 text-xs mt-0.5">
              {tasks.length} tasks
            </p>
          </div>
          <button
            onClick={() => setShowCreateTask(true)}
            className="px-4 py-2 bg-gray-800 hover:bg-gray-700 border
                      border-gray-700 text-white text-sm rounded-lg transition"
          >
            + New task
          </button>
          <button
            onClick={() => setShowAi((v) => !v)}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm rounded-lg transition"
          >
            <div className="w-3 h-3 bg-white/40 rounded-full" />
            {showAi ? "Hide AI" : "Decompose with AI"}
          </button>
        </div>

        <div className="flex flex-1 gap-0 overflow-hidden">
          {/* Kanban board */}
          <div className="flex-1 overflow-x-auto px-6 py-6">
            {loading ? (
              <p className="text-gray-500 text-sm">Loading tasks...</p>
            ) : (
              <DndContext
                sensors={sensors}
                collisionDetection={closestCenter}
                onDragStart={handleDragStart}
                onDragEnd={handleDragEnd}
              >
                <div className="grid grid-cols-4 gap-4 min-w-max">
                  {COLUMNS.map((col) => (
                    <div key={col} className="w-64">
                      <KanbanCol
                        status={col}
                        tasks={tasksByStatus(col)}
                        onTaskClick={setSelectedTask} 
                      />
                    </div>
                  ))}
                </div>

                {/* Ghost card while dragging */}
                <DragOverlay>
                  {activeTask ? (
                    <div className="rotate-2 opacity-90">
                      <TaskCard task={activeTask} />
                    </div>
                  ) : null}
                </DragOverlay>
              </DndContext>
            )}
          </div>
          <div className="flex items-center gap-3">

              {/* NEW — Members button */}
              <button
                onClick={() => setShowMembers(true)}
                className="px-4 py-2 bg-gray-800 hover:bg-gray-700 border
                          border-gray-700 text-white text-sm rounded-lg
                          transition flex items-center gap-2"
              >
                <span className="text-gray-400">👥</span>
                Members
                {currentProject?.members?.length > 0 && (
                  <span className="bg-gray-700 text-gray-300 text-xs
                                  px-1.5 rounded-full">
                    {currentProject.members.length}
                  </span>
                )}
              </button>

              {/* existing + New task button — unchanged */}
              {/* existing Decompose with AI button — unchanged */}
           </div>

          {/* AI panel — slides in from right */}
          {showAi && (
            <div className="w-80 border-l border-gray-800 px-5 py-6 overflow-y-auto">
              <AiPanel
                projectId={projectId}
                createAiTask={createAiTask}
              />
            </div>
          )}
        </div>
      </main>
      {showCreateTask && (
        <CreateTaskModal
          projectId={projectId}
          createTask={createTask}
          onClose={() => setShowCreateTask(false)}
        />
      )}

      {selectedTask && (
        <TaskDetailModal
          task={selectedTask}
          projectId={projectId}
          editTask={editTask}
          onDelete={deleteTask}
          onClose={() => setSelectedTask(null)}
        />
      )}

     
        {showMembers && currentProject && (
          <MembersModal
            project={currentProject}
            onClose={() => setShowMembers(false)}
            onProjectUpdate={(updated) => setCurrentProject(updated)}
          />
        )}
    </div>

    </div>
    </PageWrapper>
  );
};

export default BoardPage;