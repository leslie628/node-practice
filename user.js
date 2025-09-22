const http = require('http');
const jwt = require("jsonwebtoken");
var express = require('express');
const cors = require('cors');
const SECRET_KEY = "mySuperSecret123";
app = express();
const PORT = 5000;
app.use(cors());
app.use(express.json());
const users = [
  {
    username: "admin",
    password: "admin123"
  }
]

app.get("/api/users", (req, res) => {
  res.json(users);
})
app.post("/api/user", (req, res) => {
  const { username, password } = req.body;
  const userValidate = users.find(x => x.username == username && x.password == password);
  if (userValidate) {
    const token = jwt.sign({ username: userValidate.username }, SECRET_KEY, {
      expiresIn: "1h",
    });
    return res.json({ token });
  }
  else {
    return res.status(400).json({ message: 'User not registered' });
  }
})
app.post('/api/register', (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: 'Username and password are required.' });
  }

  const existingUser = users.find(user => user.username === username);
  if (existingUser) {
    return res.status(409).json({ message: 'User already exists.' });
  }

  users.push({ username, password }); 

  res.status(201).json({ message: 'User registered successfully.' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});