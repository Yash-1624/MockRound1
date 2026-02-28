const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        await mongoose.connect(
            "mongodb+srv://CRUD_APPPP:Yash1624@cluster0.untavbm.mongodb.net/?appName=Cluster0"
        );
        console.log("MongoDB Atlas Connected ✅");
    } catch (error) {
        console.log("Database Connection Failed ❌", error.message);
        process.exit(1);
    }
};

module.exports = connectDB;