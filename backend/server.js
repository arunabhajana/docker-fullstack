const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

let notes = [];
let id = 1;

app.get("/api/notes", (req, res) => res.json(notes));

app.post("/api/notes", (req, res) => {
  const { text } = req.body;
  const note = { id: id++, text };
  notes.push(note);
  res.json(note);
});

app.delete("/api/notes/:id", (req, res) => {
  const noteId = parseInt(req.params.id);
  notes = notes.filter(n => n.id !== noteId);
  res.sendStatus(204);
});

app.listen(5000, () => console.log("Backend running on port 5000"));
