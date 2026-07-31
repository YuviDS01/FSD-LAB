function StudentCard({ student }) {
  return (
    <div className="card">
      <h3>{student.name}</h3>
      <p><strong>Age:</strong> {student.age}</p>
      <p><strong>Course:</strong> {student.course}</p>
      <p><strong>Grade:</strong> {student.grade}</p>
    </div>
  );
}
export default StudentCard;