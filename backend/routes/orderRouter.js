import express from "express";
import {
  createOrder,
  getMyOrders,
  getOrders,
  getMyOrdersById,
  updateOrderStatus,
  getOrdersStatus,
  cancelOrder
} from "../controllers/orderController.js";
import checkAuth from "../middleware/checkAuth.js";
import checkAdmin from "../middleware/checkAdmin.js";

const router = express();

router.post("/", checkAuth, createOrder);
router.get("/checkStatus", checkAuth, getOrdersStatus);
router.get("/", checkAuth, checkAdmin, getOrders);
router.get("/myOrders", checkAuth, getMyOrders);
router.get("/myorders/:id", checkAuth, getMyOrdersById);
router.put("/status/:id", checkAuth, updateOrderStatus);
router.post("/cancel/:id" , checkAuth , cancelOrder)

export default router;
