import "./Beer_section.css";
import beer_1 from "../../assets/beer_spec.webp";

import { IoBeerOutline } from "react-icons/io5";

const BeerSection = () => {
  return (
    <section className="BeerSection">
      <div className="container">
        <div className="BeerSection-image" data-reveal>
          <img
            src={beer_1}
            alt="A glass of our craft beer"
            width="900"
            height="708"
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="text-section start" data-reveal style={{ "--d": "0.1s" }}>
          <h2 className="title-section">Our Beer</h2>
          <span className="icon-section" aria-hidden="true">
            <IoBeerOutline />
          </span>
          <p className="details-section">
            Here at Simple Table we’re all about the love of beer. New and bold
            flavors enter our doors every week, and we can’t help but show them
            off. While we enjoy the classics, we’re always passionate about
            discovering something new, so stop by and experience our craft at
            its best.
          </p>
        </div>
      </div>
    </section>
  );
};

export default BeerSection;
