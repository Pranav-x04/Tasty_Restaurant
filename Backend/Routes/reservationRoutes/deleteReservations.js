const knex = require('../../config/config');


const deleteReservation = async (req, res) => {
  const { id } = req.body;

  try {
    const result = await knex("Reservations")
      .where({ reservationId: id })
      .del();

    if (result === 0) {
      return res.status(404).json({ error: "Reservation not found" });
    }

    res.status(200).json({ message: "Reservation deleted successfully" });
  } catch (err) {
    console.error("❌ Delete Error:", err.message);
    res.status(500).json({ error: "Deletion failed" });
  }
};

module.exports = { deleteReservation };