const express = require("express");
const cors = require("cors");
const app = express();

// Configure CORS to allow requests from frontend
app.use(cors({
  origin: ['http://localhost:3000', 'http://frontend:3000'],
  credentials: true
}));
app.use(express.json());

app.get("/api", (req, res) => {
  console.log("API request received from:", req.headers.origin || req.headers.host);
  res.json({ message: "Hello from the backend!" });
});

app.get("/health", (req, res) => {
  res.status(200).json({ status: "OK" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Backend running on port ${PORT}`);
});
