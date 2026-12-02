function Navbar({ selectedTeam, onResetFilter }) {
  return (
    <nav className="navbar">
      <div className="brand" onClick={onResetFilter}>
        IPL Ticket Hub
      </div>
      <div className="nav-status">
        {selectedTeam ? `Filtered: ${selectedTeam}` : "All Matches"}
      </div>
    </nav>
  );
}

export default Navbar;