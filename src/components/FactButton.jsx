import React from "react";

function FactButton({ fetchFact }) {
  return (
    <button className="btn btn-primary mt-3" onClick={fetchFact}>
      New Fact 
    </button>
  );
}

export default FactButton;
