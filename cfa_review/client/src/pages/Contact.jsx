
import "./Contact.css";

function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const name = formData.get("name");
    const email = formData.get("email");
    const phone = formData.get("phone");
    const subject = formData.get("subject");
    const message = formData.get("message");

    const whatsappMessage = `
Hello CinemaForAll Team!

Name: ${name}
Email: ${email}
Phone: ${phone}
Subject: ${subject}

Message:
${message}
    `;

    const whatsappURL = `https://wa.me/916239605931?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
    e.currentTarget.reset();
  };

  return (
    <main className="contact-page">

      {/* PAGE HEADING */}
      <section className="contact-heading">
        <h1>
          <span>Contact</span> Us
        </h1>
        <p>
          We'd love to hear from you. Get in touch with our team.
        </p>
      </section>

      {/* MAIN CONTENT */}
      <section className="contact-container">

        {/* CONTACT FORM */}
        <div className="contact-form-card">

          <div className="contact-badge">
            <span>♧</span>
            BOOKING SUPPORT
          </div>

          <h2>
            <span className="heading-icon">☏</span>
            Send us a Message
          </h2>

          <form onSubmit={handleSubmit}>

            <div className="form-row">

              <div className="form-group">
                <label htmlFor="contact-name">Full Name *</label>
                <input
                  type="text"
                  id="contact-name"
                  name="name"
                  placeholder="Your Name"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-email">Email Address *</label>
                <input
                  type="email"
                  id="contact-email"
                  name="email"
                  placeholder="your@example.com"
                  required
                />
              </div>

            </div>

            <div className="form-group">
              <label htmlFor="contact-phone">Phone Number *</label>
              <input
                type="tel"
                id="contact-phone"
                name="phone"
                placeholder="Your Phone Number"
                pattern="[0-9+\-\s()]{7,20}"
                title="Please enter a valid phone number."
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-subject">Subject *</label>

              <select
                id="contact-subject"
                name="subject"
                defaultValue=""
                required
              >
                <option value="" disabled>Select a subject</option>
                <option value="Booking Issue">Booking Issue</option>
                <option value="Payment Problem">Payment Problem</option>
                <option value="Movie Information">Movie Information</option>
                <option value="Group Movie Planning">Group Movie Planning</option>
                <option value="Cancellation or Refund">Cancellation or Refund</option>
                <option value="Technical Support">Technical Support</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="contact-message">Message *</label>

              <textarea
                id="contact-message"
                name="message"
                placeholder="Please describe your inquiry in details..."
                rows="5"
                required
              />
            </div>

            <button type="submit" className="whatsapp-submit">
              <span>Send via WhatsApp</span>
              <span className="send-icon">➤</span>
            </button>

          </form>
        </div>

        {/* RIGHT CONTENT */}
        <div className="contact-right">

          {/* CONTACT INFORMATION */}
          <div className="contact-info-card">

            <div className="contact-badge">
              <span>♜</span>
              CINEMA INFO
            </div>

            <h2>Contact Information</h2>

            <div className="contact-info-item">
              <div className="info-icon">☎</div>
              <div>
                <h3>Booking Hotline</h3>
                <p>+91 6239605931</p>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="info-icon">✉</div>
              <div>
                <h3>Email Address</h3>
                <p>
                  booking@cineplex.com
                  <br />
                  support@cineplex.com
                </p>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="info-icon">⌖</div>
              <div>
                <h3>Main Theater Location</h3>
                <p>
                  VRC City Mall, Patiala, Punjab, 147001
                  <br />
                  +4 other locations across the city
                </p>
              </div>
            </div>

          </div>

          {/* URGENT SUPPORT */}
          <div className="urgent-support-card">

            <h3>
              <span>☎</span>
              Urgent Show-Related Issues
            </h3>

            <p>
              For urgent issues during a movie screening
              (sound, projection, etc.)
            </p>

            <div className="urgent-contact">
              <a href="tel:+916239605931">
                HOTLINE: +91 6239605931
              </a>

              <span>Available during showtimes</span>
            </div>

          </div>

        </div>

      </section>

    </main>
  );
}

export default Contact;
