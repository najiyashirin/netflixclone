import React, { useEffect, useRef } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Navbar.css";
import logo from "../../assets/logo.png";
import search_icon from "../../assets/search_icon.svg";
import bell_icon from "../../assets/bell_icon.svg";
import profile_img from "../../assets/profile_img.png";
import caret_icon from "../../assets/caret_icon.svg";
import { logout } from "../../firebase";

function Navbar() {
  const navRef = useRef();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY >= 80) {
        navRef.current.classList.add("bg-dark");
      } else {
        navRef.current.classList.remove("bg-dark");
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      ref={navRef}
      className="navbar navbar-expand-lg navbar-dark fixed-top px-4 py-3"
      style={{
        background: "linear-gradient(180deg, rgba(0,0,0,0.8) 10%, transparent)",
      }}
    >
      <div className="container-fluid">
        <a className="navbar-brand" href="#">
          <img src={logo} alt="Netflix Logo" height="40" />
        </a>

        <button
          className="navbar-toggler border-0"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0 ms-4">
            <li className="nav-item">
              <a className="nav-link active" href="#">
                Home
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">
                TV Shows
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">
                Movies
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">
                New & Popular
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">
                My List
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">
                Browse By Languages
              </a>
            </li>
          </ul>

          <div className="d-flex align-items-center gap-3">
            <img src={search_icon} alt="Search" width="22" />
            <p className="m-0 d-none d-lg-block">My Space</p>
            <img src={bell_icon} alt="Bell" width="22" />

            <div className="dropdown">
              <button
                className="btn dropdown-toggle border-0 d-flex align-items-center p-0 text-white"
                data-bs-toggle="dropdown"
              >
                <img
                  src={profile_img}
                  alt="Profile"
                  className="rounded"
                  width="35"
                  height="35"
                />
                <img src={caret_icon} alt="Caret" className="ms-2" width="14" />
              </button>
              <ul className="dropdown-menu dropdown-menu-end bg-dark text-light border-0">
                <li>
                  <button
                    className="dropdown-item text-light bg-dark"
                    onClick={() => logout()}
                  >
                    Sign Out of Netflix
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
