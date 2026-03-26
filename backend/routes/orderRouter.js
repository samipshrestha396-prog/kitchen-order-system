import express from "express";
import {
  createOrder,
  getOrderById,
  getMyOrders,
  getOrders,
  getMyOrdersById,
} from "../controllers/orderController.js";
import checkAuth from "../middleware/checkAuth.js";
import checkAdmin from "../middleware/checkAdmin.js";

const router = express();

router.post("/", checkAuth, createOrder);
router.get("/", checkAuth, checkAdmin, getOrders);
router.get("/myOrders", checkAuth, getMyOrders);
router.get("/myorders/:id", checkAuth, getMyOrdersById);
router.get("/:id", checkAuth,checkAdmin, getOrderById);

export default router;
