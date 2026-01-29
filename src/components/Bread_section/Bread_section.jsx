import "./Bread_section.css";

import bread_1 from "../../assets/bread1.jpg";
import bread_2 from "../../assets/bread2.jpg";

import { RiBreadLine } from "react-icons/ri";

const BreadSection = () => {
  return (
    <div className="BreadSection">
      <div className="container">
        <div className="text-section">
          <h1 className="title-section">OUR BREAD</h1>
          <span className="icon-section">
            <RiBreadLine />
          </span>
          <p className="details-section">
            Here at Restaurant we’re all about the love of beer. New and bold We
            love the smell of fresh baked bread. Each loaf is handmade at the
            crack of dawn, using only the simplest of ingredients to bring out
            smells and flavors that beckon the whole block. Stop by anytime and
            experience simplicity at its finest.
          </p>
        </div>
        <div className="BreadSection-image">
          <img src={bread_1} alt="" />
          <img src={bread_2} alt="" />
        </div>
      </div>
    </div>
  );
};

export default BreadSection;
