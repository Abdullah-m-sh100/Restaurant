import "./Contact.css";

import { FaTwitter } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import { TfiGithub } from "react-icons/tfi";

const SOCIALS = [
  { label: "Twitter", icon: FaTwitter },
  { label: "LinkedIn", icon: FaLinkedinIn },
  { label: "Email", icon: MdEmail },
  { label: "GitHub", icon: TfiGithub },
];

const Contact = () => {
  return (
    <section className="Contact" id="contact">
      <div className="contact-info">
        <div className="follow" data-reveal>
          <h2>Follow</h2>
          <div className="apps">
            {SOCIALS.map((s) => {
              const Icon = s.icon;
              return (
                <span key={s.label} role="img" aria-label={s.label}>
                  <Icon />
                </span>
              );
            })}
          </div>
        </div>
        <div className="number" data-reveal style={{ "--d": "0.1s" }}>
          <h2>Or dial</h2>
          <p>+(941) 883-335-6524</p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
