import StudentCard from "./StudentCard";
function StudentList({ students, showStudents }) {
  return (
    <section>
      <h2>Student Records</h2>
      {
        showStudents
        ?
        students.map((student) => (
          <StudentCard
            key={student.id}
            student={student}
          />
        )) :
        <h3>No student records available.</h3>
      }
    </section>
  );
}
export default StudentList;