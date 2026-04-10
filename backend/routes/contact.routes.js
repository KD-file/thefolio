// backend/routes/contact.routes.js
const express = require("express");
const ContactMessage = require("../models/ContactMessage");
const { protect } = require("../middleware/auth.middleware");
const { adminOnly } = require("../middleware/role.middleware");
const router = express.Router();

// POST /api/contact - Anyone can send a message (guests and members)
router.post("/", async (req, res) => {
  console.log("=== CONTACT MESSAGE RECEIVED ===");
  console.log("From:", req.body.email);

  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res
        .status(400)
        .json({ message: "Please provide name, email, and message" });
    }

    const contactMessage = await ContactMessage.create({
      name,
      email,
      message,
      status: "unread",
    });

    console.log("Message saved with ID:", contactMessage._id);
    res.status(201).json({ message: "Message sent successfully" });
  } catch (error) {
    console.error("Error saving contact message:", error);
    res.status(500).json({ message: error.message });
  }
});

// GET /api/contact/messages - Admin only: view all messages
router.get("/messages", protect, adminOnly, async (req, res) => {
  console.log("=== FETCHING CONTACT MESSAGES ===");

  try {
    const messages = await ContactMessage.find().sort({ createdAt: -1 }); // Newest first
    res.json(messages);
  } catch (error) {
    console.error("Error fetching messages:", error);
    res.status(500).json({ message: error.message });
  }
});

// PUT /api/contact/messages/:id/read - Mark message as read
router.put("/messages/:id/read", protect, adminOnly, async (req, res) => {
  try {
    const message = await ContactMessage.findById(req.params.id);
    if (!message) {
      return res.status(404).json({ message: "Message not found" });
    }

    message.status = "read";
    await message.save();
    res.json({ message: "Message marked as read" });
  } catch (error) {
    console.error("Error marking message as read:", error);
    res.status(500).json({ message: error.message });
  }
});

// DELETE /api/contact/messages/:id - Delete a message
router.delete("/messages/:id", protect, adminOnly, async (req, res) => {
  try {
    const message = await ContactMessage.findByIdAndDelete(req.params.id);
    if (!message) {
      return res.status(404).json({ message: "Message not found" });
    }
    res.json({ message: "Message deleted successfully" });
  } catch (error) {
    console.error("Error deleting message:", error);
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
