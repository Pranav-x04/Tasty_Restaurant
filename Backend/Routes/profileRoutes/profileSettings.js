const knex = require("../../config/config");

// Fetch user profile
const getUserProfile = async (req, res) => {
  const { userId } = req.body;

  try {
    const user = await knex("appUser").where({ id: userId }).first();
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    res.json({
      first_name: user.first_name,
      last_name: user.last_name,
      email: user.email,
      country_code: user.country_code,
      mobile: user.mobile,
      streetAddress: user.streetAddress,
      landmark: user.landmark,
      city: user.city,
      pincode: user.pincode,
    });
  } catch (err) {
    console.error("❌ Fetch User Error:", err.message);
    res.status(500).json({ error: "Failed to fetch user" });
  }
};

// Update user profile
const updateUserProfile = async (req, res) => {
  const { fname, lname, country_code, mobile, userId, streetAddress, landmark, city, pincode } = req.body;

  if (!userId) {
    return res
      .status(400)
      .json({ error: "User Id required to identify user." });
  }

  try {
    const result = await knex("appUser").where({id: userId}).update({
      first_name: fname,// since frntend has fname and db has First_name this is done like this
      last_name: lname,
      mobile,
      country_code, 
      streetAddress,
      landmark,
      city,
      pincode
    });

    if (result === 0) {
      return res.status(404).json({ error: "User not found" });
    }

    res.json({ message: "User updated successfully" });
  } catch (err) {
    console.error("❌ Update User Error:", err.message);
    res.status(500).json({ error: "Update failed" });
  }
};

module.exports = { getUserProfile, updateUserProfile };
