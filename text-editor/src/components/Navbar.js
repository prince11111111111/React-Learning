import React from 'react'
import PropTypes from 'prop-types'
import { Link } from "react-router";


 function Navbar({
  title_0 = "AppName",
  title_1 = "Home",
  title_2 = "About",
  title_3 = "Help",
  mode = "dark",
  toggleTheme
}){

  return(
  <nav className="navbar md:navbar-expand bg-1 ">
<div className="container-fluid">
  <Link className="navbar-brand" to="/">{title_0}</Link>
  <button className="btn-icon navbar-toggler" type="button" data-bs-toggle="drawer" data-bs-target="#navbarDrawer" aria-controls="navbarDrawer" aria-label="Toggle navigation">
    <span className="navbar-toggler-icon" aria-hidden="true"></span>
  </button>
  <dialog className="drawer drawer-end" id="navbarDrawer" aria-labelledby="navbarDrawerLabel">
    <div className="drawer-body mb-2 md:mb-0">
      <ul className="nav navbar-nav me-auto">
        <li className="nav-item">
          <Link className="nav-link" to="/">{title_1}</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/about">{title_2}</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/help">{title_3}</Link>
        </li>
      </ul>
    </div>
  </dialog>
  <button type="button" className={`btn btn-sm ${mode === 'light' ? 'btn-dark' : 'btn-light'} ms-auto`} aria-label={mode === 'light' ? 'Switch to dark theme' : 'Switch to light theme'} onClick={toggleTheme}>
  <i className={`bi ${mode === 'light' ? 'bi-moon-stars' : 'bi-sun'}`}></i>
  </button>
</div>
</nav>
  ) 
};

export default Navbar;