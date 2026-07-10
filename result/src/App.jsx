import StudentResult from "./components/StudentResult";


function App() {
  const students = [
    { name: "Ali", marks: 95 },
    { name: "Ahmed", marks: 82 },
    { name: "Sara", marks: 74 },
    { name: "Ayesha", marks: 67 },
    { name: "John", marks: 55 },
    { name: "Usman", marks: 42 },
  ];

  return (
    <div>
      <h1>Student Results</h1>

      {students.map((student, index) => (
        <StudentResult key={index} student={student} />
      ))}

      <hr />
    </div>
  );
}

export default App;