function Hero({ totalMatches }) {
  return (
    <header className="hero">
      <h1>Book Your IPL Match Tickets</h1>
      <p>Pick a fixture, choose your seat tier, and reserve instantly.</p>
      <span className="badge">{totalMatches} Upcoming Matches</span>
    </header>
  );
}

export default Hero;