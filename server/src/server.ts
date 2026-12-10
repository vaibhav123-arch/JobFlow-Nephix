import "dotenv/config"
import express from "express";
import jobRoutes from "./routes/job.routes.js";
import connectDB from "./config/database.js";
import errorMiddleware from "./middlewares/error.middleware.js";
import authRoutes from "./routes/auth.routes.js";
import applicationRoutes from "./routes/application.routes.js";

const app = express();
app.use(express.json());

const PORT = 5000 ;

app.get('/',(req,res)=>{
res.send("Welcome to JobFlow Api!");
});

app.get('/api/health',(req,res)=>{
    res.json({status : "OK"});
});


app.use('/api/jobs',jobRoutes);

app.use('/api/auth',authRoutes);

app.use(errorMiddleware);

app.use("/api/applications", applicationRoutes);

const startServer = async()=>{
    await connectDB();

app.listen(PORT,()=>{
    console.log(`Server is running on port: ${PORT}`);
});
};

startServer();
