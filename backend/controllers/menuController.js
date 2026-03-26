import Menu from "../modules/Menu.js";

const getItems = async (req, res) => {
  const items = await Menu.find();
  res.status(200).send(items);
};

const addItem = async (req, res) => {
  try {
    const item = {
      user: req.user._id,
      name: "syafale",
      price: 200,
      isAvailable: true,
      category: "Cold Drinks",
    };
    const newItem = await Menu.create(item);
    res.status(201).send({ message: "New item added" });
  } catch (err) {
    res.status(500).send({ error: "Something went wrong" });
  }
};

const getItemById = async (req, res) => {
  const id = req.params.id;
  const item = await Menu.findById(id);
  if (!item) return res.status(404).send({ error: "Item not found" });

  res.status(200).send({ message: "your food", item });
};
const getItemByName = async (req, res) => {
  const { name: itemName, category: itemCategory } = req.query;
  const query = [];
  if (itemName && typeof itemName === "string" && itemName.trim() !== "") {
    query.push({ name: { $regex: itemName, $options: "i" } });
  }
  if (
    itemCategory &&
    typeof itemCategory === "string" &&
    itemCategory.trim() !== ""
  ) {
    query.push({ category: { $regex: itemCategory, $options: "i" } });
  }
  const item = await Menu.find(query.length ? { $and: query } : {});
  if (!item) return res.status(404).send({ error: "item not available!" });
  res.status(200).send({ message: "item results", item });
};

const updateItem = async (req, res) => {
  const { name, price, category, isAvailable } = req.body;
  const id = req.params.id;
  const item = await Menu.findById(id);
  if (!item) return res.status(404).send({ error: "item not found" });
  item.name = name || item.name;
  item.price = price || item.price;
  item.category = category || item.category;
  item.isAvailable = isAvailable ?? item.isAvailable;
  await item.save();
  res.status(200).send({ message: "item updated!" });
};
const deleteItem = async (req, res) => {
  const id = req.params.id;
  const item = await Menu.findByIdAndDelete(id);
  res.status(200).send({ message: "item deleted successfully!" });
};

export {
  getItems,
  getItemById,
  getItemByName,
  addItem,
  updateItem,
  deleteItem,
};
