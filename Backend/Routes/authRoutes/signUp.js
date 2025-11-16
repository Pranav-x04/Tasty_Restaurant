const knex = require('../../config/config');

const bcrypt = require("bcrypt");

const registerUser = async (req, res) => {
  console.log("📦 Registering user:", req.body);

  const {
    fname: first_name,
    lname: last_name,
    country_code,
    mobile,
    email,
    password,
  } = req.body;

  const hashedPassword = await bcrypt.hash(password, 10); // 10 = salt rounds

  // Validation (optional)
  if (!first_name || first_name.trim().length < 3 || !/^[a-zA-Z ]+$/.test(first_name)) {
    console.log("❌ First name validation failed:", first_name);
    return res.status(400).json({ error: "Invalid first name." });
  }

  if (!last_name || !/^[a-zA-Z ]+$/.test(last_name)) {
    console.log("❌ Last name validation failed:", last_name);
    return res.status(400).json({ error: "Invalid last name." });
  }

  if (!/^\d{8,12}$/.test(mobile)) {
    console.log("❌ Mobile validation failed:", mobile);
    return res.status(400).json({ error: "Mobile number must be 8 to 12 digits." });
  }
  if (!/^\+\d{1,4}$/.test(country_code)) {
  return res.status(400).json({ error: "Invalid country code." });
}

  if (!/^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/.test(email)) {
  console.log("❌ Email validation failed:", email);
  return res.status(400).json({ error: "Invalid email format." });
}

  if (!password || password.length < 6) {
    console.log("❌ Password validation failed:", password);
    return res.status(400).json({ error: "Password must be at least 6 characters." });
  }

  try {
    const result = await knex("appUser").insert({
      first_name,
      last_name,
      country_code,
      mobile,
      email,
      password: hashedPassword,
    });

    res.status(200).json({
      message: "User registered successfully!",
      userId: result[0],
    });
  } catch (err) {
    console.error("❌ Registration Error:", err.message);
    res.status(500).json({ error: "User registration failed" });
  }
};

module.exports = { registerUser };