const {createProject,getAllProjects,getProjectById,deleteProject,getProjectMembers,addMember,removeMember,updateProject} = require("../services/projectService");

//post create project
const create = async(req,res,next)=>{
    try{
        const{name,description} = req.body;
        if(!name){
            return res.status(400).json({
                success:false,
                message:"Project name is required"
            });
        }
        const project = await createProject(name,description,req.user.id);
        res.status(201).json({
            success:true,
            message:"Project created",
            project:project,
        });
    }catch(err){
        next(err);
    }
};

// Get all project for particular user loged in
const  getAll = async(req,res,next)=>{
    try{
        const projects = await getAllProjects(req.user.id);
        
        res.status(200).json({
            success:true,
            count:projects.length,
            data:projects
        });
    }catch(err){
        next(err);
    }
};

//Get full task of specified project
const getOneProject = async(req,res,next)=>{
    try{
        const project = await getProjectById(req.params.id,req.user.id);
        
        res.status(200).json({
            success:true,
            data:project,
        });
    }catch(err){
        next(err);
    }
};
// delete project
const deleteOneProject = async(req,res,next)=>{
    try{
        const project = await deleteProject(req.params.id,req.user.id);
        res.status(200).json({
            success:true,
            message:project.message,
        });
    }catch(err){
        next(err);
    }
}

// get all members
const getAllMembers = async(req,res,next)=>{
    try{
        const members = await getProjectMembers(req.params.id,req.user.id);
        res.status(200).json({
            success:true,
            data:members,
        });
    }catch(err){
        next(err);
    }
}

//add member 
const addProjectMembers = async(req,res,next)=>{
    try{
        const{userId,role} = req.body;
        if(!userId){
            return res.status(400).json({
                success:false,
                message:"userId is required"
            });
        }
        const members = await addMember(
            req.params.id,
            userId,
            role,
            req.user.id
        );
        res.status(200).json({
            success:true,
            data:members
        });
    }catch(err){
        next(err);
    }    
}

//remove member from the project
const removeMemberOfProject = async(req,res,next)=>{
    try{
        const{id,userId} = req.params;
        if(!userId){
            return res.status(400).json({
                success:false,
                message:"userId is required"
            });
        }
        const member = await removeMember(
            id,
            userId,
            req.user.id
        );
        res.status(200).json({
            success:true,
            data:member,
        });
    }catch(err){
        next(err);
    }
}

//update the project 
const updateProjectNameAndDescription = async(req,res,next)=>{
   try{
        // const{update} = req.body;
        const project = await updateProject(
            req.params.id,
            req.body,
            req.user.id
        );
        res.status(200).json({
            success:true,
            data:project,
        });
   }catch(err){
    next(err);
   }
}
module.exports = {
    create,
    getAll,
    getOneProject,
    deleteOneProject,
    getAllMembers,
    addProjectMembers,
    removeMemberOfProject,
    updateProjectNameAndDescription
};