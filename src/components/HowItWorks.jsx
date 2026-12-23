
function HowItWorks() {
  return (
    <section className="how-it-works-section">

      <div className="how-header">
        <p className="how-eyebrow">SIMPLE PROCESS</p>
        <h2>How It Works</h2>
      </div>

      <div className="how-cards">

        <div className="how-card">
          <div className="how-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="10" cy="8" r="3" />
              <path d="M4 20v-1a6 6 0 0 1 12 0v1H4Z" />
              <path d="M19 8v6M16 11h6" />
            </svg>
          </div>
          <h3>Create Your Account</h3>
          <p>
            Sign in as a couple and set your wedding date,
            traditions, and budget.
          </p>
        </div>

        <div className="how-card">
          <div className="how-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="m9 6 2 2 4-4" />
              <path d="M9 12l2 2 4-4" />
              <path d="M9 18l2 2 4-4" />
              <path d="M4 6h1M4 12h1M4 18h1" />
            </svg>
          </div>
          <h3>Choose Your Services</h3>
          <p>
            Pick venues, catering, decor, photography,
            and optional destination planning.
          </p>
        </div>

        <div className="how-card">
          <div className="how-icon">
            <svg viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="1.8"
              strokeLinecap="round" strokeLinejoin="round">
              <path d="M8 12.5 11.5 16a2 2 0 0 0 2.8-2.8" />
              <path d="m10 10 4 4a2 2 0 0 0 2.8-2.8l-4.5-4.5a4 4 0 0 0-5.7 0L4 9.3a3 3 0 0 0 0 4.2l2 2" />
              <path d="m14 8 2-2a3 3 0 0 1 4.2 4.2l-2 2" />
            </svg>
          </div>
          <h3>Connect With Vendors</h3>
          <p>
            Compare transparent ₹ pricing, send booking
            requests, and track approvals.
          </p>
        </div>

        <div className="how-card">
          <div className="how-icon">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 20 15 9l3 3L7 23H4v-3Z" />
              <path d="m13 7 4 4" />
              <path d="M19 3v3M17.5 4.5h3" />
              <path d="M5 3v3M3.5 4.5h3" />
              <path d="m20 14 1 1" />
            </svg>
          </div>

          <h3>Celebrate Your Wedding</h3>
          <p>
            Enjoy every ritual with family while
            EverAfter keeps timelines aligned.
          </p>
        </div>

      </div>
    </section>
  )
}

export default HowItWorks
