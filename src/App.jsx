import StudentCard from "./components/StudentCard";

function App() {
  const students = [
    { id: 1, name: "Arun", course: "React", isActive: true },
    { id: 2, name: "Priya", course: "Node", isActive: false },
    { id: 3, name: "Rahul", course: "Angular", isActive: true },
    { id: 4, name: "Sneha", course: "Python", isActive: false },
  ];

  return (
    <div className="app">
      <h1>🎓 Student List App</h1>

      <div className="card-container">
        {students.map((student) => (
          <StudentCard key={student.id} student={student} />
        ))}
      </div>
    </div>
  );
}

export default App;