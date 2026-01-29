import "./Beer_section.css";
import beer_1 from "../../assets/beer_spec.jpg";

import { IoBeerOutline } from "react-icons/io5";

const BeerSection = () => {
  return (
    <div className="BeerSection">
      <div className="container">
        <div className="BeerSection-image">
          <img src={beer_1} alt="" />
        </div>
        <div className="text-section">
          <h1 className="title-section">OUR BEER</h1>
          <span className="icon-section">
            <IoBeerOutline />
          </span>
          <p className="details-section">
            Here at Restaurant we’re all about the love of beer. New and bold
            flavors enter our doors every week, and we can’t help but show them
            off. While we enjoy the classics, we’re always passionate about
            discovering something new, so stop by and experience our craft at
            its best.
          </p>
        </div>
      </div>
    </div>
  );
};

export default BeerSection;
