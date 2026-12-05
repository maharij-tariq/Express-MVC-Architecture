import express from "express";
import { createModel, getOrders, getUserOrders } from "../controller/Order.js";

const router = express.Router();

router.post("/add", createModel);
router.get("/", getOrders);
router.get("/:userId",getUserOrders);

export default router;