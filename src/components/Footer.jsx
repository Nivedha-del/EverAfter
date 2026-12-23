
import logo from '../assets/logo.jpeg'

function Footer() {
  return (
    <footer className="footer-section" id="contact">

      <div className="footer-container">

        {/* BRAND SECTION */}
        <div className="footer-brand">

          <div className="footer-logo">
            <img src={logo} alt="EverAfter Logo" />
            <h2>EverAfter</h2>
          </div>

          <p>Your Dream Wedding, Beautifully Planned.</p>

          {/* SOCIAL ICONS */}
          <div className="footer-social-icons">

            {/* WHATSAPP */}
            <a
              href="https://wa.me/"
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
              className="social-icon"
            >
              <svg viewBox="0 0 24 24" fill="none">
                <path
                  d="M20 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20l1.2-4.2A8.5 8.5 0 1 1 20 11.5Z"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinejoin="round"
                />
                <path
                  d="M8.5 7.8c.3-.4.6-.4.9-.1l1 1.5c.2.3.1.5-.1.8l-.6.7c.6 1.1 1.4 1.9 2.5 2.5l.7-.6c.3-.2.5-.3.8-.1l1.5 1c.3.2.3.6.1.9-.4.7-1.1 1.1-1.9 1.1-2.7-.2-5.8-3.3-6-6-.1-.7.4-1.4 1.1-1.7Z"
                  fill="currentColor"
                />
              </svg>
            </a>

            {/* SHARE */}
            <button
              type="button"
              className="social-icon"
              aria-label="Share"
              onClick={() => {
                if (navigator.share) {
                  navigator.share({
                    title: 'EverAfter Wedding Planner',
                    text: 'Your Dream Wedding, Beautifully Planned.',
                    url: window.location.href
                  }).catch(() => {})
                } else if (navigator.clipboard) {
                  navigator.clipboard.writeText(window.location.href)
                }
              }}
            >
              <svg viewBox="0 0 24 24" fill="none">
                <circle cx="18" cy="5" r="2.5"
                  stroke="currentColor" strokeWidth="1.7" />
                <circle cx="6" cy="12" r="2.5"
                  stroke="currentColor" strokeWidth="1.7" />
                <circle cx="18" cy="19" r="2.5"
                  stroke="currentColor" strokeWidth="1.7" />
                <path
                  d="m8.3 10.8 7.4-4.5M8.3 13.2l7.4 4.5"
                  stroke="currentColor"
                  strokeWidth="1.7"
                />
              </svg>
            </button>

            {/* INSTAGRAM */}
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="social-icon"
            >
              <svg viewBox="0 0 24 24" fill="none">
                <rect
                  x="3.5"
                  y="3.5"
                  width="17"
                  height="17"
                  rx="5"
                  stroke="currentColor"
                  strokeWidth="1.7"
                />
                <circle
                  cx="12"
                  cy="12"
                  r="4"
                  stroke="currentColor"
                  strokeWidth="1.7"
                />
                <circle cx="17.7" cy="6.8" r="1"
                  fill="currentColor" />
              </svg>
            </a>

          </div>
        </div>

        {/* QUICK LINKS */}
        <div className="footer-links">

          <h3>QUICK LINKS</h3>

          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#destination-weddings">Destination Weddings</a>
          <a href="#login">Login Portals</a>

        </div>

        {/* SERVICES */}
        <div className="footer-links">

          <h3>SERVICES</h3>

          <a href="#services">Venue & Mandapams</a>
          <a href="#services">South Indian Catering</a>
          <a href="#services">Floral & Decor</a>
          <a href="#services">Photography & Guests</a>

        </div>

        {/* CONTACT */}
        <div className="footer-contact">

          <h3>CONTACT</h3>

          <p>hello@everafterweddings.in</p>
          <p>+91 44 2498 7120</p>
          <p>Mylapore, Chennai, Tamil Nadu</p>

        </div>

      </div>

      {/* FOOTER BOTTOM */}
      <div className="footer-bottom">

        <p>© 2026 EverAfter Wedding Planner. All rights reserved.</p>

        <p>Crafted for South Indian Celebrations</p>

      </div>

    </footer>
  )
}

export default Footer
