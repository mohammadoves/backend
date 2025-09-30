const express = require('express');
const app = express();
const bcrypt = require('bcrypt');

app.use(express.json());

const users = [];

app.get('/users', (req, res) => {
  res.json(users.map(u => ({ name: u.name }))); // hide passwords
});

app.post('/users', async (req, res) => {
  try {
    const hashedPassword = await bcrypt.hash(req.body.password, 10);
    const user = { name: req.body.name, password: hashedPassword };
    users.push(user);
    res.status(201).json({ name: user.name }); // don’t send hashed password back
  } catch (err) {
    console.error(err);
    res.status(500).send("Something went wrong");
  }
});

app.post('/users/login', async (req, res) => {
  const user = users.find(u => u.name === req.body.name);
  if (user == null) {
    return res.status(400).send("Cannot find user");
  }
  try {
    if (await bcrypt.compare(req.body.password, user.password)) {
      res.send("Success");
    } else {
      res.status(401).send("Not Allowed");
    }
  } catch (err) {
    console.error(err);
    res.status(500).send("Something went wrong");
  }
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));
