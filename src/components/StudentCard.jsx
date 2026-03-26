function StudentCard({ student }) {
  return (
    <div className="card">
      <h2>{student.name}</h2>
      <p><strong>Course:</strong> {student.course}</p>

      {/* Conditional Rendering */}
      <p className={student.isActive ? "active" : "inactive"}>
        Status: {student.isActive ? "Active" : "Inactive"}
      </p>
    </div>
  );
}

export default StudentCard;