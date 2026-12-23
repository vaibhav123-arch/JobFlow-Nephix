import "dotenv/config"
import express from "express";
import jobRoutes from "./routes/job.routes.js";
import connectDB from "./config/database.js";
import errorMiddleware from "./middlewares/error.middleware.js";
import authRoutes from "./routes/auth.routes.js";
import applicationRoutes from "./routes/application.routes.js";
import helmet from "helmet";
import { rateLimit } from "express-rate-limit";
import cors from "cors";

const app = express();

app.use(helmet());

app.use(cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173"
}));

app.use(express.json({ limit: "10kb" }));

const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: {
        message: "Too many requests. Please try again after 15 minutes."
    }
});



const PORT = process.env.PORT || 5000;

app.get('/',(req,res)=>{
res.send("Welcome to JobFlow Api!");
});

app.get('/api/health',(req,res)=>{
    res.json({status : "OK"});
});


app.use('/api/jobs',jobRoutes);

app.use('/api/auth', authLimiter, authRoutes);
app.use("/api/applications", applicationRoutes);


app.use(errorMiddleware);

app.use((req, res) => {
    return res.status(404).json({
        message: `Route ${req.originalUrl} not found`
    });
});

const startServer = async()=>{
    await connectDB();

app.listen(PORT,()=>{
    console.log(`Server is running on port: ${PORT}`);
});
};

startServer();
