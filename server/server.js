
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const resourceRoutes = require("./routes/resourceRoutes");

const app = express();

app.use(cors());
app.use(express.json());
const authRoutes = require('./routes/authRoutes');

app.use('/api/auth', authRoutes);
app.use("/api/resources", resourceRoutes);

// Connect MongoDB
connectDB();

// Home page
app.get("/", (req, res) => {
    res.send("Women Support Portal Backend is Running!");
});

// Test API
app.get("/api/health", (req, res) => {
    res.json({
        message: "Backend is working successfully!"
    });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
