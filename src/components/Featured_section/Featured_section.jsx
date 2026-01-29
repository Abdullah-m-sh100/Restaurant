import FeaturedSlider from "../Featured_Slider/Featured_Slider";
import "./Featured_section.css";



import { LuSandwich } from "react-icons/lu";

const FeaturedSection = () => {
  return (
    <div className="FeaturedSection">
      <div className="container">
        <div className="text-section">
          <h1 className="title-section">Have a look to our dishes!</h1>
          <span className="icon-section">
            <LuSandwich />
          </span>
          <p className="details-section">
            Each food is handmade at the crack of dawn, using only the simplest
            of ingredients to bring out smells and flavors that beckon the whole
            block. Stop by anytime and experience simplicity at its finest.
          </p>
        </div>
        <div className="FeaturedSection-image">
          <FeaturedSlider/>
        </div>
      </div>
    </div>
  );
};

export default FeaturedSection;
