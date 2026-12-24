
import { useState } from "react";

import expo1 from "../assets/images/experience/expo-campus/expo-1.jpeg";
import expo2 from "../assets/images/experience/expo-campus/expo-2.jpeg";
import expo3 from "../assets/images/experience/expo-campus/expo-3.jpeg";
import expoCertificate from "../assets/images/experience/expo-campus/sertifikat-expo.jpeg";

import hima1 from "../assets/images/experience/himatif/himatif-1.JPG";
import hima2 from "../assets/images/experience/himatif/himatif-2.JPG";
import himaCertificate from "../assets/images/experience/himatif/sertifikat-himatif.png";

import workshopCertificate from "../assets/images/experience/workshop/sertifikat-workshop.png";

function Experience() {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <section className="experience-section" id="experience">
      <div className="experience-heading">
        <p className="section-label">BEYOND THE CLASSROOM</p>
        <h2>
          Pengalaman & <span>aktivitas.</span>
        </h2>
        <p className="experience-intro">
          Berbagai kegiatan yang memberikan pengalaman,
          wawasan, dan kesempatan untuk terus berkembang.
        </p>
      </div>

      <div className="experience-list">

        {/* EXPO CAMPUS */}
        <article className="experience-card">
          <div className="experience-card-heading">
            <div>
              <span className="experience-category">01 / VOLUNTEER</span>
              <h3>Volunteer Expo Campus</h3>
            </div>
            <span className="experience-number">01</span>
          </div>

          <p className="experience-description">
            Berpartisipasi dalam kegiatan Expo Campus melalui
            kunjungan promosi ke SMA/SMK untuk memperkenalkan
            Politeknik Negeri Madiun kepada calon mahasiswa.
          </p>

          <div className="experience-gallery">
            <p className="experience-gallery-label">
              Dokumentasi kegiatan
            </p>

            <div className="experience-photo-grid">
              {[expo1, expo2, expo3].map((image, index) => (
                <button
                  className="experience-image-button"
                  key={index}
                  onClick={() => setSelectedImage(image)}
                  aria-label={`Perbesar dokumentasi Expo Campus ${index + 1}`}
                >
                  <img
                    src={image}
                    alt={`Dokumentasi Expo Campus ${index + 1}`}
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="experience-certificate">
            <p className="experience-gallery-label">
              Sertifikat kegiatan
            </p>
            <button
              className="certificate-button"
              onClick={() => setSelectedImage(expoCertificate)}
              aria-label="Perbesar sertifikat Expo Campus"
            >
              <img
                src={expoCertificate}
                alt="Sertifikat Volunteer Expo Campus"
              />
              <span>Lihat sertifikat <span>↗</span></span>
            </button>
          </div>
        </article>

        {/* HIMA */}
        <article className="experience-card">
          <div className="experience-card-heading">
            <div>
              <span className="experience-category">02 / ORGANIZATION</span>
              <h3>Kegiatan HIMA</h3>
            </div>
            <span className="experience-number">02</span>
          </div>

          <p className="experience-description">
            Terlibat dalam kegiatan Himpunan Mahasiswa Teknologi Informasi 
            sebagai bagian dari pengalaman berorganisasi dan berpartisipasi
            dalam kegiatan kampus.
          </p>

          <div className="experience-gallery">
            <p className="experience-gallery-label">
              Dokumentasi kegiatan
            </p>

            <div className="experience-photo-grid hima-photo-grid">
              {[hima1, hima2].map((image, index) => (
                <button
                  className="experience-image-button"
                  key={index}
                  onClick={() => setSelectedImage(image)}
                  aria-label={`Perbesar dokumentasi HIMA ${index + 1}`}
                >
                  <img
                    src={image}
                    alt={`Dokumentasi kegiatan HIMA ${index + 1}`}
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="experience-certificate">
            <p className="experience-gallery-label">
              Sertifikat kegiatan
            </p>
            <button
              className="certificate-button"
              onClick={() => setSelectedImage(himaCertificate)}
              aria-label="Perbesar sertifikat HIMA"
            >
              <img
                src={himaCertificate}
                alt="Sertifikat kegiatan HIMA"
              />
              <span>Lihat sertifikat <span>↗</span></span>
            </button>
          </div>
        </article>

        {/* WORKSHOP */}
        <article className="experience-card">
          <div className="experience-card-heading">
            <div>
              <span className="experience-category">
                03 / LEARNING & DEVELOPMENT
              </span>
              <h3>Workshop & Pelatihan</h3>
            </div>
            <span className="experience-number">03</span>
          </div>

          <p className="experience-description">
            Mengikuti Workshop Journalistic, Broadcasting & Content
            Creating yang diselenggarakan dalam rangka RRI Fest LPP
            RRI Madiun. Kegiatan ini menjadi kesempatan untuk
            mengenal lebih jauh dunia jurnalistik, penyiaran, dan
            pembuatan konten.
          </p>

          <div className="experience-certificate">
            <p className="experience-gallery-label">
              Sertifikat pelatihan
            </p>
            <button
              className="certificate-button"
              onClick={() => setSelectedImage(workshopCertificate)}
              aria-label="Perbesar sertifikat workshop"
            >
              <img
                src={workshopCertificate}
                alt="Sertifikat Workshop dan Pelatihan"
              />
              <span>Lihat sertifikat <span>↗</span></span>
            </button>
          </div>
        </article>

      </div>

      <div className="experience-note">
        <span></span>
        <p>
          Terus belajar, mencoba hal baru, dan berkembang
          melalui setiap pengalaman.
        </p>
      </div>

      {/* IMAGE LIGHTBOX */}
      {selectedImage && (
        <div
          className="experience-lightbox"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="lightbox-close"
            onClick={() => setSelectedImage(null)}
            aria-label="Tutup gambar"
          >
            ×
          </button>

          <img
            src={selectedImage}
            alt="Dokumentasi pengalaman ukuran besar"
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
}

export default Experience;
