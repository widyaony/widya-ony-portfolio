
import kospredictImage from "../assets/images/projects/kospredict.png";
import nusagoImage from "../assets/images/projects/nusago.png";

import berandaImage from "../assets/images/projects/smart-irrigation/beranda.webp";
import monitoringImage from "../assets/images/projects/smart-irrigation/monitoring.webp";
import cuacaImage from "../assets/images/projects/smart-irrigation/cuaca.webp";
import irigasiImage from "../assets/images/projects/smart-irrigation/irigasi.webp";
import riwayatImage from "../assets/images/projects/smart-irrigation/riwayat.webp";

function Projects() {
  return (
    <section className="projects-section" id="projects">
      <div className="projects-heading">
        <p className="section-label">MY SELECTED WORK</p>
        <h2>
          Beberapa hal yang <span>pernah saya buat.</span>
        </h2>
        <p className="projects-intro">
          Beberapa proyek perkuliahan yang menjadi bagian
          dari proses belajar, mencoba teknologi baru,
          dan mengembangkan kemampuan saya.
        </p>
      </div>

      <div className="projects-grid">

        {/* NUSAGO */}
        <article className="project-card">
          <div className="project-visual nusago-visual">
            <img
              src={nusagoImage}
              alt="Tampilan proyek UI/UX NusaGo"
              className="project-image"
            />
            <span className="project-index">01 / UI UX DESIGN</span>
          </div>

          <div className="project-info">
            <div className="project-tags">
              <span>UI/UX Design</span>
              <span>Figma</span>
            </div>

            <h3>NusaGo</h3>

            <p>
              Proyek perancangan antarmuka aplikasi bertema
              perjalanan yang dibuat sebagai bagian dari
              tugas perkuliahan. Proyek ini berfokus pada
              desain tampilan dan pengalaman pengguna dalam
              menggunakan layanan transportasi.
            </p>

            <a
              href="https://nusago-portfolio.vercel.app/"
              target="_blank"
              rel="noreferrer"
              className="project-link"
            >
              Lihat Proyek <span>↗</span>
            </a>
          </div>
        </article>

        {/* KOSPREDICT MDN */}
        <article className="project-card">
          <div className="project-visual kospredict-visual">
            <img
              src={kospredictImage}
              alt="Dashboard aplikasi KosPredict MDN"
              className="project-image"
            />
            <span className="project-index">
              02 / WEB APPLICATION
            </span>
          </div>

          <div className="project-info">
            <div className="project-tags">
              <span>Python</span>
              <span>Django</span>
              <span>Machine Learning</span>
            </div>

            <h3>KosPredict MDN</h3>

            <p>
              Aplikasi web untuk memprediksi dan menganalisis
              harga kos di Kota Madiun berdasarkan beberapa
              kriteria, seperti jarak dari pusat kota,
              fasilitas AC, dan rating kos.
            </p>

            <a
              href="https://kospredict-mdn.vercel.app/"
              target="_blank"
              rel="noreferrer"
              className="project-link"
            >
            Lihat Proyek <span>↗</span>
            </a>
          </div>
        </article>
        
{/* SMART IRRIGATION */}
<article className="project-card irrigation-project-card">
  <div className="project-visual irrigation-visual">
    <img
      src={berandaImage}
      alt="Halaman Beranda aplikasi Smart Irrigation"
      className="project-image irrigation-main-image"
    />

    <span className="project-index">
      03 / MOBILE APPLICATION
    </span>
  </div>

  <div className="project-info">
    <div className="project-tags">
      <span>Flutter</span>
      <span>Firebase</span>
      <span>IoT</span>
    </div>

    <h3>Smart Irrigation</h3>

    <p>
      Aplikasi mobile untuk memantau kondisi tanaman
      dan mengendalikan sistem irigasi. Aplikasi
      dikembangkan menggunakan Flutter dengan
      integrasi Firebase dan perangkat ESP32-S3.
    </p>

    <div className="irrigation-gallery">
      <p className="gallery-label">
        Tampilan aplikasi · 5 halaman
      </p>

      <div className="irrigation-gallery-grid">
        <img
          src={monitoringImage}
          alt="Halaman Monitoring Smart Irrigation"
        />

        <img
          src={cuacaImage}
          alt="Halaman Cuaca Smart Irrigation"
        />

        <img
          src={irigasiImage}
          alt="Halaman Irigasi Smart Irrigation"
        />

        <img
          src={riwayatImage}
          alt="Halaman Riwayat Smart Irrigation"
        />
      </div>
    </div>

    <div className="project-actions">
  <span className="project-status">
    Project Perkuliahan
  </span>

  <a
    href="https://github.com/widyaony/smart-irrigation-app"
    target="_blank"
    rel="noopener noreferrer"
    className="project-link"
  >
    Lihat Source Code <span>↗</span>
  </a>
</div>
  </div>
</article>


      </div>
    </section>
  );
}

export default Projects;
