
function DreamWedding() {
  return (
    <section className="dream-wedding-section" id="dream-wedding">

      <div className="dream-wedding-card">

        <div className="dream-wedding-header">
          <p>PERSONALISE YOUR PLAN</p>
          <h2>Build Your Dream Wedding</h2>
        </div>

        <div className="wedding-form">

          {/* WEDDING STYLE */}
          <div className="wedding-form-group">
            <label>Wedding Style</label>
            <select defaultValue="Traditional Tamil Muhurtham">
              <option>Traditional Tamil Muhurtham</option>
              <option>Chettinad Heritage Wedding</option>
              <option>Temple Ceremony Wedding</option>
              <option>Luxury South Indian Wedding</option>
            </select>
          </div>

          {/* BUDGET */}
          <div className="wedding-form-group">
            <label>Budget</label>
            <select defaultValue="₹10,00,000 – ₹25,00,000">
              <option>₹5,00,000 – ₹10,00,000</option>
              <option>₹10,00,000 – ₹25,00,000</option>
              <option>₹25,00,000 – ₹50,00,000</option>
              <option>Above ₹50,00,000</option>
            </select>
          </div>

          {/* VENUE PREFERENCE */}
          <div className="wedding-form-group">
            <label>Venue Preference</label>
            <select defaultValue="Heritage Palace / Mansion">
              <option>Heritage Palace / Mansion</option>
              <option>Luxury Resort</option>
              <option>Outdoor Garden</option>
              <option>Temple Pavilion</option>
            </select>
          </div>

          {/* GUEST COUNT */}
          <div className="wedding-form-group">
            <label>Guest Count</label>
            <select defaultValue="500 – 1,000 Guests">
              <option>Below 100 Guests</option>
              <option>100 – 300 Guests</option>
              <option>300 – 500 Guests</option>
              <option>500 – 1,000 Guests</option>
              <option>Above 1,000 Guests</option>
            </select>
          </div>

          {/* WEDDING DATE */}
          <div className="wedding-form-group">
            <label>Wedding Date</label>
            <input type="date" />
          </div>

          {/* DESTINATION PREFERENCE */}
          <div className="wedding-form-group">
            <label>Destination Preference</label>
            <select defaultValue="Local City Wedding (Chennai)">
              <option>Local City Wedding (Chennai)</option>
              <option>Beach Wedding (Mahabalipuram)</option>
              <option>Palace Wedding (Chettinad)</option>
              <option>Hill Station Wedding (Ooty)</option>
            </select>
          </div>

        </div>

        <div className="dream-wedding-button">
          <button type="button">
            Start Planning <span>➜</span>
          </button>
        </div>

      </div>

    </section>
  )
}

export default DreamWedding
