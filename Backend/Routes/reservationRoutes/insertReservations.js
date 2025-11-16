const knex = require('../../config/config');

const insertReservation = async (req, res) => {
  console.log("📦 Incoming data:", req.body);
  const { name, mobile, email, members, bookingDate, userId } = req.body;

  if (!bookingDate || isNaN(Date.parse(bookingDate))) {
    return res.status(400).json({ error: "Invalid or missing booking date." });
  }

  const date = new Date(bookingDate).toISOString().split("T")[0];

  if (!name || name.trim() === "") {
    return res.status(400).json({ error: "Please provide a valid name." });
  }

  if (!members || isNaN(parseInt(members))) {
    return res.status(400).json({ error: "Invalid number of members." });
  }

  if (!userId || isNaN(parseInt(userId))) {
    return res.status(400).json({ error: "Missing or invalid user ID." });
  }

  try {
    const result = await knex("Reservations").insert({
      name,
      mobileNumber: mobile,
      email,
      totalMembers: parseInt(members),
      bookingDate: date,
      userId: parseInt(userId),
    });

    res.status(200).json({ message: "Reservation saved!", id: result[0] });
  } catch (err) {
    console.error("Knex Insert Error:", err.message);
    res.status(500).json({ error: "Insert failed" });
  }
};

module.exports = { insertReservation };