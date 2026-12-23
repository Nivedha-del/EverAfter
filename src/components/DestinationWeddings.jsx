import beachWeddingImage from '../assets/beach_wedding.jpeg'
import palaceWeddingImage from '../assets/palace_wedding.jpeg'
import hillStationWeddingImage from '../assets/hill_station_wedding.jpeg'
import resortWeddingImage from '../assets/resort_wedding.jpeg'
import templeWeddingImage from '../assets/temple_wedding.jpeg'

function DestinationWeddings() {
  return (
    <>
      {/* FOURTH CONTAINER - DESTINATION WEDDINGS */}

      <section className="destination-section" id="destinations">

        {/* SECTION HEADER */}
        <div className="destination-header">

          <div className="destination-heading">
            <p className="destination-label">
              OPTIONAL DESTINATION PLANNING
            </p>

            <h2>Destination Weddings</h2>
          </div>

          <button className="destination-explore-btn">
            Explore Destinations
          </button>

        </div>

        {/* DESTINATION CARDS */}
        <div className="destination-grid">

          {/* 1. BEACH WEDDINGS */}
          <div className="destination-card">
            <img
              src={beachWeddingImage}
              alt="Beach wedding"
            />

            <div className="destination-card-content">
              <h3>Beach Weddings</h3>
              <p>Mahabalipuram &amp; Kovalam</p>
            </div>
          </div>

          {/* 2. PALACE WEDDINGS */}
          <div className="destination-card">
            <img
              src={palaceWeddingImage}
              alt="Palace wedding"
            />

            <div className="destination-card-content">
              <h3>Palace Weddings</h3>
              <p>Chettinad &amp; Mysuru</p>
            </div>
          </div>

          {/* 3. HILL STATION WEDDINGS */}
          <div className="destination-card">
            <img
              src={hillStationWeddingImage}
              alt="Hill station wedding"
            />

            <div className="destination-card-content">
              <h3>Hill Station Weddings</h3>
              <p>Ooty, Kodaikanal &amp; Munnar</p>
            </div>
          </div>

          {/* 4. RESORT WEDDINGS */}
          <div className="destination-card">
            <img
              src={resortWeddingImage}
              alt="Resort wedding"
            />

            <div className="destination-card-content">
              <h3>Resort Weddings</h3>
              <p>Pondicherry &amp; Kumarakom</p>
            </div>
          </div>

          {/* 5. TEMPLE WEDDINGS */}
          <div className="destination-card">
            <img
              src={templeWeddingImage}
              alt="Temple wedding"
            />

            <div className="destination-card-content">
              <h3>Temple Weddings</h3>
              <p>Madurai, Mylapore &amp; Kanchi</p>
            </div>
          </div>

        </div>
      </section>
    </>
  )
}

export default DestinationWeddings
