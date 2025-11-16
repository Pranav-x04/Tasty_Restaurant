const knex = require('../../config/config');

const updateReservation = async (req, res) => {
  const { id, name, mobileNumber, email, totalMembers, bookingDate } = req.body;

  let formattedDateTime = bookingDate;

  if (bookingDate) {
    const dt = new Date(bookingDate);
    const pad = (n) => n.toString().padStart(2, "0");
    formattedDateTime = `${dt.getFullYear()}-${pad(dt.getMonth() + 1)}-${pad(dt.getDate())}`;
  }

  try {
    const result = await knex("Reservations")
      .where({ reservationId: id })
      .update({
        name,
        mobileNumber,
        email,
        totalMembers,
        bookingDate: formattedDateTime,
      });

    if (result === 0) {
      return res.status(404).json({ error: "Reservation not found" });
    }

    res.status(200).json({ message: "Reservation updated successfully" });
  } catch (err) {
    console.error("❌ Update Error:", err.message);
    res.status(500).json({ error: "Update failed" });
  }
};

module.exports = { updateReservation };