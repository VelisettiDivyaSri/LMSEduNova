function CourseCard(props) {
  const { id, title, image, instructor, duration, rating } = props;

  console.log("Card ID:", id);

  return (
    <div className="course-card">
      <img src={image} alt={title} className="course-image" />

      <div className="course-info">
        <h2>{title}</h2>

        <p><strong>Instructor:</strong> {instructor}</p>

        <p><strong>Duration:</strong> {duration}</p>

        <p>⭐ {rating} / 5</p>

        <button
          className="primary-btn"
          onClick={() => {
            console.log("ID =", id);
            window.location.href = `/courses/${id}`;
          }}
        >
          View Details
        </button>
      </div>
    </div>
  );
}

export default CourseCard;