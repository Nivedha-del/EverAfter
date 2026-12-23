
import logo from '../assets/logo.jpeg'

function Navbar({ setModal, setNotice }) {

  const scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId)

    if (section) {
      const navbarHeight =
        document.querySelector('.navbar')?.offsetHeight || 0

      const position =
        section.getBoundingClientRect().top + window.scrollY

      window.scrollTo({
        top: position - navbarHeight,
        behavior: 'smooth'
      })
    }
  }

  const openSection = (section) => {
    const sectionIds = {
      About: 'about',
      Services: 'services',
      Destinations: 'destinations',
      Vendors: 'vendors',
      Contact: 'contact'
    }

    if (section === 'Home') {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      })
    } else {
      scrollToSection(sectionIds[section])
    }
  }

  return (
    <header className="navbar">
        

      <a
        className="brand"
        href="#home"
        aria-label="EverAfter home"
        onClick={(event) => {
          event.preventDefault()
          openSection('Home')
        }}
      >
        <img src={logo} alt="EverAfter logo" />

        <span className="brand-text">
          <strong>EverAfter</strong>
          <small>Wedding Planner</small>
        </span>
      </a>

      <nav className="nav-links">

        {[
          'Home',
          'About',
          'Services',
          'Destinations',
          'Vendors',
          'Contact'
        ].map((item) => (
          <button
            key={item}
            className={item === 'Home' ? 'nav-link active' : 'nav-link'}
            onClick={() => openSection(item)}
          >
            {item}
          </button>
        ))}

      </nav>

      <div className="nav-actions">

        <button
          className="login-btn"
          onClick={() => {
            setNotice('')
            setModal('login')
          }}
        >
          Login
        </button>

        <button
          className="get-started"
          onClick={() => scrollToSection('dream-wedding')}
        >
          Get Started
        </button>

      </div>

    </header>
    
  )
}

export default Navbar
