const knex = require('../../config/config');

const getReservations = async (req, res) => {
  const {userId}=req.body;

  if (!userId) {
    return res.status(400).json({ error: "User ID is required." });
  }

  try {
    const data = await knex("Reservations")
      .where({ userId })
      .select("*");

    res.status(200).json(data);
  } catch (err) {
    console.error("❌ Knex Fetch Error:", err.message);
    res.status(500).json({ error: "Failed to fetch reservations." });
  }
};

module.exports = { getReservations };