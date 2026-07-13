const express = require("express");
const noteModel = require("./model/note.model");
const cors = require("cors");
const path = require("path");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join("./public")));



app.post("/api/notes", async(req, res) => {
  // Handle POST request for creating a new note
  const { title, description } = req.body;
  const note = await noteModel.create({ title, description });
  res.status(201).json({
    message: "Note created successfully",
    note,
  });
});


app.get("/api/notes", async(req, res) => {
  const notes = await noteModel.find();
  res.status(200).json({
    message: "Notes retrieved successfully",
    notes,
  });
});

app.delete("/api/notes/:id", async(req, res) => {
  const id  = req.params.id;
  console.log("id", id);
  await noteModel.findByIdAndDelete(id);
  res.status(200).json({
    message: "Note deleted successfully",
  });
});


app.patch("/api/notes/:id", async(req, res) => {
  const id  = req.params.id;
  const { description } = req.body;
  await noteModel.findByIdAndUpdate(id, {description});
  res.status(200).json({
    message: "Note updated successfully"
  });
});


console.log(__dirname);



app.use('*', (req, res) => {
    res.sendFile(path.join(__dirname, "..", "/public/index.html"));
});

module.exports = app; 