import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function CourseDetails() {
  const { id } = useParams();
  console.log("Course ID:",id);
  console.log("URL ID:",id);

  const [course, setCourse] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:5000/api/courses/${id}`)
      .then((res) => res.json())
      .then((data) => setCourse(data))
      .catch((err) => console.log(err));
  }, [id]);

  const handleEnroll = async () => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
      alert("Please login first!");
      return;
    }

    try {
      const response = await fetch(
        "http://localhost:5000/api/enrollments",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            user: user._id,
            course: course._id,
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        alert("🎉 Course Enrolled Successfully!");
      } else {
        alert(data.message);
      }
    } catch (error) {
      alert("Server Error");
    }
  };

  if (!course) {
    return <h2 style={{ textAlign: "center" }}>Loading...</h2>;
  }

  return (
    <div className="course-details">
      <div className="course-banner">
        <img
          src={course.image}
          alt={course.title}
        />
      </div>

      <div className="course-content">
        <h1>{course.title}</h1>

        <p>{course.description}</p>

        <div className="course-info">
          <div>
            <h3>👨‍🏫 Instructor</h3>
            <p>{course.instructor}</p>
          </div>

          <div>
            <h3>⏳ Duration</h3>
            <p>{course.duration}</p>
          </div>

          <div>
            <h3>⭐ Rating</h3>
            <p>{course.rating} / 5</p>
          </div>
        </div>

        <button
          className="primary-btn"
          onClick={handleEnroll}
        >
          Enroll Now
        </button>
      </div>
    </div>
  );
}

export default CourseDetails;