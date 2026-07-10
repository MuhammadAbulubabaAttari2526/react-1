import Grade from "./Grade";
import Fail from "./Fail";

function StudentResult({ student }) {
  return (
    <div>
      <h3>Name: {student.name}</h3>
      <p>Marks: {student.marks}</p>

      <Grade marks={student.marks} />
      <Fail marks={student.marks} />

      <hr />
    </div>
  );
}

export default StudentResult;