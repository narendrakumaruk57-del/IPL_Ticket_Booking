
function MatchCard({ match, onBook }) {
  return (
    <div className="match-card">
      <h2>
        {match.teamA} vs {match.teamB}
      </h2>

      <p>
        <strong>Date:</strong> {match.date}
      </p>

      <p>
        <strong>Venue:</strong> {match.venue}
      </p>

      <p>
        <strong>Ticket Price:</strong> ₹{match.price}
      </p>

      <p>
        <strong>Available Seats:</strong>{" "}
        {match.available_seats}
      </p>

      <button
        onClick={onBook}
        disabled={match.available_seats <= 0}
      >
        {match.available_seats <= 0
          ? "Sold Out"
          : "Book Tickets"}
      </button>
    </div>
  );
}

export default MatchCard;
s