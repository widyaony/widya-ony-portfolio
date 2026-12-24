
function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-content">
        <p className="section-label">GET IN TOUCH</p>

        <h2>
          Mari mulai <span>terhubung.</span>
        </h2>

        <p className="contact-description">
          Terima kasih sudah meluangkan waktu untuk melihat
          portofolio saya. Jika ingin berdiskusi, berbagi
          informasi, atau menghubungi saya terkait kesempatan
          magang, silakan hubungi melalui kontak berikut.
        </p>

        <div className="social-links">
          <a
            href="https://github.com/widyaony"
            target="_blank"
            rel="noreferrer"
            className="social-link"
          >
            <span className="social-icon">GH</span>
            <span>GitHub</span>
            <span className="social-arrow">↗</span>
          </a>

          <a
            href="https://www.linkedin.com/in/widya-ony-yusnita-rahayu-063257355/"
            target="_blank"
            rel="noreferrer"
            className="social-link"
          >
            <span className="social-icon">in</span>
            <span>LinkedIn</span>
            <span className="social-arrow">↗</span>
          </a>

          <a
            href="https://www.instagram.com/widyaaony/"
            target="_blank"
            rel="noreferrer"
            className="social-link"
          >
            <span className="social-icon">IG</span>
            <span>Instagram</span>
            <span className="social-arrow">↗</span>
          </a>

          <a
            href="mailto:widyaony07@gmail.com"
            className="social-link"
          >
            <span className="social-icon">@</span>
            <span>Email</span>
            <span className="social-arrow">↗</span>
          </a>
        </div>

        <p className="contact-note">
          © 2026 · Widya Ony.
        </p>
      </div>
    </section>
  );
}

export default Contact;
