const Task = require("../models/Task");
const {AppError} = require("../middlewares/errorHandler");

const resolveTaskProject = async(req,res,next)=>{
   
        try{
            const taskId = req.params.id;
            if(!taskId){
                return next( new AppError("task id is required",400));
            }

            const task = await Task.findById(taskId);
            if(!task){
                return next(new AppError("task is not found",404));
            }
            // const projectId = task.projectId;
            req.taskProjectId = task.projectId;
            req.task = task;
            next();
        }catch(err){
            next(err);
        }

};

module.exports = resolveTaskProject;