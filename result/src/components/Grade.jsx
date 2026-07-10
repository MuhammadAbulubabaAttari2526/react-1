function Grade({ marks }) {
    let grade = "";
  
    if (marks >= 90 && marks <= 100) {
      grade = "A";
    } else if (marks >= 80) {
      grade = "B";
    } else if (marks >= 70) {
      grade = "C";
    } else if (marks >= 60) {
      grade = "D";
    } else if (marks >= 50) {
      grade = "E";
    } else {
      grade = "F";
    }
  
    return <p>Grade: {grade}</p>;
  }
  
  export default Grade;