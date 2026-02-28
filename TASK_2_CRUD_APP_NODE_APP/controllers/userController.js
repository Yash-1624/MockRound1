const User = require("../models/User");
const { validationResult } = require("express-validator");

/* LIST WITH SEARCH + PAGINATION */
exports.listUsers = async (req, res) => {

    const { search = "", page = 1, limit = 5 } = req.query;

    const query = {
        status: true,
        $or: [
            { name: { $regex: search, $options: "i" } },
            { email: { $regex: search, $options: "i" } },
            { phone: { $regex: search, $options: "i" } }
        ]
    };

    const total = await User.countDocuments(query);

    const users = await User.find(query)
        .skip((page - 1) * limit)
        .limit(Number(limit));

    res.render("index", {
        users,
        search,
        page: Number(page),
        totalPages: Math.ceil(total / limit),
        limit
    });
};

/* SHOW ADD FORM */
exports.showAdd = (req, res) => {
    res.render("add", { errors: [] });
};

/* INSERT */
exports.addUser = async (req, res) => {

    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.render("add", { errors: errors.array() });
    }

    await User.create({
        ...req.body,
        status: true,
        created_date: new Date().toISOString(),
        updated_date: new Date().toISOString()
    });

    res.redirect("/");
};

/* SHOW EDIT */
exports.showEdit = async (req, res) => {
    const user = await User.findById(req.params.id);
    res.render("edit", { user, errors: [] });
};

/* UPDATE */
exports.updateUser = async (req, res) => {

    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.render("edit", {
            user: { ...req.body, _id: req.params.id },
            errors: errors.array()
        });
    }

    await User.findByIdAndUpdate(req.params.id, {
        ...req.body,
        updated_date: new Date().toISOString()
    });

    res.redirect("/");
};

/* SOFT DELETE */
exports.softDelete = async (req, res) => {
    await User.findByIdAndUpdate(req.params.id, { status: false });
    res.redirect("/");
};

/* MULTIPLE DELETE */
exports.multipleDelete = async (req, res) => {
    const ids = req.body.ids;

    if (Array.isArray(ids)) {
        await User.updateMany(
            { _id: { $in: ids } },
            { status: false }
        );
    }

    res.redirect("/");
};