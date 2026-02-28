const express = require("express");
const Manager = require("../models/Manager");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

/* INSERT MANAGER */
router.post("/", authMiddleware, async (req, res) => {
    try {
        const manager = await Manager.create({
            ...req.body,
            status: true,
            created_date: new Date().toISOString(),
            updated_date: new Date().toISOString()
        });

        res.status(201).json(manager);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

/* GET ALL WITH SEARCH + PAGINATION */
router.get("/", authMiddleware, async (req, res) => {

    const { search = "", page = 1, limit = 5 } = req.query;

    const query = {
        $or: [
            { name: { $regex: search, $options: "i" } },
            { email: { $regex: search, $options: "i" } },
            { phone: { $regex: search, $options: "i" } }
        ]
    };

    const managers = await Manager.find(query)
        .skip((page - 1) * limit)
        .limit(Number(limit));

    const total = await Manager.countDocuments(query);

    res.json({
        total,
        page: Number(page),
        totalPages: Math.ceil(total / limit),
        managers
    });
});

/* UPDATE */
router.put("/:id", authMiddleware, async (req, res) => {
    const updated = await Manager.findByIdAndUpdate(
        req.params.id,
        { ...req.body, updated_date: new Date().toISOString() },
        { new: true }
    );

    res.json(updated);
});

/* DELETE SINGLE */
router.delete("/:id", authMiddleware, async (req, res) => {
    await Manager.findByIdAndDelete(req.params.id);
    res.json({ message: "Manager Deleted" });
});

/* MULTIPLE DELETE */
router.post("/multiple-delete", authMiddleware, async (req, res) => {
    const { ids } = req.body;

    await Manager.deleteMany({ _id: { $in: ids } });

    res.json({ message: "Multiple Managers Deleted" });
});

module.exports = router;