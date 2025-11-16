const knex = require('../../config/config');

const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
require('dotenv').config();
const JWT_SECRET = process.env.JWT_SECRET;

const loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await knex("appUser").where({ email }).first();

    if (!user) {
      return res.status(401).json({ error: "Invalid email" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    
    if (!isMatch) {
      return res.status(401).json({ error: "Invalid password" });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email,userRole: user.userRole },
      JWT_SECRET,
      { expiresIn: "24h" }
    );

    req.session.user = { id: user.id, email: user.email ,userRole: user.userRole};

    res.json({
      message: "Login successful",
      token,
      user: {
        id: user.id,
        fname: user.first_name,
        lname: user.last_name,
        email: user.email,
        userRole: user.userRole
      },
    });
  } catch (err) {
    console.error("❌ Login Error:", err.message);
    res.status(500).json({ error: "Server error during login" });
  }
};

module.exports = { loginUser };