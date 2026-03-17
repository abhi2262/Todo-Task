import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [token, setToken] = useState("");
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("token"));
    setToken(data);
  }, [location.pathname]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };
  return (
    <>
      <div className="row">
        <div className="col-sm-12">
          <nav className="navbar navbar-expand-lg bg-body-tertiary">
            <div className="container-fluid">
              <a className="navbar-brand fw-bold ps-5 fs-2" href="#">
                <span style={{color:"orange"}}>ToDo</span>
              </a>
              <button
                className="navbar-toggler"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#navbarSupportedContent"
                aria-controls="navbarSupportedContent"
                aria-expanded="false"
                aria-label="Toggle navigation"
              >
                <span className="navbar-toggler-icon" />
              </button>
              <div
                className="collapse navbar-collapse"
                id="navbarSupportedContent"
              >
                <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                  {!token ? (
                    <>
                      <li className="nav-item pt-2 fw-bold ps-3">
                        <Link
                          className="nav-link "
                          aria-current="page"
                          to="/"
                        >
                          Login
                        </Link>
                      </li>
                      <li className="nav-item fw-bold pt-2 ps-2">
                        <Link className="nav-link" to="/register">
                          Register
                        </Link>
                      </li>
                    </>
                  ) : (
                    <>
                      <li className="nav-item pt-2 fw-bold ps-4">
                        <Link className="nav-link" to="/create">
                          Create
                        </Link>
                      </li>
                      <li className="nav-item fw-bold pt-2">
                        <Link className="nav-link" to="/view">
                          View
                        </Link>
                      </li>
                      <li className="nav-item ps-5">
                        <Link
                          className="nav-link"
                          to="/"
                          onClick={handleLogout}
                        >
                          <button className="btn btn-primary"> Logout</button>
                        </Link>
                      </li>
                    </>
                  )}
                </ul>
              </div>
            </div>
          </nav>
        </div>
      </div>
    </>
  );
};

export default Header;
