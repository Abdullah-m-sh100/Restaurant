import "./About.css";
import about_1 from "../../assets/kabob.webp";
import about_2 from "../../assets/limes.webp";
import about_3 from "../../assets/radish.webp";
import about_4 from "../../assets/corn.webp";

import { IoIosRestaurant } from "react-icons/io";

const photos = [
  { src: about_1, alt: "Grilled kabobs on skewers", w: 576, h: 396 },
  { src: about_2, alt: "Fresh limes", w: 259, h: 194 },
  { src: about_3, alt: "Fresh radishes", w: 576, h: 453 },
  { src: about_4, alt: "Grilled corn", w: 600, h: 400 },
];

const About = () => {
  return (
    <section className="About" id="about">
      <div className="container">
        <div className="text-section start" data-reveal>
          <h2 className="title-section">About Us</h2>
          <span className="icon-section" aria-hidden="true">
            <IoIosRestaurant />
          </span>
          <p className="details-section">
            Simple Table is a place for simplicity. Good food, good beer, and good
            service. Simple is the name of the game, and we’re good at finding
            it in all the right places, even in your dining experience. We’re a
            small group from Denver, Colorado who make simple food possible.
            Come join us and see what simplicity tastes like.
          </p>
        </div>
        <div className="about-image">
          {photos.map((p, i) => (
            <img
              key={p.src}
              src={p.src}
              alt={p.alt}
              width={p.w}
              height={p.h}
              loading="lazy"
              decoding="async"
              data-reveal
              style={{ "--d": `${i * 0.09}s` }}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
