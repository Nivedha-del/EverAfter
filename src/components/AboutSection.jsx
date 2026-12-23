
import aboutImage from '../assets/second_container.jpeg'

function AboutSection() {
  return (
    <>
      {/* SECOND CONTAINER - ABOUT EVERAFTER */}

      <section className="about-section" id="about">

        {/* Left Side - Wedding Image */}
        <div className="about-image">
          <img
            src={aboutImage}
            alt="South Indian wedding ceremony"
          />
        </div>

        {/* Right Side - About Content */}
        <div className="about-content">

          <p className="about-label">
            ABOUT EVERAFTER
          </p>

          <h2>
            Every Tradition, Every
            <br />
            Detail, One Place.
          </h2>

          <p className="about-description">
            EverAfter brings couples, families, and trusted South Indian
            wedding artisans together in a single calm workspace. From
            booking your mandapam and Kanchipuram bridal vendors to
            managing your guest list and budget in Indian Rupees, we
            simplify every step without losing the warmth of Tamil and
            South Indian traditions.
          </p>

          <div className="about-divider"></div>

          {/* Wedding Statistics */}
          <div className="about-stats">

            <div className="stat-item">
              <h3>1,500+</h3>
              <p>Weddings Planned</p>
            </div>

            <div className="stat-item">
              <h3>420+</h3>
              <p>Verified Vendors</p>
            </div>

            <div className="stat-item">
              <h3>24+</h3>
              <p>Heritage Cities</p>
            </div>

          </div>
        </div>
      </section>
    </>
  )
}

export default AboutSection
