function MatchCard({ match, onBook }) {
  return (
    <article className="match-card">
      <div className="match-header">
        <span className="match-date">{match.date}</span>
        <span className="match-venue">{match.venue}</span>
      </div>
      <h3>{match.teamA} vs {match.teamB}</h3>
      <p className="price">Starting at ₹{match.price}</p>
      <button type="button" onClick={() => onBook(match)}>
        Book Ticket
      </button>
    </article>
  );
}

export default MatchCard;