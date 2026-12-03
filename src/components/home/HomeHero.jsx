import { flowers } from '../../data/flowers.js'
import heroDesktop from "../../assets/flowers/hero-coral-flower.png";
import heroTablet from "../../assets/flowers/hero-coral-flower-tablet.png";
import heroMobile from "../../assets/flowers/hero-hero-coral-flower-mobile.png";

function HomeHero() {
  return (
    <section className="home-hero">
      <h1>
        Our Blooms<sup>®</sup>
      </h1>
      <div className="hero-photo-wrap">
        <picture>
          <source
            media="(min-width: 1024px)"
            srcSet={heroDesktop}
          />
          <source
            media="(min-width: 768px)"
            srcSet={heroTablet}
          />
          <img
            src={heroMobile}
            alt="A soft coral flower in a glass vase"
            style={{ width: "100%", height: "auto" }}
          />
        </picture>
      </div>
    </section>
  );
}

export default HomeHero
