
function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-heading">
        <p className="section-label">A LITTLE ABOUT ME</p>

        <h2>
          Mengenal lebih dekat <span>perjalanan saya.</span>
        </h2>

        <p className="about-intro">
          Tentang minat, proses belajar, dan hal-hal yang ingin
          terus saya kembangkan.
        </p>
      </div>

      <div className="about-content">
        <div className="about-description">
          <p className="about-greeting">
            Halo! Senang bisa berbagi sedikit cerita tentang saya.
          </p>

          <p>
            Saya merupakan mahasiswa D3 Program Studi Teknologi
            Informasi di Politeknik Negeri Madiun yang memiliki
            ketertarikan pada dunia teknologi, khususnya
            pengembangan website dan aplikasi.
          </p>

          <p>
            Selama perkuliahan, saya mempelajari pemrograman,
            perancangan antarmuka, pengolahan data, serta
            pengembangan aplikasi melalui berbagai proyek.
          </p>

          <p>
            Saya menikmati proses mencoba hal baru, memahami
            bagaimana sebuah aplikasi dibangun, dan memperbaiki
            kemampuan dari setiap pengalaman. Ke depannya, saya
            ingin terus belajar dan mendapatkan pengalaman di
            lingkungan kerja profesional.
          </p>

          <div className="about-signature">
            <span className="about-signature-line"></span>
            <span>Always learning, always growing.</span>
          </div>
        </div>

        <div className="about-side">
          <div className="about-info-card interest-card">
            <div className="about-card-top">
              <span className="about-card-number">01</span>
              <span className="about-card-category">AREA OF INTEREST</span>
            </div>

            <div className="about-card-content">
              <h3>Web Development</h3>
              <p>
                Tertarik membangun website dengan tampilan yang
                menarik, fungsi yang berjalan baik, dan nyaman
                digunakan.
              </p>
            </div>

            <span className="about-card-line"></span>
          </div>

          <div className="about-info-card growth-card">
            <div className="about-card-top">
              <span className="about-card-number">02</span>
              <span className="about-card-category">PERSONAL GROWTH</span>
            </div>

            <div className="about-card-content">
              <h3>Learn & Grow</h3>
              <p>
                Terbuka terhadap hal baru, senang menerima
                masukan, dan ingin terus berkembang melalui
                proses belajar maupun kerja sama tim.
              </p>
            </div>

            <span className="about-card-line"></span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
