function StudentCard({ name, age, course, grade }) {
  return (
    <div className="student-card">
      <h2>{name}</h2>
      <p><strong>Age:</strong> {age}</p>
      <p><strong>Course:</strong> {course}</p>
      <p><strong>Grade:</strong> {grade}</p>
    </div>
  );
}
export default StudentCard;