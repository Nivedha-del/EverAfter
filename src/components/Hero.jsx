
import weddingBg from '../assets/first_container.jpeg'

function Hero({ setModal }) {

  return (
    <section
      className="hero"
      style={{
        backgroundImage: `
          linear-gradient(
            90deg,
            rgba(31, 15, 15, 0.82),
            rgba(31, 15, 15, 0.42)
          ),
          url(${weddingBg})
        `
      }}
    >

      <div className="hero-content">

        <p className="hero-eyebrow">

          <svg
            className="eyebrow-star"
            viewBox="0 0 36 32"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >

            {/* Small outlined large star */}
            <path
              d="M10 5 L12 12 L19 15 L12 18 L10 25 L8 18 L1 15 L8 12 Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.3"
              strokeLinejoin="round"
            />

            {/* Small upper filled star */}
            <path
              d="M28 3 L29 6 L32 7 L29 8 L28 11 L27 8 L24 7 L27 6 Z"
              fill="currentColor"
            />

            {/* Small lower filled star */}
            <path
              d="M28 20 L29 23 L32 24 L29 25 L28 28 L27 25 L24 24 L27 23 Z"
              fill="currentColor"
            />

          </svg>

          <span>SOUTH INDIAN WEDDING CONCIERGE</span>

        </p>

        <h1>
          Your Dream Wedding,
          <br />
          Beautifully Planned.
        </h1>

        <p className="hero-description">
          From timeless traditions to unforgettable celebrations.
        </p>

        <div className="hero-buttons">

         <button
  className="primary-btn"
  onClick={() => {
    document.getElementById('services')?.scrollIntoView({
      behavior: 'smooth'
    })
  }}
>
  Explore Services
</button>

          <button
            className="secondary-btn"
            onClick={() => setModal('plan')}
          >
            Plan Your Wedding
          </button>

        </div>

      </div>

    </section>
  )
}

export default Hero
