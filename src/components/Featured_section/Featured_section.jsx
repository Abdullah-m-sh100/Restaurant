import { lazy, Suspense } from "react";
import "./Featured_section.css";
import useNearViewport from "../../hooks/useNearViewport";

import { LuSandwich } from "react-icons/lu";

// Swiper is heavy and sits far below the fold: split it into its own chunk
// and only fetch it when the slider is about to scroll into view.
const FeaturedSlider = lazy(() => import("../Featured_Slider/Featured_Slider"));

const Skeleton = () => <div className="slider-skeleton" aria-hidden="true" />;

const FeaturedSection = () => {
  const [sliderRef, nearSlider] = useNearViewport("500px");
  return (
    <section className="FeaturedSection">
      <div className="container">
        <div className="text-section start" data-reveal>
          <h2 className="title-section">Have a look to our dishes!</h2>
          <span className="icon-section" aria-hidden="true">
            <LuSandwich />
          </span>
          <p className="details-section">
            Each food is handmade at the crack of dawn, using only the simplest
            of ingredients to bring out smells and flavors that beckon the whole
            block. Stop by anytime and experience simplicity at its finest.
          </p>
        </div>
        <div
          ref={sliderRef}
          className="FeaturedSection-image"
          data-reveal
          style={{ "--d": "0.1s" }}
        >
          {nearSlider ? (
            <Suspense fallback={<Skeleton />}>
              <FeaturedSlider />
            </Suspense>
          ) : (
            <Skeleton />
          )}
        </div>
      </div>
    </section>
  );
};

export default FeaturedSection;
