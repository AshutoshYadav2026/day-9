import { useState } from 'react'
import axios from 'axios'


function App() {

  

   const[notes, setNotes] = useState([
    {
      title : "Note 1",
      description : "This is the first note"
    },
    {
      title : "Note 2",
      description : "This is the second note"
    },
    {
      title : "Note 3",
      description : "This is the third note"
    }
   ]);

   axios.get("http://localhost:3001/api/notes")
   .then((res) => {
    setNotes(res.data.notes);
   })
   .catch((err) => {
    console.log("err", err);
   })
  
  return (
    <> 
      <div className="notes">
        {notes.map(note => {
          return (
            <div className="note">
              <h2>{note.title}</h2>
              <p>{note.description}</p>
            </div>
          )
        })}
      </div>
    </>  
  )
   

}

export default App
