import { useState } from "react";
import CreateEvent from "./components/CreateEvent";
import EventCard from "./components/EventCard";
import Navbar from "./components/Navbar";

function App() {
  const [events, setEvents] = useState([]);
  const [view, setView] = useState("");

  const addEvent = (event) => {
    setEvents([...events, event]);
  };

  return (
    <div className="container">
      <Navbar />

      {/* FIRST SCREEN */}
      {view === "" && (
  <div style={{ textAlign: "center", marginTop: "60px" }}>
    <h2>What do you want to do?</h2>

    <div>
      <button onClick={() => setView("create")}>
        ➕ Create Event
      </button>

      <button onClick={() => setView("register")}>
        📝 Register for Event
      </button>
    </div>
  </div>
)}

      {/* CREATE EVENT SCREEN */}
      {view === "create" && (
        <div>
<button 
  onClick={() => setView("")}
  style={{ background: "#e5e7eb", color: "#111", marginBottom: "10px" }}
>
  ⬅ Back
</button>
          <h2>Create Event</h2>
          <CreateEvent addEvent={addEvent} />

          <h2>All Events</h2>
          {events.length === 0 ? (
            <p>No events yet</p>
          ) : (
            events.map((event, index) => (
              <EventCard key={index} event={event} />
            ))
          )}
        </div>
      )}

      {/* REGISTER SCREEN */}
      {view === "register" && (
        <div>
      <button 
        onClick={() => setView("")}
        style={{ background: "#e5e7eb", color: "#111", marginBottom: "10px" }}
      >
      ⬅ Back
      </button>
          <h2>Register for Event</h2>

          {events.length === 0 ? (
            <p>No events available</p>
          ) : (
            events.map((event, index) => (
              <EventCard key={index} event={event} />
            ))
          )}
        </div>
      )}
    </div>
  );
}
  export default App;