import { useEffect, useState } from "react";
import { API } from "../api/api";

function Certificate() {
  const [progress, setProgress] = useState(0);

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    if (!user) return;

    fetch(`${API.enrollments}/${user._id}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.length > 0) {
          setProgress(data[0].progress);
        }
      })
      .catch((err) => console.log(err));
  }, []);

  if (!user) {
    return <h2>Please Login First</h2>;
  }

  if (progress < 100) {
    return (
      <div className="page-container">
        <h1>🎓 Certificate</h1>
        <h3>
          Complete your course and pass the quiz to unlock your certificate.
        </h3>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="certificate-card">
        <h1>🏆 Certificate of Completion</h1>

        <p>This certificate is proudly presented to</p>

        <h2>{user.name}</h2>

        <p>For successfully completing the course.</p>

        <button
          className="primary-btn"
          onClick={() => window.print()}
        >
          Download Certificate
        </button>
      </div>
    </div>
  );
}

export default Certificate;