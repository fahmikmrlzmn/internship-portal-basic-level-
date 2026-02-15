const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// middleware
app.use(cors());
app.use(express.json());

// Import the auth route and inter
const authRoute = require("./routes/auth");
const internshipRoutes = require("./routes/internship");

// Use the route
app.use("/api/auth", authRoute);
app.use("/api/internships", internshipRoutes);

// Test route
app.get("/", (req, res) => {
    res.send("Internship Portal Backend Running");
});

// Connect MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/internshipDB")
.then(() => console.log("MongoDB connected"))
.catch(err => console.log(err));

// Start server
app.listen(5000, () => {
    console.log("Server running on port 5000");
});
