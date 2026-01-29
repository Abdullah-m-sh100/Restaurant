import './Contact_form.css'

const ContactForm = () => {
  return (
    <div className="ContactForm">
      <div className="container">
        <form action="">
          <div className="row">
            <div className="column">
              <input type="text" placeholder="Name" />
              <input type="email" placeholder="Email" />
              <input type="text" placeholder="Subject" />
            </div>
            <div className="column">
              <textarea name="" id="" placeholder="Message"></textarea>
            </div>
          </div>
          <button>Send Message</button>
        </form>
      </div>
    </div>
  );
};

export default ContactForm;
