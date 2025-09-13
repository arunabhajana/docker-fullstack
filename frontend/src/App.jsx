import React, { useEffect, useState } from "react";

function App() {
  const [notes, setNotes] = useState([]);
  const [text, setText] = useState("");

  useEffect(() => {
    fetch("/api/notes")
      .then(res => res.json())
      .then(setNotes);
  }, []);

  const addNote = () => {
    fetch("/api/notes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text })
    })
      .then(res => res.json())
      .then(note => {
        setNotes(prev => [...prev, note]);
        setText("");
      });
  };

  const deleteNote = (id) => {
    fetch(`/api/notes/${id}`, { method: "DELETE" })
      .then(() => setNotes(prev => prev.filter(n => n.id !== id)));
  };

  return (
    <div style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h1>Notes App</h1>
      <div>
        <input
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="Write a note"
        />
        <button onClick={addNote}>Add Note</button>
      </div>
      <ul>
        {notes.map(note => (
          <li key={note.id}>
            {note.text}
            <button onClick={() => deleteNote(note.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
