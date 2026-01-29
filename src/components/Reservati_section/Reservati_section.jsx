import "./Reservati_section.css";

const ReservatiSection = () => {
  return (
    <div className="ReservatiSection">
      <div className="container">
        <form action="">
          <div className="row">
            <div className="column">
              <input type="text" placeholder="First Name" />
              <input type="text" placeholder="Last Name" />
              <input type="text" placeholder="State" />
              <input type="text" placeholder="Reservation Date" />
            </div>
            <div className="column">
              <input type="text" placeholder="Phone" />
              <input type="text" placeholder="Guest Number" />
              <input type="text" placeholder="Email" />
              <input type="text" placeholder="Subject" />
            </div>
          </div>
        <button>Reserve</button>
        </form>
        <div className="hours">
          <h1>Hours</h1>
          <ul>
            <li>Monday to Friday: 7:30 AM - 11:30 AM</li>
            <li>Saturday & Sunday: 8:00 AM - 9:00 AM</li>
            <li>Monday to Friday: 12:00 PM - 5:00 PM</li>
            <li>Monday to Saturday: 6:00 PM - 1:00 AM</li>
            <li>Sunday to Monday: 5:30 PM - 12:00 AM</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ReservatiSection;
