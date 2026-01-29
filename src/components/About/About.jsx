import "./About.css";
import about_1 from "../../assets/kabob.jpg";
import about_2 from "../../assets/limes.jpg";
import about_3 from "../../assets/radish.jpg";
import about_4 from "../../assets/corn.jpg";

import { IoIosRestaurant } from "react-icons/io";

const About = () => {
  return (
    <div className="About" id="about">
      <div className="container">
        <div className="text-section">
          <h1 className="title-section">About Us</h1>
          <span className="icon-section">
            <IoIosRestaurant />
          </span>
          <p className="details-section">
            Restaurant is a place for simplicity. Good food, good beer, and good
            service. Simple is the name of the game, and we’re good at finding
            it in all the right places, even in your dining experience. We’re a
            small group from Denver, Colorado who make simple food possible.
            Come join us and see what simplicity tastes like.
          </p>
        </div>
        <div className="about-image">
          <img src={about_1} alt="" />
          <img src={about_2} alt="" />
          <img src={about_3} alt="" />
          <img src={about_4} alt="" />
        </div>
      </div>
    </div>
  );
};

export default About;
