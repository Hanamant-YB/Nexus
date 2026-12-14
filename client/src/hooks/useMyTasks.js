import { useState, useEffect, useMemo } from "react";
import api from "../api/axios";
import { isOverdue, isDueSoon } from "../utils/taskDates";

const useMyTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [statusFilter, setStatusFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [projectFilter, setProjectFilter] = useState("all");

  useEffect(() => {
    let active = true;

    const fetchTasks = async () => {
      try {
        const res = await api.get("/tasks/my-tasks");

        if (active) setTasks(res.data.data);
      } catch {
        if (active) setError("Failed to load your tasks");
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchTasks();

    return () => {
      active = false;
    };
  }, []);

  const projects = useMemo(() => {
    const seen = new Map();

    tasks.forEach((task) => {
      if (
        task.projectId?._id &&
        !seen.has(task.projectId._id)
      ) {
        seen.set(task.projectId._id, task.projectId);
      }
    });

    return Array.from(seen.values());
  }, [tasks]);

  const filtered = useMemo(() => {
    return tasks.filter((task) => {
      if (statusFilter === "overdue") {
        if (!isOverdue(task)) return false;
      } else if (statusFilter === "dueSoon") {
        if (!isDueSoon(task)) return false;
      } else if (
        statusFilter !== "all" &&
        task.status !== statusFilter
      ) {
        return false;
      }

      if (
        priorityFilter !== "all" &&
        task.priority !== priorityFilter
      ) {
        return false;
      }

      if (
        projectFilter !== "all" &&
        task.projectId?._id !== projectFilter
      ) {
        return false;
      }

      return true;
    });
  }, [tasks, statusFilter, priorityFilter, projectFilter]);

  const counts = useMemo(() => {
    return {
      total: tasks.length,
      overdue: tasks.filter(isOverdue).length,
      inProgress: tasks.filter(
        (task) => task.status === "in-progress"
      ).length,
      done: tasks.filter(
        (task) => task.status === "done"
      ).length,
      dueSoon: tasks.filter(isDueSoon).length,
    };
  }, [tasks]);

  const updateStatus = async (taskId, status) => {
    try {
      await api.patch(`/tasks/${taskId}`, { status });

      setTasks((prev) =>
        prev.map((task) =>
          task._id === taskId
            ? { ...task, status }
            : task
        )
      );
    } catch (err) {
      throw new Error(
        err.response?.data?.message ||
          "Failed to update task status"
      );
    }
  };

  const clearFilters = () => {
    setStatusFilter("all");
    setPriorityFilter("all");
    setProjectFilter("all");
  };

  return {
    tasks: filtered,
    loading,
    error,
    counts,
    projects,
    statusFilter,
    setStatusFilter,
    priorityFilter,
    setPriorityFilter,
    projectFilter,
    setProjectFilter,
    updateStatus,
    clearFilters,
  };
};

export default useMyTasks;