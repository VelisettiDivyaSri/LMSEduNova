import { useEffect, useState } from "react";
import CourseCard from "../components/CourseCard";
import { API } from "../api/api";

function Courses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
  const fetchCourses = async () => {
    try {
      const res = await fetch(API.courses);

      if (!res.ok) {
        throw new Error("Failed to fetch courses");
      }

      const data = await res.json();
      console.log(data);

      setCourses(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  fetchCourses();
}, []);
  if (loading) return <h2>Loading...</h2>;

  return (
    <div className="course-grid">
      {courses.map((course) => (
        <CourseCard
          key={course._id}
          id={course._id}
          title={course.title}
          image={course.image}
          instructor={course.instructor}
          duration={course.duration}
          rating={course.rating}
        />
      ))}
    </div>
  );
}

export default Courses;