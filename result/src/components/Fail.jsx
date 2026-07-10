function Fail({ marks }) {
    if (marks < 50) {
      return <p style={{ color: "red" }}>Status: Fail</p>;
    }
  
    return <p style={{ color: "green" }}>Status: Pass</p>;
  }
  
  export default Fail;