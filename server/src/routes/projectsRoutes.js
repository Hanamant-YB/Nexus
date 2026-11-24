const express = require("express");
const router = express.Router();
const{
  create,
  getAll,
  getOneProject,
  deleteOneProject,
  getAllMembers,
  addProjectMembers,
  removeMemberOfProject,
  updateProjectNameAndDescription} = require("../controllers/projectController");

const{verifyToken} = require("../middlewares/verifyToken"); 
const checkRole = require("../middlewares/checkRole");

router.post("/projects",verifyToken,create);

router.get("/projects",verifyToken,getAll);

router.get("/projects/:id",verifyToken,getOneProject);

// ADD THIS — members list for assignee dropdown
router.get("/projects/:id/members", verifyToken,getAllMembers);

// PATCH — edit project name / description
router.patch("/projects/:id", verifyToken, updateProjectNameAndDescription);

// DELETE — delete project + all tasks
router.delete("/projects/:id", verifyToken,checkRole("owner"),deleteOneProject);
    
// POST /api/projects/:id/members — add a member
router.post("/projects/:id/members", verifyToken,addProjectMembers);

// DELETE /api/projects/:id/members/:userId — remove a member
router.delete("/projects/:id/members/:userId", verifyToken, removeMemberOfProject);

module.exports = router;