
import weddingGalleryOne from '../assets/wed_gallery_1.jpeg'
import weddingGalleryTwo from '../assets/wed_gallery_2.jpeg'
import weddingGalleryThree from '../assets/wed_gallery_3.jpeg'

function WeddingGallery() {
  return (
    <section className="wedding-gallery-section">

      <div className="gallery-header">
        <p className="gallery-eyebrow">REAL SOUTH INDIAN MOMENTS</p>
        <h2>Wedding Gallery</h2>
      </div>

      <div className="gallery-cards">

        {/* WEDDING IMAGE 1 */}
        <div className="gallery-card">
          <img
            src={weddingGalleryOne}
            alt="South Indian wedding celebration"
          />
        </div>

        {/* WEDDING IMAGE 2 */}
        <div className="gallery-card">
          <img
            src={weddingGalleryTwo}
            alt="Traditional wedding moments"
          />
        </div>

        {/* WEDDING IMAGE 3 */}
        <div className="gallery-card">
          <img
            src={weddingGalleryThree}
            alt="Beautiful wedding celebration"
          />
        </div>

      </div>
    </section>
  )
}

export default WeddingGallery
