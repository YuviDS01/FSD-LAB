function StudentProfile() {
  const name = "Jyotir Nandan Tiwari";
  const course = "INFORMATION TECHNOLOGY";
  const age = 21;

  return (
    <div className="student-card">
      <h2>Student Profile</h2>
      <p><strong>Name:</strong> {name}</p>
      <p><strong>Course:</strong> {course}</p>
      <p><strong>Age:</strong> {age}</p>
    </div>
  );
}

export default StudentProfile;