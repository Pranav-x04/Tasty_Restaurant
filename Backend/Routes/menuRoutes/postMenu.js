const knex = require('../../config/config');

const addMenu = async (req, res) => {
  const { image, name, calories, protein, reviews, price, type ,category} = req.body;

  if (!image || !name || !calories || !protein || !reviews || !price || !type ||!category) {
    return res.status(400).json({ error: "All fields are required" });
  }

  try {
    console.log("Request body received in addMenu:", { ...req.body, image: '[BASE64/URL]' }); //
    const [id] = await knex("menu").insert({
      image,
      name,
      calories,
      protein,
      reviews,
      price,
      type,
      category
    });
    res.status(201).json({ message: "Menu item added successfully", id });
  } catch (err) {
    console.error("❌ Insert Error:", err);
    res.status(500).json({ error: "Failed to add menu item" });
  }
};
module.exports = { addMenu };