const express = require("express");
const router = express.Router();
const Internship = require("../models/Internship");

// Get all internships
router.get("/", async (req, res) => {
  try {
    const internships = await Internship.find();
    res.json(internships);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Add internship
router.post("/", async (req, res) => {
  try {
    const { title, company, location, description } = req.body;
    const internship = new Internship({ title, company, location, description });
    await internship.save();
    res.json({ message: "Internship created", internship });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Apply
router.post("/apply/:id", async (req, res) => {
  try {
    const internship = await Internship.findById(req.params.id);
    if (!internship) return res.status(404).json({ message: "Internship not found" });
    res.json({ message: `Applied to ${internship.title}` });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Delete
router.delete("/:id", async (req, res) => {
  try {
    await Internship.findByIdAndDelete(req.params.id);
    res.json({ message: "Internship deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
