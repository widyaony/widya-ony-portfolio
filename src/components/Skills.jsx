
function Skills() {
  return (
    <section className="skills-section" id="skills">
      <div className="skills-heading">
        <p className="section-label">MY INTEREST & TECHNOLOGIES</p>
        <h2>
          Hal yang saya minati dan <span>pelajari.</span>
        </h2>
        <p className="skills-intro">
          Bidang yang ingin saya kembangkan serta berbagai
          teknologi yang pernah saya kenal dan gunakan
          melalui proses belajar maupun proyek perkuliahan.
        </p>
      </div>

      {/* FOKUS MINAT */}
      <div className="interest-section">
        <div className="skills-subheading">
          <span className="skills-subheading-number">01</span>
          <h3>Fokus Minat</h3>
        </div>

        <div className="interest-grid">
          <div className="interest-item">
            <span className="interest-number">01</span>
            <div>
              <h4>Website Development</h4>
              <p>
                Tertarik mempelajari proses membangun website,
                mulai dari struktur, tampilan, hingga
                pengembangan fitur.
              </p>
            </div>
            <span className="interest-arrow">↗</span>
          </div>

          <div className="interest-item">
            <span className="interest-number">02</span>
            <div>
              <h4>UI/UX & Front-end</h4>
              <p>
                Menyukai proses merancang antarmuka dan
                mengembangkan tampilan website yang menarik
                serta nyaman digunakan.
              </p>
            </div>
            <span className="interest-arrow">↗</span>
          </div>

          <div className="interest-item">
            <span className="interest-number">03</span>
            <div>
              <h4>Application Development</h4>
              <p>
                Tertarik mengembangkan aplikasi mobile
                maupun aplikasi berbasis web dengan
                berbagai teknologi.
              </p>
            </div>
            <span className="interest-arrow">↗</span>
          </div>
        </div>
      </div>

      {/* TEKNOLOGI */}
      <div className="technology-section">
        <div className="skills-subheading">
          <span className="skills-subheading-number">02</span>
          <h3>Teknologi yang Pernah Digunakan</h3>
        </div>

        <div className="technology-card">
          <div className="technology-group">
            <h4>Web Development</h4>
            <div className="technology-tags">
              <span>HTML</span>
              <span>CSS</span>
              <span>JavaScript</span>
              <span>Java</span>
            </div>
          </div>

          <div className="technology-group">
            <h4>Programming & Framework</h4>
            <div className="technology-tags">
              <span>Python</span>
              <span>Django</span>
              <span>Dart</span>
              <span>Flutter</span>
              <span>Kotlin</span>
            </div>
          </div>

          <div className="technology-group">
            <h4>Database</h4>
            <div className="technology-tags">
              <span>Firebase</span>
              <span>MySQL</span>
            </div>
          </div>

          <div className="technology-group">
            <h4>Design & Development Tools</h4>
            <div className="technology-tags">
              <span>Figma</span>
              <span>Visual Studio Code</span>
              <span>Android Studio</span>
              <span>GitHub</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;
