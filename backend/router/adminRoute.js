import express from "express";
import  {getDashboardStats}  from "../controller/AdminLogin.js";
import { adminMiddleware } from "../middleware/AdminMiddleware.js";


const router = express.Router();

router.get("/dashboard-stats", adminMiddleware, getDashboardStats);

export default router;