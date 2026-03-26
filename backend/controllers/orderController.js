import Order from "../modules/Order.js";

const createOrder = async (req, res) => {
  const { items, createdAt, totalPrice, status, tableNumber } = req.body;
  const order = await Order.create({
    user: req.user._id,
    items,
    createdAt,
    totalPrice,
    status,
    tableNumber,
  });
  res.status(201).send({ message: "order created" });
};

// only admin can see all order
const getOrders = async (req, res) => {
  const order = await Order.find().populate("user", "name surname phone");
  if (!order) return res.status(404).send({ error: "Your order is empty" });

  res.status(200).send({ message: "Your orders", order });
};
const getOrderById = async (req, res) => {
  const orderId = req.params._id;
  const order = await Order.findById(orderId);
  if (!order) return res.status(404).send({ error: "order not found" });
  res.status(200).send({ message: "order by id", order });
};

const getMyOrders = async (req, res) => {
  const userId = req.user._id;
  const order = await Order.find({ userId });
  if (!order) return res.status(404).send({ error: "Order not found!" });
  res.status(200).send({ message: "your order history", order });
};
const getMyOrdersById = async (req, res) => {
  const id = req.user._id;
  const order = await Order.findById(id);
  if (!order) res.status(404).send({ error: "order not found!" });
  res.status(200).send({ message: "your order", order });
};
export { createOrder, getOrderById, getMyOrders, getOrders, getMyOrdersById };
