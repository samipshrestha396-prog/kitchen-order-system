import Order from "../modules/Order.js";

//can create order by waiter
const createOrder = async (req, res) => {
  const { orderItems, createdAt, totalPrice, status, tableNumber } = req.body;
  const order = await Order.create({
    user: req.user._id,
    orderItems,
    totalPrice,
    status,
    tableNumber,
  });
  res.status(201).send({ message: "order created", order });
};

// only admin can see all orders
const getOrders = async (req, res) => {
  const order = await Order.find().populate("user", "name surname phone");
  if (!order) return res.status(404).send({ error: "Your order is empty" });

  res.status(200).send({ message: "Your orders", order });
};

//waiter can she his/her history of order
const getMyOrders = async (req, res) => {
  const user = req.user._id;

  const order = await Order.find({ user }).populate(
    "user",
    "name surname phone",
  );
  if (!order) return res.status(404).send({ error: "Order not found!" });
  res.status(200).send({ message: "your order history", order });
};

// able to see order especially from order id
const getMyOrdersById = async (req, res) => {
  const id = req.params.id;

  const order = await Order.findById(id);
  if (!order) res.status(404).send({ error: "order not found!" });
  res.status(200).send({ message: "your order", order });
};

// waiter can see the state of order at the same time he/she can change the status
const updateOrderStatus = async (req, res) => {
  const { status } = req.body;
  const id = req.params.id;
  const order = await Order.findById(id);
  if (!order) return res.status(404).send({ error: "order not found!" });
  order.status = status || order.status;
  await order.save();
  res.status(200).send({ message: "Order status changed", order });
};

// await can see the status of order items so that they can get update of each order
const getOrdersStatus = async (req, res) => {
  const { status } = req.body;
  const order = await Order.find({ status });
  if (!order) res.status(404).send({ error: "order not found!" });
  res.status(200).send({ message: "orders list..", order });
};

const cancelOrder = async (req, res) => {

  const id = req.params.id;

  const order = await Order.findById(id);


  if (order.status === "served") {
    return res.status(400).send({ error: "Order already server" });
  }

  if(order.status === "cancelled"){
    return res.status(400).send({error:"order already cancelled"})
  }
  order.status = "cancelled"
  order.cancelledBy = req.user._id;
  order.cancelledAt = Date.now();
  await order.save();
  res.status(200).send({message:"Order cancelled successfully!"})
};

export {
  createOrder,
  getMyOrders,
  getOrders,
  getMyOrdersById,
  updateOrderStatus,
  getOrdersStatus,
  cancelOrder,
};
