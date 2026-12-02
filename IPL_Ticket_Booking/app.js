document.addEventListener("DOMContentLoaded", function () {
  const storageKey = "iplTicketBookings";
  const bookingForm = document.getElementById("booking-form");
  const bookingResult = document.getElementById("booking-result");
  const bookingTicketsSection = document.getElementById("booking-tickets-section");
  const bookingTicketsList = document.getElementById("booking-tickets");
  const myBookingsList = document.getElementById("my-bookings-list");
  const bookingsEmpty = document.getElementById("bookings-empty");
  const bookingsError = document.getElementById("bookings-error");

  function readBookings() {
    const savedBookings = localStorage.getItem(storageKey);
    if (!savedBookings) {
      return [];
    }

    const bookings = JSON.parse(savedBookings);
    if (!Array.isArray(bookings)) {
      throw new Error("Saved ticket data is invalid.");
    }
    return bookings;
  }

  function createTicketCard(booking) {
    const card = document.createElement("article");
    card.className = "ticket-card";

    const heading = document.createElement("h3");
    heading.textContent = "IPL Ticket · " + booking.id;
    card.appendChild(heading);

    const details = document.createElement("dl");
    details.className = "ticket-details";
    [
      ["Name", booking.name],
      ["Match", booking.match],
      ["Stand", booking.stand],
      ["Tickets", booking.ticketCount],
      ["Total", new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0
      }).format(booking.total)],
      ["Payment method", booking.payment],
      ["Booked", booking.bookedAt]
    ].forEach(function (item) {
      const row = document.createElement("div");
      const label = document.createElement("dt");
      const value = document.createElement("dd");
      label.textContent = item[0];
      value.textContent = String(item[1]);
      row.append(label, value);
      details.appendChild(row);
    });

    card.appendChild(details);
    return card;
  }

  function renderBookings(bookings) {
    if (myBookingsList) {
      myBookingsList.replaceChildren();
      bookings.forEach(function (booking) {
        myBookingsList.appendChild(createTicketCard(booking));
      });
      if (bookingsEmpty) {
        bookingsEmpty.hidden = bookings.length > 0;
      }
    }

    if (bookingTicketsList && bookingTicketsSection) {
      bookingTicketsList.replaceChildren();
      bookings.forEach(function (booking) {
        bookingTicketsList.appendChild(createTicketCard(booking));
      });
      bookingTicketsSection.hidden = bookings.length === 0;
    }
  }

  function showStorageError() {
    const message = "Could not read or save tickets in this browser. Check browser storage settings and try again.";
    if (bookingsError) {
      bookingsError.textContent = message;
      bookingsError.hidden = false;
    }
    if (bookingResult) {
      bookingResult.textContent = message;
      bookingResult.hidden = false;
    }
  }

  try {
    renderBookings(readBookings());
  } catch (error) {
    showStorageError();
  }

  if (!bookingForm || !bookingResult) {
    return;
  }

  bookingForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const formData = new FormData(bookingForm);
    const match = bookingForm.querySelector("#match");
    const stand = bookingForm.querySelector("#stand");
    const selectedStand = stand.options[stand.selectedIndex];
    const unitPrice = Number(selectedStand.dataset.price);

    if (!Number.isFinite(unitPrice)) {
      bookingResult.textContent = "Could not determine the ticket price. Please select a stand and try again.";
      bookingResult.hidden = false;
      return;
    }

    const ticketCount = Number(formData.get("tickets"));
    const paymentLabels = {
      upi: "UPI",
      card: "Credit/Debit Card",
      netbanking: "Net Banking"
    };
    const booking = {
      id: "IPL-" + Date.now().toString(36).toUpperCase(),
      name: formData.get("name"),
      match: match.options[match.selectedIndex].text,
      stand: selectedStand.text,
      ticketCount: ticketCount,
      total: ticketCount * unitPrice,
      payment: paymentLabels[formData.get("payment")],
      bookedAt: new Date().toLocaleString()
    };

    try {
      const bookings = readBookings();
      bookings.unshift(booking);
      localStorage.setItem(storageKey, JSON.stringify(bookings));
      renderBookings(bookings);
      bookingResult.textContent = "Your ticket is saved on this browser. You can find it again under My Bookings.";
      bookingResult.hidden = false;
    } catch (error) {
      showStorageError();
    }
  });
});
