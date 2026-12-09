import useNearViewport from "../../hooks/useNearViewport";

// Full-width photo banner with a headline. The background image is only
// requested when the banner is about to scroll into view.
const Banner = ({ id, image, parallax = false, children }) => {
  const [ref, near] = useNearViewport("700px");
  return (
    <section id={id}>
      <div
        ref={ref}
        className={`image-section${parallax ? " parallax" : ""}`}
        style={near ? { backgroundImage: `url(${image})` } : undefined}
      >
        <p data-reveal>{children}</p>
      </div>
    </section>
  );
};

export default Banner;
