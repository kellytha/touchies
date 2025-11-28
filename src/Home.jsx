import "../src/Home.css"

function Home() {
  return (
    <div className="home-container">
        <p>Welcome to Touchies</p>



      {/* HERO SECTION */}
        <section id="news" className="section">
        <h2 className="section-title">Latest News</h2>
        <p className="section-subtitle">
            Stay updated with the latest Touch Rugby news worldwide.
        </p>

        <a href="/news" className="card-link">
            <div className="card clickable-card">
            <div className="preview-box">
                <p>No news articles yet. Preview will appear here.</p>
            </div>
            <div className="card-btn">View News</div>
            </div>
        </a>
        </section>


        <section className="section">
        <h2 className="section-title">Upcoming Events</h2>
        <p className="section-subtitle">
            Major tournaments and events across South Africa & beyond.
        </p>

        <a href="/events" className="card-link">
            <div className="card clickable-card">
            <div className="preview-box">
                <p>Event pictures will appear here.</p>
            </div>
            <div className="card-btn">View Events</div>
            </div>
        </a>
        </section>

      {/* LEAGUES SECTION */}
      <section className="section">
        <h2 className="section-title">Touch Leagues</h2>
        <p className="section-subtitle">
          Find and join Touch Rugby leagues near you.
        </p>
        <div className="card">
          <a href="">Find Leagues</a>
        </div>
      </section>

    </div>
  );
}

export default Home;
