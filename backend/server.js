const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const jwt = require("jsonwebtoken");

dotenv.config();
const app = express();

// CORS allow
app.use(cors({
  origin: "http://localhost:3000", // frontend ka URL
  methods: ["GET", "POST"],
  credentials: true
}));

app.use(express.json());

// Dummy users
const users = [{ email: "test@test.com", password: "123456" }];

// Login route
app.post("/api/login", (req, res) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email && u.password === password);

  if (!user) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const token = jwt.sign({ email }, process.env.JWT_SECRET, { expiresIn: "1h" });
  res.json({ token });
});

const authRoutes = require("./routes/auth");
app.use("/api", authRoutes);
// Server start
app.listen(5000, () => console.log("✅ Backend running on port 5000"));
