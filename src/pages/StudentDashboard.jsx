import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { API } from "../api/api";
import ProgressBar from "../components/ProgressBar";

function StudentDashboard() {
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    if (!user) return;

    fetch(`${API.enrollments}/${user._id}`)
      .then((res) => res.json())
      .then((data) => {
        setEnrollments(data);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  }, [user]);

  if (!user) {
    return (
      <div className="page-container">
        <h2>Please Login First</h2>
      </div>
    );
  }

  return (
    <div className="page-container">
      <h1>🎓 Student Dashboard</h1>

      <div className="dashboard-card">
        <h2>Welcome, {user.name} 👋</h2>
        <p>Email: {user.email}</p>
      </div>

      <div className="dashboard-stats">
        <div className="stat-card">
          <h3>{enrollments.length}</h3>
          <p>Enrolled Courses</p>
        </div>

        <div className="stat-card">
          <h3>72%</h3>
          <p>Learning Progress</p>
        </div>

        <div className="stat-card">
          <h3>3</h3>
          <p>Quiz Questions</p>
        </div>
      </div>

      <h2 style={{ marginTop: "30px" }}>📚 My Courses</h2>

      {loading ? (
        <h3>Loading...</h3>
      ) : enrollments.length === 0 ? (
        <h3>No Courses Enrolled Yet</h3>
      ) : (
        <div className="course-grid">
          {enrollments.map((item) => (
            <div className="course-card" key={item._id}>
              <img
                src={item.course.image}
                alt={item.course.title}
                className="course-image"
              />

              <div className="course-info">
                <h3>{item.course.title}</h3>
                <p><strong>Instructor:</strong> {item.course.instructor}</p>
                <p><strong>Duration:</strong> {item.course.duration}</p>
               <ProgressBar progress={item.progress} />

<p style={{ marginTop: "10px" }}>
  {item.progress}% Completed
</p>
               <button
  className="primary-btn"
  onClick={() => {
    localStorage.setItem("enrollmentId", item._id);
    window.location.href = `/courses/${item.course._id}`;
  }}
>
  Continue Learning
</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default StudentDashboard;