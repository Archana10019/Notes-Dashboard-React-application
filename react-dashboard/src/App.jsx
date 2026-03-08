
import './App.css';
import NoteInput from "./component/NoteInput";
import NoteList from "./component/NoteList";

function App() {
  return (
    <div>
      <h1>Notes Dashboard</h1>

      <NoteInput />
      <NoteList />

    </div>
  );
}

export default App;