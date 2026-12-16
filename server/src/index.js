const express = require("express");
const helmet =  require("helmet");
const path = require("path");

require("dotenv").config({
    path: path.resolve(__dirname, "../.env")
});
const userRoutes = require("./routes/userRoutes");

const cors = require("cors");
const connectDb = require("./config/connectDb");
const { errorHandler } = require("./middlewares/errorHandler");
const authRoute = require("./routes/authRoute");
const projectRoutes = require("./routes/projectsRoutes");
const taskRoutes = require("./routes/taskRoutes");
const http = require("http");
const {Server} = require("socket.io");
const registerSocketHandlers = require("./sockets");

const requiredEnv = ["JWT_SECRET","CLIENT_ORIGIN"];
for(const key of requiredEnv){
    if(!process.env[key]?.trim()){
        throw new Error(`Missing environment variable:${key}`);
    }
}

const app = express();
const PORT = process.env.PORT || 5000;

const server = http.createServer(app);

const io = new Server(server,{
    cors:{
        methods:["GET","POST","PATCH","PUT","DELETE"],
        origin:process.env.CLIENT_ORIGIN
    }
});
app.set("io",io)
//MAKE IT IO ACCESSIABLE ANYWHERE VIA APP.GET("IO")

// app.use(cors());
app.use(helmet());
app.use(cors({
    origin:process.env.CLIENT_ORIGIN,
    methods:["GET","POST","PATCH","PUT","DELETE"],
    allowedHeaders:["Content-Type","Authorization"]
}));
app.use(express.json({
    limit:"100kb",
}));

const logrequest = (req,res,next) =>{
    console.log(`[${new Date().toISOString()}]  ${req.method} ${req.path}`);
    // console.log(req.body);
    next();
}
app.use(logrequest);
app.use("/api/auth",authRoute);
app.use("/api",projectRoutes);
app.use("/api",taskRoutes);
app.use("/api/users", userRoutes);
app.get("/",(req,res)=>{
    res.send("server is running and db is connected!")
});


app.use(errorHandler);
registerSocketHandlers(io);
const startServer = async ()=>{
    try{
        await connectDb();
        server.listen(PORT,()=>{
            console.log("🚀server is running in port "+PORT);
        })
    }catch(err){
        console.log("failed to start the server",err);
    }
}

startServer();
// app.listen(3000,()=>{
//     console.log("server is running in port 3000");
// });