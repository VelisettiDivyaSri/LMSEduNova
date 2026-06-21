import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="sidebar">

      <h2 className="sidebar-logo">EduNova</h2>

      <ul className="sidebar-menu">

        <li>
          <Link to="/dashboard">🏠 Dashboard</Link>
        </li>

        <li>
          <Link to="/courses">📚 Courses</Link>
        </li>

        <li>
          <Link to="/quiz">📝 Quiz</Link>
        </li>

        <li>
          <Link to="/certificate">🏆 Certificates</Link>
        </li>

        <li>
          <Link to="/profile">👤 Profile</Link>
        </li>

        <li>
          <Link to="/login">🚪 Logout</Link>
        </li>

      </ul>

    </div>
  );
}

export default Sidebar;