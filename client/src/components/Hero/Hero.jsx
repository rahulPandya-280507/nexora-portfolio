import "./Hero.scss";

import heroLogo from "../../assets/images/hero-logo.svg";

const Hero = () => {
  return (
    <section className="hero">
      <div className="container hero__container">
        <div className="hero__content">
          <div className="hero__badge">Available for Freelance Work</div>

          <p className="hero__subtitle">FULL STACK DEVELOPER</p>

          <h1 className="hero__title">
            Building modern digital experiences with clean UI & scalable
            systems.
          </h1>

          <p className="hero__description">
            I craft responsive web applications, interactive user interfaces,
            and scalable full-stack systems focused on performance, design, and
            user experience.
          </p>

          <div className="hero__buttons">
            <button>View Projects</button>

            <button className="secondary">Contact Me</button>
          </div>
        </div>

        <div className="hero__image">
          <img src={heroLogo} alt="Nexora Logo" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
