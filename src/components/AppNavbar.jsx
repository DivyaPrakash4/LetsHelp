import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const AppNavbar = () => {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand" to="/">Lost-Found-Community</Link>
        <div>
          {user ? (
            <>
              <span className="text-white me-3">Hi, {user.username}</span>
              <button className="btn btn-sm btn-outline-light" onClick={logout}>
                Logout
              </button>
            </>
          ) : (
            <Link className="btn btn-sm btn-light" to="/auth">Login</Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default AppNavbar;
