import { useState } from "react";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import StudentList from "./components/StudentList";
import Footer from "./components/Footer";
import "./App.css";

function App() {

  const [showStudents, setShowStudents] = useState(true);

  const students = [
    {
      id: 1,
      name: "Yuvraj Singh",
      age: 20,
      course: "Computer Science",
      grade: "A+"
    },
    {
      id: 2,
      name: "Priya Mehta",
      age: 19,
      course: "Information Technology",
      grade: "C+"
    },
    {
      id: 3,
      name: "Arjun Singh",
      age: 21,
      course: "Electronics",
      grade: "B+"
    }
  ];

  return (
    <>

      <Header />

      <div className="container">

        <Sidebar />

        <main className="main">

          <button
            className="toggle-btn"
            onClick={() => setShowStudents(!showStudents)}
          >
            {showStudents ? "Hide Students" : "Show Students"}
          </button>

          <StudentList
            students={students}
            showStudents={showStudents}
          />

        </main>

      </div>

      <Footer />

    </>
  );
}

export default App;