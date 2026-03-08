import { useState,useRef,useEffect, useContext } from "react"; 
import { NoteContext } from "../context/NoteContext";

const NoteInput = () => {
  const { addNote } = useContext(NoteContext);  
  const [input, setInput] = useState("");
   const inputRef = useRef(null);

useEffect(() => {
    inputRef.current.focus();
  }, []);


  const handleSubmit = ()=>{
    if (input.trim() === "") return;
    addNote(input);
    setInput("");   
  }
    return (    
        <div>
            <input
             ref={inputRef}
            type="text"
            value={input}
            placeholder="entre notee.."
            onChange={(e) => setInput(e.target.value)}
            />
            <button onClick={handleSubmit}>Add Note</button>    

        </div>
    )
}
export default NoteInput