const db = require("../../config/config");

// Add item to cart
const addToCart = async (req, res) => {
  try {
    let { user_id, menu_id, quantity = 1 } = req.body;
    console.log("Incoming body:", req.body);

    //Validate required fields
    if (!user_id || !menu_id || !quantity) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    //Check if item exists in the cart
    const existingItem = await db("cart_items")
      .where({ user_id, menu_id })
      .first();

    if (existingItem) {
      //If item exists, increment quantity
      await db("cart_items")
        .where({ user_id, menu_id })
        .update({ quantity: existingItem.quantity + quantity });

      return res.status(200).json({ 
        message: "Item quantity updated successfully" 
      });
    }
     else {
      //If item doesn't exist, insert a new one
      await db("cart_items").insert({ user_id, menu_id, quantity });
      return res.status(200).json({ message: "Item added to cart successfully" });
    }
  } catch (error) {
    console.error("Error adding to cart:", error);
    res.status(500).json({ message: "Server error" });
  }
};

//Increment Item
const incrementItem = async (req, res) => {
  const { user_id, menu_id } = req.body;

  try {
    const existingItem = await db("cart_items")
      .where({ user_id, menu_id })
      .first();

    if (!existingItem) {
      return res.status(404).json({ message: "Item not found in cart" });
    }

    await db("cart_items")
      .where({ user_id, menu_id })
      .update({ quantity: existingItem.quantity + 1 });

    res.status(200).json({ message: "Item quantity increased successfully" });
  } catch (error) {
    console.error("Error incrementing item:", error);
    res.status(500).json({ message: "Server error" });
  }
};

//Decrement Item
const decrementItem = async (req, res) => {
  const { user_id, menu_id } = req.body;

  try {
    // Check if the item exists in the cart
    const existingItem = await db("cart_items")
      .where({ user_id, menu_id })
      .first();

    if (!existingItem) {
      return res.status(404).json({ message: "Item not found in cart" });
    }

    if (existingItem.quantity > 1) {
      // Decrement quantity by 1
      await db("cart_items")
        .where({ user_id, menu_id })
        .update({ quantity: existingItem.quantity - 1 });
    } else {
      // If quantity is 1, removes it item completely
      await db("cart_items").where({ user_id, menu_id }).del();
    }

    res.status(200).json({ message: "Item quantity updated successfully" });
  } catch (error) {
    console.error("Error decrementing item:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// Get all cart items for a user
const getCart = async (req, res) => {
  const { user_id } = req.body;

  try {
    const items = await db("cart_items as ci")
      .join("menu as m", "ci.menu_id", "m.id")
     .select("ci.id", "ci.menu_id", "m.name", "m.price", "ci.quantity")
      .where("ci.user_id", user_id);

    res.status(200).json(items);
  } catch (error) {
    console.error("Error fetching cart:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// Remove single Dish from cart
const removeItem = async (req, res) => {
  const { user_id, menu_id } = req.body;

  try {
    await db("cart_items").where({ user_id, menu_id }).del();
    res.status(200).json({ message: "Item removed from cart" });
  } catch (error) {
    console.error("Error removing item:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// Clear entire cart
const clearCart = async (req, res) => {
  const { user_id } = req.body;

  try {
    await db("cart_items").where({ user_id }).del();
    res.status(200).json({ message: "Cart cleared successfully" });
  } catch (error) {
    console.error("Error clearing cart:", error);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = { addToCart, incrementItem, decrementItem, getCart, removeItem, clearCart};