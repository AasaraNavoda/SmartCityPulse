const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const axios = require("axios");

const app = express();

app.use(cors());
app.use(express.json());

// ================= CONNECT MONGODB ==================
mongoose
  .connect("mongodb://127.0.0.1:27017/smartcitypulse")
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.log("❌ MongoDB error:", err));

// ================= SCHEMA ==================
const searchSchema = new mongoose.Schema(
  {
    city: String,
    country: String,
    temp: Number,
    feelsLike: Number,
    description: String,
    humidity: Number,
    airQuality: Object,
  },
  { timestamps: true }
);

const Search = mongoose.model("Search", searchSchema);

// ================= WEATHER ENDPOINT ==================
app.get("/api/weather", async (req, res) => {
  try {
    const city = req.query.city;

    const API_KEY = "4b6397f7c20d5ef4ac8c2e6a7366cb99";

    const wres = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
    );

    const d = wres.data;

    const obj = {
      city: d.name,
      country: d.sys.country,
      temp: d.main.temp,
      feelsLike: d.main.feels_like,
      description: d.weather[0].description,
      humidity: d.main.humidity,
    };

    res.json(obj);
  } catch (err) {
    res.status(500).json({ error: "Weather API failed" });
  }
});

// ================= SAVE TO MONGODB ==================
app.post("/api/save-search", async (req, res) => {
  try {
    console.log("📥 Incoming:", req.body);

    const record = new Search(req.body);

    await record.save();

    console.log("✅ SAVED:", record._id);

    res.json({
      status: "ok",
      id: record._id,
    });
  } catch (err) {
    console.error("❌ SAVE ERROR:", err);
    res.status(500).json({ error: "Save failed" });
  }
});

// ================= START SERVER ==================
app.listen(3000, () => {
  console.log("✅ Backend server running at http://localhost:3000");
});
