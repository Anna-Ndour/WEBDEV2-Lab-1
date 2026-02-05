const express = require ("express");
const app = express();
const PORT = 3000;
app.use (express.json ());
const user = {
  email: "admin@test.com",
  password: "admin123"
};
app.get("/", (req, res) => {
  res.send("Welcome to my Express app!");
});
app.get("/about", (req, res) => {
  res.send("This is a simple Express app to learn routing and HTTP methods.");
});

app.get("/api/users", (req, res) => {
  res.json([
    { id: 1, name: "Alice" },
    { id: 2, name: "Bob" }
  ]);
});
app.post("/api/login", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(401).json({
      message: "Email and password are required"
    });
  }

  if (email === user.email && password === user.password) {
    return res.status(200).json({
      message: "Login successful"
    });
  }

  res.status(401).json({
    message: "Invalid credentials"
  });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:3000`);
});
