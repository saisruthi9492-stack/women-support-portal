
import React from 'react'
import { Link } from 'react-router-dom'

function Home() {
  return (
    <div style={{
      fontFamily: 'Arial, sans-serif',
      minHeight: '100vh',
      background: '#fcf1fc'
    }}>

      {/* Navigation Bar */}
      <nav style={{
        display: 'flex',
        justifyContent: 'space-around',
        alignItems: 'center',
        padding: '22px',
        background: 'white',
        flexWrap: 'wrap',
        gap: '15px'
      }}>

        <h1 style={{ color: '#984b91', margin: 0 }}>
          🌸 WomenSupport
        </h1>

        <div style={{
          display: 'flex',
          gap: '25px',
          alignItems: 'center',
          flexWrap: 'wrap'
        }}>
          <Link to="/" style={navStyle}>Home</Link>
          <a href="#about" style={navStyle}>About</a>
          <a href="#resources" style={navStyle}>Resources</a>
          <a href="#contact" style={navStyle}>Contact</a>
        </div>

        <div style={{
          display: 'flex',
          gap: '10px',
          flexWrap: 'wrap'
        }}>
          <Link to="/login" style={buttonStyle}>
            Login
          </Link>

          <Link to="/register" style={buttonStyle}>
            Register
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section style={{
        minHeight: '650px',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        padding: '40px 20px',
        background: 'linear-gradient(120deg, #fff0fc, #f2e8ff)'
      }}>

        <div style={{ maxWidth: '850px' }}>

          <h3 style={{
            color: '#984b91',
            letterSpacing: '3px'
          }}>
            YOU ARE STRONGER THAN YOU THINK
          </h3>

          <h1 style={{
            fontSize: 'clamp(35px, 6vw, 58px)',
            lineHeight: '1.3',
            color: '#17131a'
          }}>
            Empowering Women,
            <span style={{
              display: 'block',
              color: '#984b91'
            }}>
              Building Stronger Futures
            </span>
          </h1>

          <p style={{
            fontSize: '19px',
            color: '#666',
            lineHeight: '1.8'
          }}>
            A safe and supportive space for women to find
            guidance, opportunities, resources and the
            confidence to build a better future.
          </p>

          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '15px',
            flexWrap: 'wrap',
            marginTop: '35px'
          }}>

            <Link to="/register" style={buttonStyle}>
              Join Us
            </Link>

            <Link to="/login" style={{
              ...buttonStyle,
              background: 'transparent',
              color: '#984b91',
              border: '2px solid #984b91'
            }}>
              Learn More
            </Link>

          </div>

          <h3 style={{
            marginTop: '55px',
            color: '#984b91'
          }}>
            💜 Together We Rise
          </h3>

        </div>
      </section>

      {/* About Section */}
      <section id="about" style={sectionStyle}>
        <h2>About WomenSupport</h2>
        <p>
          Our mission is to empower women through education,
          support, guidance and opportunities.
        </p>
      </section>

      {/* Resources Section */}
      <section id="resources" style={sectionStyle}>
        <h2>Our Resources</h2>
        <p>
          Explore educational resources, career guidance
          and useful support information.
        </p>
      </section>

      {/* Contact Section */}
      <section id="contact" style={sectionStyle}>
        <h2>Contact Us</h2>
        <p>
          We are here to provide information and guidance.
        </p>
        <Link to="/login" style={buttonStyle}>
          Get Help
        </Link>
      </section>

    </div>
  )
}

const navStyle = {
  textDecoration: 'none',
  color: '#333',
  fontSize: '17px',
  fontWeight: 'bold'
}

const buttonStyle = {
  display: 'inline-block',
  background: '#984b91',
  color: 'white',
  padding: '13px 25px',
  borderRadius: '30px',
  textDecoration: 'none',
  fontSize: '17px',
  fontWeight: 'bold'
}

const sectionStyle = {
  padding: '55px 20px',
  textAlign: 'center',
  background: 'white',
  marginTop: '10px',
  color: '#984b91'
}

export default Home
