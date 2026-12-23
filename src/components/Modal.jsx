
function Modal({ modal, closeModal, handleSubmit, notice }) {
  return (
    <>
      {modal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div
            className="modal"
            role="dialog"
            aria-modal="true"
            onClick={(event) => event.stopPropagation()}
          >
            <button className="modal-close" onClick={closeModal}>
              ×
            </button>

            {modal === 'login' && (
              <>
                <h2>Welcome Back</h2>
                <p>Login to continue your wedding journey.</p>
                <form onSubmit={handleSubmit}>
                  <input type="email" placeholder="Email address" required />
                  <input type="password" placeholder="Password" required />
                  <button className="form-btn" type="submit">Login</button>
                </form>
              </>
            )}

          {modal === 'plan' && (
  <>
    <h2>Start Your Wedding Journey</h2>
    <p>Tell us a little about your celebration.</p>

    <form
      onSubmit={(event) => {
        event.preventDefault()
        closeModal()

        setTimeout(() => {
          document.getElementById('dream-wedding')?.scrollIntoView({
            behavior: 'smooth'
          })
        }, 100)
      }}
    >
      <input type="text" placeholder="Your name" required />
      <input type="email" placeholder="Email address" required />

      <button className="form-btn" type="submit">
        Plan Your Wedding
      </button>
    </form>
  </>
)}

            {modal === 'services' && (
              <>
                <h2>Explore Our Services</h2>
                <p>Discover everything you need for your special day.</p>
                <div className="modal-services">
                  <span>Venues</span>
                  <span>Catering</span>
                  <span>Decoration</span>
                  <span>Photography</span>
                </div>
              </>
            )}

            {modal === 'section' && (
              <>
                <h2>EverAfter</h2>
                <p>{notice}</p>
              </>
            )}

            {notice && modal !== 'section' && (
              <p className="form-notice">{notice}</p>
            )}

          </div>
        </div>
      )}
    </>
  )
}

export default Modal
