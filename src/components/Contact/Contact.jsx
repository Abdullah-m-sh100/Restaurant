import "./Contact.css";

import { FaTwitter } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import { TfiGithub } from "react-icons/tfi";

const Contact = () => {
  return (
    <div className="Contact" id="contact">
      <div className="contact-info">
        <div className="follow">
          <h1>FOLLOW</h1>
          <div className="apps">
            <span>
              <FaTwitter />
            </span>
            <span>
              <FaLinkedinIn />
            </span>
            <span>
              <MdEmail />
            </span>
            <span>
              <TfiGithub />
            </span>
          </div>
        </div>
        <div className="number">
          <h1>OR DIAL</h1>
          <p>+(941) 883-335-6524</p>
        </div>
      </div>
    </div>
  );
};

export default Contact;
