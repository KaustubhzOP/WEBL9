const express = require("express");
const app = express();
const Student = require("./exampleSchema");

app.use(express.json());
app.get("/", (req, res) => {
  res.send("Server is running");
});

const mongoose = require("mongoose");
mongoose
  .connect("mongodb://127.0.0.1:27017/myDatabase")
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.log(err));


app.post('/addStudent', async (req, res) => {
  try {
    const student = new Student(req.body);
    await student.save();
    res.send('Student added successfully');
  } catch (err) {
    res.send(err);
  }
});

app.get('/students', async (req, res) => {
  const students = await Student.find();
  res.json(students);
});


app.listen(3000, () => {
  console.log("Server running on port 3000");
});
