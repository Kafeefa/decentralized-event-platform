import { useState } from "react";

function CreateEvent({ addEvent }) {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");

  const handleSubmit = () => {
    if (!title || !date) return;

    addEvent({ title, date });
    setTitle("");
    setDate("");
  };

  return (
  <div style={{ textAlign: "center" }}>
    <input
      type="text"
      placeholder="Event title"
      value={title}
      onChange={(e) => setTitle(e.target.value)}
    />

    <input
      type="date"
      value={date}
      onChange={(e) => setDate(e.target.value)}
    />

    <br />

    <button onClick={handleSubmit}>Add Event</button>
  </div>
);
}

export default CreateEvent;