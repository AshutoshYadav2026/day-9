import { useState, useEffect } from "react";
import axios from "axios";
import { use } from "react";

function App() {
  const [notes, setNotes] = useState([]);

  function fetchNote() {
    axios
      .get("http://localhost:3001/api/notes")
      .then((res) => {
        setNotes(res.data.notes);
      })
      .catch((err) => {
        console.log("err", err);
      });
  }

  function handleCreateNote(e) {
    e.preventDefault();
    const {title, description} = e.target.elements;
    axios
      .post("http://localhost:3001/api/notes", {
        title: title.value,
        description: description.value,
      })
      .then((res) => {
        console.log("res", res);
        fetchNote();
      })
      .catch((err) => {
        console.log("err", err);
      });
  }

  function handleDeleteNote(id) {
    axios
      .delete(`http://localhost:3001/api/notes/${id}`)
      .then((res) => {
        console.log("res", res);
        fetchNote();
      })
      .catch((err) => {
        console.log("err", err);
      });
  }

  function handleUpdateNote(id) {
    const description = prompt("Enter new description");
    axios
      .patch(`http://localhost:3001/api/notes/${id}`, {
        description,
      })
      .then((res) => {
        console.log("res", res);
        fetchNote();
      })
      .catch((err) => {
        console.log("err", err);
      });
  }

  useEffect(() => {
    fetchNote();
  }, []);

  return (
    <>
      <form className="note-create-form" onSubmit={handleCreateNote}>
         <input type="text" name="title" placeholder="text"/>
         <input type="text" name="description" placeholder="description"/>
          <button type="submit">Create Note</button>
      </form>
      <div className="notes">
        {notes.map((note) => {
          return (
            <div className="note">
              <h2>{note.title}</h2>
              <p>{note.description}</p>
              <button onClick={() => {handleUpdateNote(note._id)}}>Update Description</button>
              <button onClick={() => {handleDeleteNote(note._id)}}>Delete</button>
            </div>
          );
        })}
      </div>
    </>
  );
}

export default App;
