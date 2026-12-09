import "./Bread_section.css";

import bread_1 from "../../assets/bread1.jpg";
import bread_2 from "../../assets/bread2.webp";

import { RiBreadLine } from "react-icons/ri";

const BreadSection = () => {
  return (
    <section className="BreadSection">
      <div className="container">
        <div className="text-section start" data-reveal>
          <h2 className="title-section">Our Bread</h2>
          <span className="icon-section" aria-hidden="true">
            <RiBreadLine />
          </span>
          <p className="details-section">
            We love the smell of fresh baked bread. Each loaf is handmade at the
            crack of dawn, using only the simplest of ingredients to bring out
            smells and flavors that beckon the whole block. Stop by anytime and
            experience simplicity at its finest.
          </p>
        </div>
        <div className="BreadSection-image">
          <img
            src={bread_1}
            alt="Freshly baked loaf of bread"
            width="709"
            height="765"
            loading="lazy"
            decoding="async"
            data-reveal
          />
          <img
            src={bread_2}
            alt="Handmade bread rolls"
            width="700"
            height="700"
            loading="lazy"
            decoding="async"
            data-reveal
            style={{ "--d": "0.12s" }}
          />
        </div>
      </div>
    </section>
  );
};

export default BreadSection;
