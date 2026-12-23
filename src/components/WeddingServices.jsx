import venueImage from '../assets/venue_img.jpeg'
import cateringImage from '../assets/catering.jpeg'
import decorationImage from '../assets/decoration.jpeg'
import photographyImage from '../assets/photography_img.jpeg'
import guestManagementImage from '../assets/guestmanagement.jpeg'
import destinationWeddingImage from '../assets/destination_wedding.jpeg'

function WeddingServices() {
  return (
    <>
      {/* THIRD CONTAINER - WEDDING PLANNING SERVICES */}

      <section className="wedding-services-section" id="services">

        {/* SECTION HEADER */}
        <div className="wedding-services-header">

          <div className="wedding-services-title">
            <p className="wedding-services-label">
              WEDDING PLANNING SERVICES
            </p>

            <h2>Curated Services for Your Celebration</h2>
          </div>

          <p className="wedding-services-intro">
            Explore specialized South Indian wedding services tailored
            to your ceremonies and budget.
          </p>

        </div>

        {/* SERVICE CARDS */}
        <div className="wedding-services-grid">

          {/* 1. VENUE */}
          <div className="wedding-service-card">
            <img
              src={venueImage}
              alt="Wedding venue"
            />

            <div className="wedding-service-content">
              <h3>Venue</h3>
              <p>
                Wedding halls, heritage mandapams, resorts
                and outdoor venues.
              </p>
              <span>Explore →</span>
            </div>
          </div>

          {/* 2. CATERING */}
          <div className="wedding-service-card">
            <img
              src={cateringImage}
              alt="Wedding catering"
            />

            <div className="wedding-service-content">
              <h3>Catering</h3>
              <p>
                Traditional South Indian banana leaf meals
                and bespoke catering.
              </p>
              <span>Explore →</span>
            </div>
          </div>

          {/* 3. DECORATION */}
          <div className="wedding-service-card">
            <img
              src={decorationImage}
              alt="Wedding decoration"
            />

            <div className="wedding-service-content">
              <h3>Decoration</h3>
              <p>
                Jasmine, marigold, brass lamps and luxury
                floral mandapam decor.
              </p>
              <span>Explore →</span>
            </div>
          </div>

          {/* 4. PHOTOGRAPHY */}
          <div className="wedding-service-card">
            <img
              src={photographyImage}
              alt="Wedding photography"
            />

            <div className="wedding-service-content">
              <h3>Photography</h3>
              <p>
                Candid wedding photography, ritual films
                and bridal portraits.
              </p>
              <span>Explore →</span>
            </div>
          </div>

          {/* 5. GUEST MANAGEMENT */}
          <div className="wedding-service-card">
            <img
              src={guestManagementImage}
              alt="Wedding guest management"
            />

            <div className="wedding-service-content">
              <h3>Guest Management</h3>
              <p>
                Digital guest lists, RSVP invitations, stays
                and Thamboolam arrangements.
              </p>
              <span>Explore →</span>
            </div>
          </div>

          {/* 6. DESTINATION WEDDING */}
          <div className="wedding-service-card">
            <img
              src={destinationWeddingImage}
              alt="Destination wedding"
            />

            <div className="wedding-service-content">
              <h3>Destination Wedding</h3>
              <p>
                Celebrations at beaches, heritage palaces,
                hill stations and resorts.
              </p>
              <span>Explore →</span>
            </div>
          </div>

        </div>
      </section>
    </>
  )
}

export default WeddingServices
