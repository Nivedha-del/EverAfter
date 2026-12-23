
import maduraiDecorationImage from '../assets/madurai_decoration.jpeg'
import kumbakonamCateringImage from "../assets/Kumbakonam_catering.jpeg";
import chettinadPhotographyImage from "../assets/chettinad_Photography.jpeg";


function FeaturedVendors() {
  return (
    <section className="featured-vendors-section" id="vendors">

      <div className="vendors-header">
        <div className="vendors-heading">
          <p className="vendors-eyebrow">VERIFIED PARTNERS</p>
          <h2>Featured Vendors</h2>
        </div>

        <button className="vendors-signin">
          Sign in to Book Vendors →
        </button>
      </div>

      <div className="vendor-cards">

        {/* VENDOR 1 */}
        <div className="vendor-card">

          <img
            src={maduraiDecorationImage}
            alt="Madurai Malli Mandapams wedding decoration"
          />

          <div className="vendor-info">
            <div className="vendor-meta">
              <span className="vendor-category">Decoration</span>
              <span className="vendor-rating">4.9 ★</span>
            </div>

            <h3>Madurai Malli Mandapams</h3>
            <p>Chennai &amp; Madurai</p>
          </div>

          <div className="vendor-footer">
            <span>From ₹85,000</span>
            <button>View Details</button>
          </div>

        </div>

        {/* VENDOR 2 */}
        <div className="vendor-card">

          <img
            src={kumbakonamCateringImage}
            alt="Kumbakonam Virundhu catering"
          />

          <div className="vendor-info">
            <div className="vendor-meta">
              <span className="vendor-category">Catering</span>
              <span className="vendor-rating">4.9 ★</span>
            </div>

            <h3>Kumbakonam Virundhu</h3>
            <p>Coimbatore &amp; Trichy</p>
          </div>

          <div className="vendor-footer">
            <span>From ₹50,000</span>
            <button>View Details</button>
          </div>

        </div>

        {/* VENDOR 3 */}
        <div className="vendor-card">

          <img
            src={chettinadPhotographyImage}
            alt="Chettinad Chronicles wedding photography"
          />

          <div className="vendor-info">
            <div className="vendor-meta">
              <span className="vendor-category">Photography</span>
              <span className="vendor-rating">5.0 ★</span>
            </div>

            <h3>Chettinad Chronicles</h3>
            <p>Karaikudi &amp; Bengaluru</p>
          </div>

          <div className="vendor-footer">
            <span>From ₹75,000</span>
            <button>View Details</button>
          </div>

        </div>

      </div>
    </section>
  )
}

export default FeaturedVendors
