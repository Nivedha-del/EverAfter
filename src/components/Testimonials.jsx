
import weddingGalleryOne from '../assets/wed_gallery_1.jpeg'
import weddingGalleryTwo from '../assets/wed_gallery_2.jpeg'
import weddingGalleryThree from '../assets/wed_gallery_3.jpeg'

function Testimonials() {
  return (
    <section className="testimonials-section">

      <div className="testimonials-header">
        <p className="testimonials-eyebrow">TESTIMONIALS</p>
        <h2>Loved by Couples & Families</h2>
      </div>

      <div className="testimonial-cards">

        {/* FIRST TESTIMONIAL */}
        <div className="testimonial-card">

          <p className="testimonial-text">
            EverAfter made our wedding planning simple and stress-free.
            Every detail was beautifully organized.
          </p>

          <div className="testimonial-divider"></div>

          <div className="testimonial-author">
            <img
              src={weddingGalleryOne}
              alt="Nandhini and Karthik"
              className="testimonial-photo"
            />

            <div>
              <h4>Nandhini & Karthik</h4>
              <span>Chennai</span>
            </div>
          </div>

        </div>

        {/* SECOND TESTIMONIAL */}
        <div className="testimonial-card">

          <p className="testimonial-text">
            We found wonderful vendors and managed everything in one place.
            It made our celebration truly special.
          </p>

          <div className="testimonial-divider"></div>

          <div className="testimonial-author">
            <img
              src={weddingGalleryTwo}
              alt="Meenakshi and Arjun"
              className="testimonial-photo"
            />

            <div>
              <h4>Meenakshi & Arjun</h4>
              <span>Madurai</span>
            </div>
          </div>

        </div>

        {/* THIRD TESTIMONIAL */}
        <div className="testimonial-card">

          <p className="testimonial-text">
            From traditional arrangements to the smallest details,
            the entire experience was wonderful.
          </p>

          <div className="testimonial-divider"></div>

          <div className="testimonial-author">
            <img
              src={weddingGalleryThree}
              alt="Priya and Siddharth"
              className="testimonial-photo"
            />

            <div>
              <h4>Priya & Siddharth</h4>
              <span>Coimbatore</span>
            </div>
          </div>

        </div>

      </div>

    </section>
  )
}

export default Testimonials
