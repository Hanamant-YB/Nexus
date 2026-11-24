import { useState, useEffect, useMemo } from "react";
import api from "../api/axios";

const useMyTasks = () => {
  const [tasks,   setTasks]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState("");

  // Filter state
  const [statusFilter,   setStatusFilter]   = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [projectFilter,  setProjectFilter]  = useState("all");

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await api.get("/tasks/my-tasks");
        setTasks(res.data.data);
      } catch {
        setError("Failed to load your tasks");
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, []);

  // Derive unique projects from tasks (for the project filter dropdown)
  const projects = useMemo(() => {
    const seen = new Map();
    tasks.forEach((t) => {
      if (t.projectId && !seen.has(t.projectId._id)) {
        seen.set(t.projectId._id, t.projectId);
      }
    });
    return Array.from(seen.values());
  }, [tasks]);

  // Apply all active filters
  const filtered = useMemo(() => {
    return tasks.filter((t) => {
      if (statusFilter   !== "all" && t.status   !== statusFilter)   return false;
      if (priorityFilter !== "all" && t.priority !== priorityFilter) return false;
      if (projectFilter  !== "all" && t.projectId?._id !== projectFilter) return false;
      return true;
    });
  }, [tasks, statusFilter, priorityFilter, projectFilter]);

  // Counts for the summary pills
  const counts = useMemo(() => {
    const now = new Date();
    return {
      total:      tasks.length,
      overdue:    tasks.filter(t =>
        t.dueDate && new Date(t.dueDate) < now && t.status !== "done"
      ).length,
      inProgress: tasks.filter(t => t.status === "in-progress").length,
      done:       tasks.filter(t => t.status === "done").length,
      dueSoon:    tasks.filter(t => {
        if (!t.dueDate || t.status === "done") return false;
        const diff = (new Date(t.dueDate) - now) / (1000 * 60 * 60 * 24);
        return diff >= 0 && diff <= 3;
      }).length,
    };
  }, [tasks]);

  // Update a task status directly from this page
  const updateStatus = async (taskId, status) => {
    try {
      await api.patch(`/tasks/${taskId}`, { status });
      setTasks(prev =>
        prev.map(t => t._id === taskId ? { ...t, status } : t)
      );
    } catch {
      // silent — task stays as-is
    }
  };

  return {
    tasks: filtered,
    loading,
    error,
    counts,
    projects,
    statusFilter,   setStatusFilter,
    priorityFilter, setPriorityFilter,
    projectFilter,  setProjectFilter,
    updateStatus,
  };
};

export default useMyTasks;
