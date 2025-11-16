const express = require("express");
const router = express.Router();
const db = require("../../config/config");
const { get } = require("../appRoutes");

// Admin middleware

const isAdmin = (req, res, next) => {
  if (req.user &&  req.user.userRole === "admin") 
    return next();
  return res.status(403).json({ message: "Forbidden. Admins only." });
};

//Admin:GET Coupons
const getCoupons = async (req, res) => {
  try {
    const coupons = await db("coupons").select("*");
    return res.status(200).json(coupons);
  } catch (err) {
    console.error("❌ GetCoupons Error:", err);
    return res.status(500).json({ message: "Internal server error" });
  }
};

// Admin: Create Coupon
const createCoupon = async (req, res) => {
  try {
    const { code, discount_percent, expiry_date, is_active } = req.body;

    if (!code || discount_percent == null || !expiry_date) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    // Check if coupon already exists
    const existing = await db("coupons").where({ code }).first();
    if (existing) return res.status(400).json({ message: "Coupon code already exists" });
    
    // Convert frontend ISO string to MySQL DATETIME
    const expiryDateObj = new Date(expiry_date);
    const expiryDate = expiryDateObj.toISOString() .slice(0, 19).replace('T', ' '); // YYYY-MM-DD HH:MM:SS

    // Direct insert, store frontend expiry_date as-is
    const [id] = await db("coupons").insert({
      code,
      discount_percent,
      expiry_date:expiryDate,   // store exactly what frontend sends
      is_active      // frontend must send 1 or 0
    });

    return res.status(201).json({ success: true, id });
  } catch (err) {
    console.error("❌ CreateCoupon Error:", err);
    return res.status(500).json({ message: "Internal server error" });
  }
};


// Admin: Update Coupon
const updateCoupon = async (req, res) => {
  try {
    const { id, expiry_date, ...updates } = req.body;
    if (!id) return res.status(400).json({ message: "Coupon id missing" });

     // Convert expiry_date if provided
     if (expiry_date) {
      // Store only the date part to avoid timezone shift
      updates.expiry_date = new Date(expiry_date).toISOString().slice(0, 10); // 'YYYY-MM-DD'
    }
  
    await db("coupons")
      .where({ id })
      .update(updates);

    return res.status(200).json({ success: true, message: "Coupon updated!" });
  } catch (err) {
    console.error("❌ UpdateCoupon Error:", err);
    return res.status(500).json({ message: "Internal server error" });
  }
};


//Admin : Delete Coupon
const deleteCoupon = async (req, res) => {
  try {
    const { id } = req.body;
    if (!id) return res.status(400).json({ message: "Coupon id Missing" });

    await db("coupons").where({ id }).del();
    return res.status(200).json({ success: true, message: "Coupon deleted!!" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Internal server error" });
  }
};

//To validate the coupon (User)
const validateCoupon = async (req, res) => {
  try {
    const { code } = req.body;
    if (!code) return res.status(400).json({ valid: false, message: "Coupon code required" });

    const coupon = await db("coupons").where({ code }).first();
    if (!coupon || !coupon.is_active)
      return res.status(400).json({ valid: false, message: "Invalid or inactive coupon" });

    const today = new Date().toISOString().slice(0, 10);
    if (new Date(coupon.expiry_date) < new Date(today))
      return res.status(400).json({ valid: false, message: "Coupon expired" });

    return res.status(200).json({ valid: true, id: coupon.id, code: coupon.code, discount_percent: coupon.discount_percent });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ valid: false, message: "Internal server error" });
  }
};

module.exports ={ isAdmin, getCoupons, createCoupon, updateCoupon, deleteCoupon, validateCoupon };