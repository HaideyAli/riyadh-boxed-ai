// backend/index.js
import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend is running!");
});

// example API: returns a tiny sample restaurants array
app.get("/api/restaurants", (req, res) => {
  res.json([
    { id: 1, name: "Al Riyadh Grill", cuisine: ["BBQ"], rating: 4.3 },
    { id: 2, name: "Olaya Cafe", cuisine: ["Cafe", "Bakery"], rating: 4.0 },
  ]);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server listening on http://localhost:${PORT}`));