function EventCard({ event }) {
  return (
    <div>
      <h3>{event.title}</h3>
      <p>{event.date}</p>
    </div>
  );
}

export default EventCard;