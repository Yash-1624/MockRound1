const express = require("express");
const { body } = require("express-validator");
const controller = require("../controllers/userController");

const router = express.Router();

router.get("/", controller.listUsers);

router.get("/add", controller.showAdd);

router.post("/add",
    [
        body("name").notEmpty(),
        body("email").isEmail(),
        body("phone").notEmpty(),
        body("image").notEmpty()
    ],
    controller.addUser
);

router.get("/edit/:id", controller.showEdit);

router.post("/edit/:id",
    [
        body("name").notEmpty(),
        body("email").isEmail(),
        body("phone").notEmpty(),
        body("image").notEmpty()
    ],
    controller.updateUser
);

router.get("/delete/:id", controller.softDelete);

router.post("/multiple-delete", controller.multipleDelete);

module.exports = router;