const express = require("express");
const app = express();
app.use(express.json()); // Middleware to parse JSON

// Sample data
let users = [
  { id: 1, name: "Uma" },
  { id: 2, name: "Maheshwari" },
  { id: 3, name:  "swapna"},
  { id: 4, name: "chandreashekhar" },
  { id: 5, name: "alivelu" },
  { id: 6, name:  "venkateshwaramma"},
  { id: 7, name: "ramaswami" },
  { id: 8, name: "chandhu raj" },
  { id: 9, name:  "chaithanya"},
];

// GET → Read data
app.get("/users", (req, res) => {
  res.json(users);
});

// POST → Create new data
app.post("/users", (req, res) => {
  const newUser = { id: users.length + 1, name: req.body.name };
  users.push(newUser);
  res.json(newUser);
});

// PUT → Update data
app.put("/users/:id", (req, res) => {
  const user = users.find(u => u.id == req.params.id);
  if (!user) return res.status(404).send("User not found");
  user.name = req.body.name;
  res.json(user);
});

// DELETE → Remove data
app.delete("/users/:id", (req, res) => {
  users = users.filter(u => u.id != req.params.id);
  res.send("User deleted");
});

// Start server
app.listen(3000, () => console.log("Server running on http://localhost:3000"));
