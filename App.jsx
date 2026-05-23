import { useState } from "react";
import ActivityItem from "./ActivityItem";

function App() {
  const [activities, setActivities] = useState([
    "Belajar React",
    "Mengerjakan Praktikum",
  ]);
  const [input, setInput] = useState("");

  function handleAdd() {
    if (input.trim() === "") return;
    setActivities([...activities, input]);
    setInput("");
  }

  function handleDelete(item) {
    setActivities(activities.filter((a) => a !== item));
  }

  return (
    <div>
      <h2>Daftar Aktivitas Mahasiswa</h2>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Masukkan aktivitas..."
      />
      <button onClick={handleAdd}>Tambah</button>

      {activities.length === 0 ? (
        <p>Belum ada aktivitas</p>
      ) : (
        <ul>
          {activities.map((item, index) => (
            <ActivityItem
              key={index}
              activity={item}
              onDelete={handleDelete}
            />
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;