
import { useState, useEffect } from "react";
import { io } from "socket.io-client";
import api from "../api/axios";

// Initialize socket
const socket = io(import.meta.env.VITE_SOCKET_URL, {
    transports: ["websocket"],
    autoConnect: false
});

const useTasks = (projectId) => {

    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!projectId) {
            return;
        }

        let active = true;

        // Fetch existing tasks
        const fetchTasks = async () => {
            try {
                const res = await api.get(
                    `/tasks?projectId=${projectId}`
                );

                if (active) {
                    setTasks(res.data.data);
                }

            } catch (err) {
                console.error("Failed to fetch tasks:", err);
            } finally {
                if (active) {
                    setLoading(false);
                }
            }
        };

        setLoading(true);
        fetchTasks();

        // Send JWT during socket authentication
        socket.auth = {
            token: localStorage.getItem("nexus_token")
        };

        // Join room on connection and reconnection
        const handleConnect = () => {
            socket.emit("join:project", projectId);
        };

        // Handle connection errors
        const handleConnectError = (err) => {
            console.error("Socket connection failed:", err.message);
        };

        // Handle project authorization errors
        const handleProjectError = (err) => {
            console.error("Project access error:", err.message);
        };

        // Listen for task creation
        const handleTaskCreated = (task) => {
            setTasks((prev) => {
                if (prev.find((t) => t._id === task._id)) {
                    return prev;
                }

                return [task, ...prev];
            });
        };

        // Listen for task updates
        const handleTaskUpdated = (updated) => {
            setTasks((prev) =>
                prev.map((t) =>
                    t._id === updated._id ? updated : t
                )
            );
        };

        // Listen for task deletion
        const handleTaskDeleted = ({ taskId }) => {
            setTasks((prev) =>
                prev.filter((t) => t._id !== taskId)
            );
        };

        // Register listeners before connecting
        socket.on("connect", handleConnect);
        socket.on("connect_error", handleConnectError);
        socket.on("project:error", handleProjectError);

        socket.on("task:created", handleTaskCreated);
        socket.on("task:updated", handleTaskUpdated);
        socket.on("task:deleted", handleTaskDeleted);

        // Establish authenticated connection
        socket.connect();

        // Cleanup when leaving the board
        return () => {
            active = false;

            if (socket.connected) {
                socket.emit("leave:project", projectId);
            }

            socket.off("connect", handleConnect);
            socket.off("connect_error", handleConnectError);
            socket.off("project:error", handleProjectError);

            socket.off("task:created", handleTaskCreated);
            socket.off("task:updated", handleTaskUpdated);
            socket.off("task:deleted", handleTaskDeleted);

            socket.disconnect();
        };

    }, [projectId]);

    // Update task status
    const updateTaskStatus = async (taskId, status) => {
        try {
            await api.patch(`/tasks/${taskId}`, { status });
        } catch (err) {
            console.error("Failed to update task:", err);
        }
    };

    // Create AI task
    const createAiTask = async (title, description, projectId) => {
        const res = await api.post(
            `/tasks/create-intelligent/${projectId}`,
            {
                title,
                description,
                projectId
            }
        );

        return res.data.data;
    };

    // Create manual task
    const createTask = async (taskData) => {
        try {
            const res = await api.post(`/tasks/${projectId}`, {
                ...taskData
            });

            return res.data.data;

        } catch (err) {
            throw new Error(
                err.response?.data?.message ||
                "Failed to create task"
            );
        }
    };

    // Delete task
    const deleteTask = async (taskId) => {
        try {
            await api.delete(`/tasks/${taskId}`);

        } catch (err) {
            throw new Error(
                err.response?.data?.message ||
                "Failed to delete task"
            );
        }
    };

    // Edit task
    const editTask = async (taskId, updates) => {
        try {
            const res = await api.patch(
                `/tasks/${taskId}`,
                updates
            );

            return res.data.data;

        } catch (err) {
            throw new Error(
                err.response?.data?.message ||
                "Failed to update task"
            );
        }
    };

    return {
        tasks,
        loading,
        updateTaskStatus,
        createAiTask,
        createTask,
        deleteTask,
        editTask
    };
};

export default useTasks;
