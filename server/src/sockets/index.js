
const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");
const Project = require("../models/Project");

const registerSocketHandlers = (io) => {

    // Authenticate socket connection
    io.use((socket, next) => {
        try {
            const token = socket.handshake.auth?.token;

            if (!token) {
                return next(new Error("Authentication required"));
            }

            const decoded = jwt.verify(
                token,
                process.env.JWT_SECRET,
                { algorithms: ["HS256"] }
            );

            if (
                typeof decoded.id !== "string" ||
                !mongoose.isValidObjectId(decoded.id) ||
                !Number.isFinite(decoded.exp)
            ) {
                return next(new Error("Invalid token"));
            }

            socket.user = {
                id: decoded.id,
                role: decoded.role
            };

            next();

        } catch (err) {
            next(new Error("Invalid or expired token"));
        }
    });

    io.on("connection", (socket) => {
        console.log("Socket connected:", socket.id);

        // Join project room after checking membership
        socket.on("join:project", async (projectId) => {
            try {
                if (
                    typeof projectId !== "string" ||
                    !mongoose.isValidObjectId(projectId)
                ) {
                    socket.emit("project:error", {
                        message: "Invalid project ID"
                    });
                    return;
                }

                const project = await Project.findOne({
                    _id: projectId,
                    "members.userId": socket.user.id
                });

                if (!project) {
                    socket.emit("project:error", {
                        message: "Project access denied"
                    });
                    return;
                }

                await socket.join(`project:${project._id}`);

                console.log(
                    `Socket ${socket.id} joined project:${project._id}`
                );

            } catch (err) {
                console.error("Failed to join project:", err.message);

                socket.emit("project:error", {
                    message: "Failed to join project"
                });
            }
        });

        // Leave project room
        socket.on("leave:project", (projectId) => {
            if (
                typeof projectId === "string" &&
                mongoose.isValidObjectId(projectId)
            ) {
                socket.leave(
                    `project:${new mongoose.Types.ObjectId(projectId)}`
                );

                console.log(
                    `Socket ${socket.id} left project:${projectId}`
                );
            }
        });

        // Disconnect
        socket.on("disconnect", () => {
            console.log("Socket disconnected:", socket.id);
        });
    });
};

module.exports = registerSocketHandlers;
