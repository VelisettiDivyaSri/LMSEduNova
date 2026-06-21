import Sidebar from "../components/Sidebar";
import { Link } from "react-router-dom";

function InstructorDashboard() {
  return (
    <div className="dashboard">
      <Sidebar />

      <div className="dashboard-content">

        <div className="dashboard-header">
          <div>
            <h1>Instructor Dashboard 👨‍🏫</h1>
            <p>Manage your courses, students and quizzes.</p>
          </div>

          <Link to="/add-course" className="action-btn">
            + Add Course
          </Link>
        </div>

        <div className="course-grid">

          <div className="course-card">
            <h3>📚 Total Courses</h3>
            <h1>8</h1>
            <p>Published Courses</p>
          </div>

          <div className="course-card">
            <h3>👨‍🎓 Total Students</h3>
            <h1>245</h1>
            <p>Active Learners</p>
          </div>

          <div className="course-card">
            <h3>⭐ Rating</h3>
            <h1>4.9</h1>
            <p>Average Rating</p>
          </div>

          <div className="course-card">
            <h3>📝 Total Quizzes</h3>
            <h1>15</h1>
            <p>Created Quizzes</p>
          </div>

        </div>

        <div className="dashboard-bottom">

          <div className="course-card">
            <h2>Recent Activities</h2>
            <ul className="activity-list">
              <li>✅ React Course updated</li>
              <li>🎓 12 students completed Python</li>
              <li>📝 Java Quiz created</li>
              <li>🏆 5 certificates issued</li>
            </ul>
          </div>

          <div className="course-card">
            <h2>Quick Actions</h2>

            <div className="quick-buttons">
              <Link to="/add-course" className="action-btn">
                Add Course
              </Link>

              <Link to="/quiz" className="action-btn">
                Create Quiz
              </Link>

              <Link to="/students" className="action-btn">
                View Students
              </Link>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}

export default InstructorDashboard;