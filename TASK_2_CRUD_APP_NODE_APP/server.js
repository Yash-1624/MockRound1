const express = require("express");
const connectDB = require("./config/db");
const methodOverride = require("method-override");

const app = express();

connectDB();

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));
app.use(methodOverride("_method"));

const userRoutes = require("./routes/userRoutes");
app.use("/", userRoutes);

app.listen(3000, () => console.log("Server running on port 3000"));