import React from "react";

function FactCard({ fact }) {
  return (
    <div className="card mt-4 shadow-sm">
      <div className="card-body">
        <h5 className="card-title"> Random Cat Fact</h5>
        <p className="card-text">{fact}</p>
      </div>
    </div>
  );
}

export default FactCard;
