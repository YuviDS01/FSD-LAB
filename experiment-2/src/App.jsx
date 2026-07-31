import StudentCard from "./components/StudentCard";
import "./App.css";
function App() {
  const students = [
    { id: 101, name: "Yuvraj Singh", age: 20, course: "CSE", grade: "A+" },
    { id: 102, name: "Aryan Sharma", age: 20, course: "CSE", grade: "B+" },
    { id: 103, name: "Mehak Singh", age: 19, course: "ECE", grade: "A+" },
    { id: 104, name: "Rohan Verma", age: 22, course: "ME", grade: "B" },
    { id: 105, name: "Ishita Kapoor", age: 20, course: "CE", grade: "A" }
  ];
  return (
    <div className="app">
      <h1>Student Directory</h1>
      <div className="student-list">
        {students.map((student) => (
          <StudentCard
            key={student.id}
            name={student.name}
            age={student.age}
            course={student.course}
            grade={student.grade}
          />
        ))}
      </div>
    </div>
  );
}
export default App;