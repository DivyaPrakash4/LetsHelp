import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="container text-center mt-5">
      <h1>Welcome to Lost & Found + Community Help</h1>
      <p className="lead">Choose where you want to go:</p>
      <div className="d-flex justify-content-center gap-3 mt-4">
        <Link to="/lost-found" className="btn btn-primary btn-lg">
          Find / Lost
        </Link>
        <Link to="/community" className="btn btn-success btn-lg">
          Community Help
        </Link>
      </div>
    </div>
  );
};

export default Home;
