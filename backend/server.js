// Import modules
const express = require("express");
const cors = require("cors");

// Initialize Express
const app = express();
const port = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Import textbooks JSON
const textbooks = require("./textbook_data/textbooks.json");

// API endpoint
app.get("/api/textbooks", (req, res) => {
  res.json(textbooks);
});

// Start server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
