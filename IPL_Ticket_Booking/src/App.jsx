
import { useCallback, useEffect, useState } from "react";
import { supabase } from "./supabase";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import MatchCard from "./components/MatchCard";
import "./App.css";

function App() {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");

  // Fetch matches from Supabase
  const fetchMatches = useCallback(async () => {
    setLoading(true);
    setErrorMsg("");

    const { data, error } = await supabase
      .from("matches")
      .select("*")
      .order("id", { ascending: true });

    if (error) {
      console.error("Supabase Error:", error.message);
      setErrorMsg(error.message);
      setLoading(false);
      return;
    }

    console.log("SUPABASE MATCHES:", data);

    setMatches(data || []);
    setLoading(false);
  }, []);

  // Load matches and listen for database changes
  useEffect(() => {
    fetchMatches();

    const channel = supabase
      .channel("matches-changes")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "matches",
        },
        () => {
          fetchMatches();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [fetchMatches]);

  // Book one ticket
  const handleBooking = async (match) => {
    const customerName = window.prompt("Enter your name:");

    if (!customerName || !customerName.trim()) {
      return;
    }

    if (match.available_seats <= 0) {
      alert("Sorry! Tickets are sold out.");
      return;
    }

    const { error: bookingError } = await supabase
      .from("bookings")
      .insert([
        {
          match_id: match.id,
          customer_name: customerName.trim(),
          seats: 1,
        },
      ]);

    if (bookingError) {
      console.error("Booking Error:", bookingError.message);
      alert("Booking failed: " + bookingError.message);
      return;
    }

    const { error: updateError } = await supabase
      .from("matches")
      .update({
        available_seats: match.available_seats - 1,
      })
      .eq("id", match.id);

    if (updateError) {
      console.error("Seat Update Error:", updateError.message);
      alert(
        "Booking was saved, but seat count update failed. Please contact the administrator."
      );
      return;
    }

    alert("Ticket booked successfully!");

    fetchMatches();
  };

  return (
    <div className="App">
      <Navbar />

      <Hero />

      <main className="matches-container">
        <h1>Upcoming IPL Matches</h1>

        {loading && <p>Loading matches...</p>}

        {errorMsg && (
          <p className="error-message">
            Error: {errorMsg}
          </p>
        )}

        {!loading && !errorMsg && matches.length === 0 && (
          <p>No matches available.</p>
        )}

        <div className="matches-grid">
          {matches.map((match) => (
            <MatchCard
              key={match.id}
              match={{
                ...match,
                teamA: match.team1,
                teamB: match.team2,
                date: match.match_date,
              }}
              onBook={() => handleBooking(match)}
            />
          ))}
        </div>
      </main>
    </div>
  );
}

export default App;
