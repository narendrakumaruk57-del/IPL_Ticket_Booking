import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import MatchCard from "./components/MatchCard";
import "./App.css";

const MATCHES = [
  { id: 1, teamA: "RCB", teamB: "CSK", date: "Apr 12, 7:30 PM", venue: "M. Chinnaswamy Stadium", price: 1500 },
  { id: 2, teamA: "MI", teamB: "KKR", date: "Apr 15, 7:30 PM", venue: "Wankhede Stadium", price: 1200 },
  { id: 3, teamA: "RR", teamB: "DC", date: "Apr 18, 3:30 PM", venue: "Sawai Mansingh Stadium", price: 900 },
  { id: 4, teamA: "SRH", teamB: "PBKS", date: "Apr 21, 7:30 PM", venue: "Rajiv Gandhi International Stadium", price: 1000 },
  { id: 5, teamA: "GT", teamB: "LSG", date: "Apr 22, 7:30 PM", venue: "Narendra Modi Stadium", price: 1300 },
  { id: 6, teamA: "DC", teamB: "RR", date: "Apr 25, 7:30 PM", venue: "Arun Jaitley Stadium", price: 1000 },
  { id: 7, teamA: "CSK", teamB: "MI", date: "Apr 28, 7:30 PM", venue: "M. A. Chidambaram Stadium", price: 1400 },
  { id: 8, teamA: "KKR", teamB: "RCB", date: "May 1, 7:30 PM", venue: "Eden Gardens", price: 1600 },
  { id: 9, teamA: "PBKS", teamB: "SRH", date: "May 4, 7:30 PM", venue: "Punjab Cricket Association IS Bindra Stadium", price: 1250 },
  { id: 10, teamA: "LSG", teamB: "GT", date: "May 7, 7:30 PM", venue: "BRSABV Ekana Cricket Stadium", price: 1350 },
  { id: 11, teamA: "RCB", teamB: "MI", date: "May 10, 7:30 PM", venue: "M. Chinnaswamy Stadium", price: 1500 },
  { id: 12, teamA: "CSK", teamB: "KKR", date: "May 13, 7:30 PM", venue: "M. A. Chidambaram Stadium", price: 1400 },
  { id: 13, teamA: "RR", teamB: "PBKS", date: "May 16, 7:30 PM", venue: "Sawai Mansingh Stadium", price: 900 },
  { id: 14, teamA: "SHR", teamB: "LSG", date: "May 19, 7:30 PM", venue: "ECG Stadium", price: 1100 },
  { id: 15, teamA: "GT", teamB: "DC", date: "May 22, 7:30 PM", venue: "Narendra Modi Stadium", price: 1300 },
  { id: 16, teamA: "DC", teamB: "CSK", date: "May 25, 7:30 PM", venue: "Arun Jaitley Stadium", price: 1000 },
  { id: 17, teamA: "MI", teamB: "RR", date: "May 28, 7:30 PM", venue: "Wankhede Stadium", price: 1200 },
  { id: 18, teamA: "KKR", teamB: "SHR", date: "May 31, 7:30 PM", venue: "Eden Gardens", price: 1600 },
  { id: 19, teamA: "PBKS", teamB: "GT", date: "Jun 3, 7:30 PM", venue: "Punjab Cricket Association IS Bindra Stadium", price: 1250 },
  { id: 20, teamA: "LSG", teamB: "RCB", date: "Jun 6, 7:30 PM", venue: "BRSABV Ekana Cricket Stadium", price: 1350 }

];

function App() {
  const [bookedMatch, setBookedMatch] = useState(null);
  const [ticketCount, setTicketCount] = useState(1);

  function handleBook(match) {
    setBookedMatch(match);
    setTicketCount(1);
  }

  function handleReset() {
    setBookedMatch(null);
  }

  return (
    <div className="app">
      <Navbar
        selectedTeam={bookedMatch ? `${bookedMatch.teamA} vs ${bookedMatch.teamB}` : null}
        onResetFilter={handleReset}
      />
      <Hero totalMatches={MATCHES.length} />

      <main className="match-grid">
        {MATCHES.map((match) => (
          <MatchCard key={match.id} match={match} onBook={handleBook} />
        ))}
      </main>

      {bookedMatch && (
        <section className="booking-box">
          <h2>Booking Selection</h2>
          <p>
            <strong>{bookedMatch.teamA} vs {bookedMatch.teamB}</strong> — {bookedMatch.venue}
          </p>
          <div className="counter">
            <button type="button" onClick={() => setTicketCount((c) => Math.max(1, c - 1))}>
              -
            </button>
            <span>{ticketCount} Ticket(s)</span>
            <button type="button" onClick={() => setTicketCount((c) => c + 1)}>
              +
            </button>
          </div>
          <p>Total: ₹{bookedMatch.price * ticketCount}</p>
        </section>
      )}
    </div>
  );
}

export default App;