const express = require("express");
const router = express.Router();
const checkRole = require("../middlewares/checkRole");
const resolveTaskProject = require("../middlewares/resolveTaskProject");
const{create,getTasksAll,getOneTaskById,taskUpdate,taskDelete,getMyTasksAll} = require("../controllers/taskController");
const {verifyToken} = require("../middlewares/verifyToken");
const {createIntelligent} = require("../controllers/aiController");

//AI endpoints - must be before/:id routes--
router.post(
    "/tasks/create-intelligent/:id",
    verifyToken,
    // resolveTaskProject,
    checkRole("owner","member"),
    createIntelligent
);


//regular task endpoints
//create task 
router.post("/tasks/:id",verifyToken,checkRole("owner","member"),create);

//get all tasks any project member can view
router.get("/tasks",verifyToken,getTasksAll);

router.get("/tasks/my-tasks",verifyToken,getMyTasksAll);

//get one task from any project member can view
router.get("/tasks/:id",verifyToken,getOneTaskById);

//patch the task from owner,admin
router.patch("/tasks/:id",verifyToken,resolveTaskProject,checkRole("owner","member"),taskUpdate);

//delete the task - owner,admin
router.delete("/tasks/:id",verifyToken,resolveTaskProject,checkRole("owner"),taskDelete);

module.exports = router;