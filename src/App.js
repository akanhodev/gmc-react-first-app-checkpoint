import React from "react";

// App.js
function App() {
  // Styles to simulate Bootstrap components since we can't import react-bootstrap here
  const navbarStyle = {
    backgroundColor: "#343a40",
    padding: "1rem 2rem",
    color: "white",
    marginBottom: "2rem",
    boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    paddingLeft: "30rem",
    paddingRight: "30rem",
  };

  const brandStyle = {
    fontSize: "1.5rem",
    fontWeight: "bold",
    color: "white",
    textDecoration: "none",
  };

  const navStyle = {
    display: "flex",
    gap: "1.5rem",
    marginTop: "0.5rem",
  };

  const navLinkStyle = {
    color: "rgba(255,255,255,0.8)",
    textDecoration: "none",
    cursor: "pointer",
    transition: "color 0.3s",
  };

  const headingStyle = {
    textAlign: "center",
    margin: "2rem 0",
    color: "#343a40",
    fontSize: "2.5rem",
    fontWeight: "bold",
  };

  const cardsContainerStyle = {
    display: "flex",
    gap: "2rem",
    justifyContent: "center",
    flexWrap: "wrap",
    padding: "0 2rem",
    marginBottom: "2rem",
  };

  const cardStyle = {
    width: "300px",
    border: "1px solid #dee2e6",
    borderRadius: "0.375rem",
    overflow: "hidden",
    boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
    transition: "transform 0.3s, box-shadow 0.3s",
    cursor: "pointer",
  };

  const cardImageStyle = {
    width: "100%",
    height: "200px",
    objectFit: "cover",
  };

  const cardBodyStyle = {
    padding: "1.5rem",
    backgroundColor: "white",
  };

  const cardTitleStyle = {
    fontSize: "1.5rem",
    fontWeight: "bold",
    marginBottom: "0.75rem",
    color: "#343a40",
  };

  const cardTextStyle = {
    color: "#6c757d",
    marginBottom: "1rem",
    lineHeight: "1.6",
  };

  const buttonStyle = {
    backgroundColor: "#007bff",
    color: "white",
    padding: "0.5rem 1rem",
    border: "none",
    borderRadius: "0.25rem",
    cursor: "pointer",
    fontSize: "1rem",
    transition: "background-color 0.3s",
  };

  const appContainerStyle = {
    minHeight: "100vh",
    backgroundColor: "#f8f9fa",
  };

  const [hoveredCard, setHoveredCard] = React.useState(null);

  const getCardHoverStyle = (index) => {
    if (hoveredCard === index) {
      return {
        transform: "translateY(-5px)",
        boxShadow: "0 8px 16px rgba(0,0,0,0.15)",
      };
    }
    return {};
  };

  return (
    <React.Fragment>
      <div className="App" style={appContainerStyle}>
        {/* Navbar */}
        <nav style={navbarStyle}>
          <a href="#" style={brandStyle}>
            My React App
          </a>
          <div style={navStyle}>
            <a href="#" style={navLinkStyle}>
              Home
            </a>
            <a href="#" style={navLinkStyle}>
              About
            </a>
            <a href="#" style={navLinkStyle}>
              Services
            </a>
            <a href="#" style={navLinkStyle}>
              Contact
            </a>
          </div>
        </nav>

        {/* Heading */}
        <h1 style={headingStyle}>Welcome to My First React Application</h1>

        {/* Cards */}
        <div style={cardsContainerStyle}>
          {/* Card 1 */}
          <div
            style={{ ...cardStyle, ...getCardHoverStyle(0) }}
            onMouseEnter={() => setHoveredCard(0)}
            onMouseLeave={() => setHoveredCard(null)}
          >
            <img
              src="https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=500&h=300&fit=crop"
              alt="Technology"
              style={cardImageStyle}
            />
            <div style={cardBodyStyle}>
              <h5 style={cardTitleStyle}>Web Development</h5>
              <p style={cardTextStyle}>
                Build modern and responsive websites using React and other
                cutting-edge technologies.
              </p>
              <button style={buttonStyle}>Learn More</button>
            </div>
          </div>

          {/* Card 2 */}
          <div
            style={{ ...cardStyle, ...getCardHoverStyle(1) }}
            onMouseEnter={() => setHoveredCard(1)}
            onMouseLeave={() => setHoveredCard(null)}
          >
            <img
              src="https://images.unsplash.com/photo-1551650975-87deedd944c3?w=500&h=300&fit=crop"
              alt="Mobile Apps"
              style={cardImageStyle}
            />
            <div style={cardBodyStyle}>
              <h5 style={cardTitleStyle}>Mobile Applications</h5>
              <p style={cardTextStyle}>
                Create powerful mobile applications for iOS and Android
                platforms with React Native.
              </p>
              <button style={buttonStyle}>Learn More</button>
            </div>
          </div>

          {/* Card 3 */}
          <div
            style={{ ...cardStyle, ...getCardHoverStyle(2) }}
            onMouseEnter={() => setHoveredCard(2)}
            onMouseLeave={() => setHoveredCard(null)}
          >
            <img
              src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&h=300&fit=crop"
              alt="Analytics"
              style={cardImageStyle}
            />
            <div style={cardBodyStyle}>
              <h5 style={cardTitleStyle}>Data Analytics</h5>
              <p style={cardTextStyle}>
                Transform raw data into meaningful insights with powerful
                visualization tools and analytics.
              </p>
              <button style={buttonStyle}>Learn More</button>
            </div>
          </div>
        </div>
      </div>
    </React.Fragment>
  );
}

export default App;
