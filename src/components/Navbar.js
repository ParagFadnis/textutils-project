
import React from 'react';
//import { Link } from 'react-router-dom';

export default function Navbar(props) {
  return (
    <nav className={`navbar navbar-expand-lg navbar-${props.mode} bg-${props.mode}`}>
      <div className="container-fluid">

        <a className="navbar-brand" href="#">
          TextUtils
        </a>

        <ul className="navbar-nav me-auto">
          <li className="nav-item">
            <a className="nav-link active" href="#">Home</a>
          </li>

          <li className="nav-item">
            <a className="nav-link" href="#">About</a>
          </li>
        </ul>

        {/* <form className="d-flex">
          <input
            className="form-control me-2"
            type="search"
            placeholder="Search"
          />
          <button className="btn btn-outline-success" type="submit">
            Search
          </button>
        </form> */}
        <div className={`switch mx-2 text${props.mode}`}>
          <input type="checkbox" onClick={props.tooglemode} value="" id="switch" role="switch" switch aria-label="..." />
          <label>Enable Dark Mode</label>
        </div>

      </div>
    </nav>
  );
}
