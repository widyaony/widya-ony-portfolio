
import profileImage from "../assets/images/profile.jpeg";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <p className="hero-label">
          HELLO, WELCOME TO MY PORTFOLIO
        </p>

        <h1>
          Merangkai ide,
          <br />
          menciptakan <span>pengalaman digital.</span>
        </h1>

        <p className="hero-description">
          Halo, saya Widya Ony Yusnita Rahayu.
          Mahasiswa Teknologi Informasi yang memiliki minat
          pada pengembangan website, desain antarmuka, dan
          teknologi digital. Saat ini, saya ingin terus
          mengembangkan kemampuan di bidang web development
          dan memperluas pengalaman melalui proyek maupun
          kerja sama tim.
        </p>

        <div className="hero-actions">
          <a href="#projects" className="button-primary">
            Jelajahi Proyek <span>↗</span>
          </a>

          <a href="#about" className="button-secondary">
            Kenali Saya
          </a>
        </div>
      </div>

      <div className="hero-visual">
        <div className="hero-photo-frame">
          <img
            src={profileImage}
            alt="Foto profil Widya"
            className="hero-photo"
          />
        </div>

        <p className="hero-note">
          Curious mind, growing every day.
        </p>
      </div>
    </section>
  );
}

export default Hero;
