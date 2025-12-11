import React from "react";
import { Link } from "react-router-dom";

const LostFound = () => {
  return (
    <div className="container mt-5 text-center">
      <h2>Lost & Found Section</h2>
      <p className="lead">Choose an option below:</p>
      <div className="d-flex justify-content-center gap-3 mt-4">
        <Link to="/report-lost" className="btn btn-danger btn-lg">
          Report Lost
        </Link>
        <Link to="/report-found" className="btn btn-success btn-lg">
          Report Found
        </Link>
        <Link to="/search-items" className="btn btn-primary btn-lg">
          Search Item
        </Link>
      </div>
    </div>
  );
};

export default LostFound;
