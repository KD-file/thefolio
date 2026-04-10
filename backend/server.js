// backend/server.js
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");
const connectDB = require("./config/db");

// Import routes
const authRoutes = require("./routes/auth.routes");
const postRoutes = require("./routes/post.routes");
const commentRoutes = require("./routes/comment.routes");
const adminRoutes = require("./routes/admin.routes");
const contactRoutes = require("./routes/contact.routes");

const app = express();

// Connect to MongoDB
connectDB();

// IMPORTANT: Update CORS for production - REPLACE with your actual Vercel URL
app.use(
  cors({
    origin: [
      "http://localhost:3000", // For local development
      "https://thefolio-azure.vercel.app/", // REPLACE with your actual Vercel URL
    ],
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Create uploads folder if it doesn't exist
const fs = require("fs");
if (!fs.existsSync("uploads")) {
  fs.mkdirSync("uploads");
}
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/posts", postRoutes);
app.use("/api/comments", commentRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/contact", contactRoutes);

// Test route
app.get("/api/test", (req, res) => {
  res.json({ message: "Backend is working!", time: new Date().toISOString() });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error("Error:", err.stack);
  res
    .status(500)
    .json({ message: "Something went wrong!", error: err.message });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`\n✅ Server running on http://localhost:${PORT}`);
  console.log(`📝 Test endpoint: http://localhost:${PORT}/api/test`);
  console.log(`🔐 Auth endpoint: http://localhost:${PORT}/api/auth/register`);
  console.log(`📬 Posts endpoint: http://localhost:${PORT}/api/posts`);
  console.log(`👥 Admin endpoint: http://localhost:${PORT}/api/admin/users`);
  console.log(`📧 Contact endpoint: http://localhost:${PORT}/api/contact\n`);
});
