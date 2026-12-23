
function ClientDashboard() {
  return (
    <div className="client-dashboard">

      {/* WEDDING WELCOME SECTION */}
      <section className="wedding-welcome">

        <div className="welcome-content">

          <span className="muhurtham-badge">
            Shubha Muhurtham • 18 May 2026
          </span>

          <h1>Vanakkam, Ananya & Karthik</h1>

          <p>
            Your Tamil Muhurtham celebration at Kapaleeshwarar
            Heritage Mandapam, Chennai is taking shape beautifully.
            Four of your core wedding services are underway.
          </p>

          <div className="wedding-details">
            <span>▦ 18 May 2026 • 7:30 AM – 9:00 AM</span>
            <span>♧ Kapaleeshwarar Heritage Mandapam, Chennai</span>
          </div>

        </div>

        <div className="countdown-card">
          <p>WEDDING COUNTDOWN</p>
          <h2>142</h2>
          <span>Days to Muhurtham</span>
        </div>

      </section>


      {/* SUMMARY CARDS */}
      <section className="dashboard-summary">

        <div className="summary-card">
          <p>Total Wedding Budget</p>
          <h2>₹18,00,000</h2>
          <span>Planned across 5 services</span>
        </div>

        <div className="summary-card">
          <p>Amount Spent</p>
          <h2>₹11,45,000</h2>
          <span>63.6% of total budget</span>
        </div>

        <div className="summary-card">
          <p>Remaining Budget</p>
          <h2>₹6,55,000</h2>
          <span>Available for balance payments</span>
        </div>

        <div className="summary-card">
          <p>Booking Status</p>
          <h2>3 / 4 Confirmed</h2>
          <span>1 pending vendor approval</span>
        </div>

      </section>


      {/* BOOKING STATUS AND UPCOMING TASKS */}
      <section className="dashboard-middle">

        <div className="booking-card">

          <div className="section-heading">
            <h2>Booking Status</h2>
            <a href="/wedding-plan">View Wedding Plan →</a>
          </div>

          <div className="booking-item">
            <div className="booking-icon">♙</div>
            <div className="booking-info">
              <h3>Venue — Kapaleeshwarar Heritage Mandapam</h3>
              <p>₹4,20,000 • Mylapore, Chennai</p>
            </div>
            <span className="status-confirmed">Confirmed</span>
          </div>

          <div className="booking-item">
            <div className="booking-icon">♜</div>
            <div className="booking-info">
              <h3>Catering — Kumbakonam Virundhu</h3>
              <p>₹3,10,000 • 450 Banana Leaf Guests</p>
            </div>
            <span className="status-confirmed">Confirmed</span>
          </div>

          <div className="booking-item">
            <div className="booking-icon">❀</div>
            <div className="booking-info">
              <h3>Decoration — Madurai Malli Mandapams</h3>
              <p>₹2,40,000 • Jasmine & Brass Vilakku</p>
            </div>
            <span className="status-confirmed">Confirmed</span>
          </div>

          <div className="booking-item">
            <div className="booking-icon">◎</div>
            <div className="booking-info">
              <h3>Photography — Chettinad Chronicles</h3>
              <p>₹1,75,000 • Muhurtham & Oonjal</p>
            </div>
            <span className="status-pending">Pending</span>
          </div>

        </div>


        <div className="tasks-card">

          <div className="section-heading">
            <h2>Upcoming Tasks</h2>
            <a href="/checklist">Open Checklist →</a>
          </div>

          <div className="task-item">
            <p>Finalise Kanchipuram Muhurtham silk sarees</p>
            <span>Due 20 Jan 2026</span>
          </div>

          <div className="task-item">
            <p>Confirm Nadaswaram & Thavil morning slot</p>
            <span>Due 04 Feb 2026</span>
          </div>

          <div className="task-item">
            <p>Approve Chettinad Chronicles shot list</p>
            <span>Due 18 Feb 2026</span>
          </div>

          <button className="manage-tasks-button">
            Manage All Tasks
          </button>

        </div>

      </section>


      {/* RECENTLY VIEWED VENDORS */}
      <section className="recent-vendors-section">

        <div className="section-heading">
          <h2>Recently Viewed Vendors</h2>
          <a href="/find-vendors">Explore All Vendors →</a>
        </div>

        <div className="vendor-cards">

          <div className="vendor-card">
            <div className="vendor-image decoration-image"></div>

            <div className="vendor-card-content">
              <div className="vendor-meta">
                <span>Decoration</span>
                <span>4.9 ★</span>
              </div>

              <h3>Madurai Malli Mandapams</h3>
              <p>Chennai & Madurai</p>
            </div>

            <div className="vendor-card-footer">
              <span>From ₹85,000</span>
              <a href="/find-vendors">Compare →</a>
            </div>
          </div>


          <div className="vendor-card">
            <div className="vendor-image catering-image"></div>

            <div className="vendor-card-content">
              <div className="vendor-meta">
                <span>Catering</span>
                <span>4.9 ★</span>
              </div>

              <h3>Kumbakonam Virundhu</h3>
              <p>Coimbatore & Trichy</p>
            </div>

            <div className="vendor-card-footer">
              <span>From ₹50,000</span>
              <a href="/find-vendors">Compare →</a>
            </div>
          </div>


          <div className="vendor-card">
            <div className="vendor-image photography-image"></div>

            <div className="vendor-card-content">
              <div className="vendor-meta">
                <span>Photography</span>
                <span>5.0 ★</span>
              </div>

              <h3>Chettinad Chronicles</h3>
              <p>Karaikudi & Bengaluru</p>
            </div>

            <div className="vendor-card-footer">
              <span>From ₹75,000</span>
              <a href="/find-vendors">Compare →</a>
            </div>
          </div>

        </div>

      </section>

    </div>
  )
}

export default ClientDashboard
