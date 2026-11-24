
const Project = require("../models/Project");
const Task = require("../models/Task");
const{AppError} = require("../middlewares/errorHandler");

//create a new project

const createProject = async(name,description,userId)=>{
    const project = await Project.create(
        {
            name,
            description,
            ownerId:userId,
            members:[{userId,role:"owner"}],
        }
    );
    return project;
};

// get all projects for a user

const getAllProjects = async(userId)=>{
    // find every project where this user is in the member 
    const projects = await Project.find({
        "members.userId":userId
    }).sort(
        { createdAt:-1 }//newest first
    );
    return projects;
};

//get a single project by id with full task details

const getProjectById = async(projectId,userId)=>{
    const project = await Project.findById(projectId).populate("members.userId","name email");

    if(!project){
        throw new AppError("Project not found",404);
    }
    
    const isMember = project.members.some(
        (m)=> m.userId._id.toString() === userId.toString()
    );

    if(!isMember){
        throw new AppError("You do not have access to this project",403);
    }
    const tasks = await Task.find({
        projectId,
    }).populate("assignedTo","name email");

    return {project,tasks};
};

const getProjectMembers = async (projectId, userId) => {
  const project = await Project.findById(projectId)
    .populate("members.userId", "name email");

  if (!project) throw new AppError("Project not found", 404);

  // Confirm requester is a member
  const isMember = project.members.some(
    (m) => m.userId._id.toString() === userId.toString()
  );
  if (!isMember) throw new AppError("Access denied", 403);

  // Return flat array of { id, name, email, role }
  return project.members.map((m) => ({
    id: m.userId._id,
    name: m.userId.name,
    email: m.userId.email,
    role: m.role,
  }));
};

// Edit project name and description — owner only
const updateProject = async (projectId, updates, userId) => {
  const project = await Project.findById(projectId);
  if (!project) throw new AppError("Project not found", 404);

  // Only the owner can edit
  if (project.ownerId.toString() !== userId.toString()) {
    throw new AppError("Only the project owner can edit this project", 403);
  }

  if (updates.name !== undefined) project.name = updates.name.trim();
  if (updates.description !== undefined) project.description = updates.description.trim();

  await project.save();
  return project;
};

// Delete project + all its tasks — owner only
const deleteProject = async (projectId, userId) => {
  const project = await Project.findById(projectId);
  if (!project) throw new AppError("Project not found", 404);

  // Only the owner can delete
  if (project.ownerId.toString() !== userId.toString()) {
    throw new AppError("Only the project owner can delete this project", 403);
  }

  // Delete every task that belongs to this project first
  const Task = require("../models/Task");
  await Task.deleteMany({ projectId });

  // Then delete the project itself
  await project.deleteOne();

  return { message: "Project deleted successfully" };
};

// Add member to project — owner or admin only
const addMember = async (projectId, targetUserId, role, requesterId) => {
  const project = await Project.findById(projectId);
  if (!project) throw new AppError("Project not found", 404);

  // Only owner or admin can add members
  const requester = project.members.find(
    (m) => m.userId.toString() === requesterId.toString()
  );
  if (!requester || !["owner", "admin"].includes(requester.role)) {
    throw new AppError("Only owners and admins can add members", 403);
  }

  // Check user is not already a member
  const alreadyMember = project.members.some(
    (m) => m.userId.toString() === targetUserId.toString()
  );
  if (alreadyMember) {
    throw new AppError("User is already a member of this project", 409);
  }

  // Add them
  project.members.push({ userId: targetUserId, role: role || "member" });
  await project.save();

  // Return populated project so frontend gets full member info
  return await Project.findById(projectId)
    .populate("members.userId", "name email");
};

// Remove member — owner only (can't remove yourself if owner)
const removeMember = async (projectId, targetUserId, requesterId) => {
  const project = await Project.findById(projectId);
  if (!project) throw new AppError("Project not found", 404);

  // Only the owner can remove members
  if (project.ownerId.toString() !== requesterId.toString()) {
    throw new AppError("Only the project owner can remove members", 403);
  }

  // Owner cannot remove themselves
  if (targetUserId.toString() === project.ownerId.toString()) {
    throw new AppError("The project owner cannot be removed", 400);
  }

  project.members = project.members.filter(
    (m) => m.userId.toString() !== targetUserId.toString()
  );
  await project.save();

  return await Project.findById(projectId)
    .populate("members.userId", "name email");
};


module.exports = {
  createProject,
  getAllProjects,
  getProjectById,
  getProjectMembers,
  updateProject,
  deleteProject, 
  addMember,
  removeMember,
};