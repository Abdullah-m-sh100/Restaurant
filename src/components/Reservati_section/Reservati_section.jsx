import "./Reservati_section.css";

const HOURS = [
  ["Monday to Friday", "7:30 AM – 11:30 AM"],
  ["Saturday & Sunday", "8:00 AM – 9:00 AM"],
  ["Monday to Friday", "12:00 PM – 5:00 PM"],
  ["Monday to Saturday", "6:00 PM – 1:00 AM"],
  ["Sunday to Monday", "5:30 PM – 12:00 AM"],
];

const ReservatiSection = () => {
  return (
    <section className="ReservatiSection">
      <div className="container">
        <form className="form-card" action="" data-reveal>
          <div className="form-grid">
            <label className="field">
              <span>First name</span>
              <input type="text" name="firstName" placeholder="First Name" autoComplete="given-name" required />
            </label>
            <label className="field">
              <span>Last name</span>
              <input type="text" name="lastName" placeholder="Last Name" autoComplete="family-name" required />
            </label>
            <label className="field">
              <span>Phone</span>
              <input type="tel" name="phone" placeholder="Phone" autoComplete="tel" required />
            </label>
            <label className="field">
              <span>Email</span>
              <input type="email" name="email" placeholder="Email" autoComplete="email" required />
            </label>
            <label className="field">
              <span>Reservation date</span>
              <input type="date" name="date" required />
            </label>
            <label className="field">
              <span>Guests</span>
              <input type="number" name="guests" placeholder="Guest Number" min="1" max="20" inputMode="numeric" required />
            </label>
            <label className="field">
              <span>State</span>
              <input type="text" name="state" placeholder="State" autoComplete="address-level1" />
            </label>
            <label className="field">
              <span>Subject</span>
              <input type="text" name="subject" placeholder="Subject" />
            </label>
          </div>
          <button type="submit" className="btn btn-primary">
            Reserve
          </button>
        </form>

        <aside className="hours" data-reveal style={{ "--d": "0.1s" }}>
          <h2>Hours</h2>
          <ul>
            {HOURS.map(([days, time], i) => (
              <li key={i}>
                <span className="days">{days}</span>
                <span className="time">{time}</span>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
};

export default ReservatiSection;
