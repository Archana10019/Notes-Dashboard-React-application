import { createContext, useState, useEffect } from "react";

export const NoteContext = createContext();
export const NoteProvider = ({ children }) => {
  const [notes, setNotes] = useState([]);

 useEffect(() => {
    const storedNotes = JSON.parse(localStorage.getItem("notes"))
    if (storedNotes) {
      setNotes(storedNotes);
    }
  }, []);


  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

const addNote = (note) => {
    setNotes((prev) => [...prev, note]);
  };

  return (
    <NoteContext.Provider value={{ notes,  addNote }}>
      {children}
    </NoteContext.Provider>
  );
};
