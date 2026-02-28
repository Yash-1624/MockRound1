const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const Admin = require("../models/Admin");

const router = express.Router();

/* REGISTER ADMIN */
router.post("/register", async (req, res) => {
    try {
        const { username, email, password, confirm_password } = req.body;

        if (password !== confirm_password)
            return res.status(400).json({ message: "Passwords do not match" });

        const existingAdmin = await Admin.findOne({ email });
        if (existingAdmin)
            return res.status(400).json({ message: "Email already registered" });

        const hashedPassword = await bcrypt.hash(password, 10);

        const admin = await Admin.create({
            username,
            email,
            password: hashedPassword,
            status: true,
            created_date: new Date().toISOString(),
            updated_date: new Date().toISOString()
        });

        res.status(201).json({ message: "Admin Registered Successfully" });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

/* LOGIN ADMIN */
router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        const admin = await Admin.findOne({ email });
        if (!admin)
            return res.status(400).json({ message: "Admin not found" });

        const isMatch = await bcrypt.compare(password, admin.password);
        if (!isMatch)
            return res.status(400).json({ message: "Invalid Password" });

        const token = jwt.sign(
            { id: admin._id },
            process.env.JWT_SECRET,
            { expiresIn: "1h" }
        );

        res.json({ token });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;