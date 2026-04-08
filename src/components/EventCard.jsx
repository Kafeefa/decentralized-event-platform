function EventCard({ event }) {
  return (
    <div className="card">
      <h3>{event.title}</h3>
      <p>📅 {event.date}</p>

      <button style={{ marginTop: "10px" }}>
        Register
      </button>
    </div>
  );
}

export default EventCard;