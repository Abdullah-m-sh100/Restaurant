import "./Contact_form.css";

const ContactForm = () => {
  return (
    <section className="ContactForm">
      <div className="container">
        <form className="form-card" action="" data-reveal>
          <div className="form-grid">
            <label className="field">
              <span>Name</span>
              <input type="text" name="name" placeholder="Name" autoComplete="name" required />
            </label>
            <label className="field">
              <span>Email</span>
              <input type="email" name="email" placeholder="Email" autoComplete="email" required />
            </label>
            <label className="field full">
              <span>Subject</span>
              <input type="text" name="subject" placeholder="Subject" />
            </label>
            <label className="field full">
              <span>Message</span>
              <textarea name="message" placeholder="Message" required></textarea>
            </label>
          </div>
          <button type="submit" className="btn btn-primary">
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
};

export default ContactForm;
