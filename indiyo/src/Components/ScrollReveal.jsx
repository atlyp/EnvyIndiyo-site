import "../ScrollReveal.css"; // Import the CSS file 

const ScrollReveal = ({ children }) => {
  return (
    <>
      <section className="reveal-section">
        <div id="reveal-grid">
          {/* Left curtain/door */}
          <div className="reveal-left"></div>

          {/* Center content container where your component lives */}
          <div className="reveal-middle">
            
            {children}

          </div>

          {/* Right curtain/door */}
          <div className="reveal-right"></div>
        </div>
      </section>

      {/* Spacer / Extra content area below */}
      <div className="reveal-spacer">
        <h2>And more content here if you like</h2>
      </div>
    </>
  );
};

export default ScrollReveal;
