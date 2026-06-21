import { Link } from "react-router-dom";

function Home() {
  return (
    <>
      <section className="hero">

        <div className="hero-content">

          <span className="tag">#1 Interactive Learning Platform</span>

          <h1>
            Learn Skills <br />
            Build Your Career
          </h1>

          <p>
            Master Web Development, Programming, AI and Database
            Technologies through high-quality courses, quizzes,
            assignments and certificates.
          </p>

          <div className="hero-buttons">
            <Link to="/register">
              <button className="primary-btn">
                Get Started
              </button>
            </Link>

            <Link to="/courses">
              <button className="secondary-btn">
                Explore Courses
              </button>
            </Link>
          </div>

        </div>

        <div className="hero-image">
          <img
            src="https://cdn-icons-png.flaticon.com/512/3135/3135755.png"
            alt="Student"
          />
        </div>

      </section>

      <section className="stats">

        <div className="stat-card">
          <h2>120+</h2>
          <p>Courses</p>
        </div>

        <div className="stat-card">
          <h2>5000+</h2>
          <p>Students</p>
        </div>

        <div className="stat-card">
          <h2>50+</h2>
          <p>Mentors</p>
        </div>

        <div className="stat-card">
          <h2>98%</h2>
          <p>Success Rate</p>
        </div>

      </section>
    </>
  );
}

export default Home;