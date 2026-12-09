import "./Hero.css";
import heroImg from "../../assets/steak.webp";

const Hero = () => {
  return (
    <section className="Hero" id="hero">
      {/* <img> (not a CSS background) so the browser can prioritise the LCP image */}
      <img
        className="hero-bg"
        src={heroImg}
        alt=""
        width="1600"
        height="1200"
        fetchPriority="high"
        decoding="async"
      />
      <div className="hero-texts">
        <span className="hero-kicker">Denver, Colorado</span>
        <h1>Simple Table</h1>
        <p>&ldquo; Best in the city &rdquo;</p>
        <div className="hero-actions">
          <a className="btn btn-primary" href="#reservati">
            Reserve a table
          </a>
          <a className="btn btn-ghost" href="#menu">
            View the menu
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
