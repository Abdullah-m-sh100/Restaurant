import { useState } from "react";
import "./navbar.css";

import { HiBars3 } from "react-icons/hi2";
import { HiBars3BottomRight } from "react-icons/hi2";


const Navbar = () => {
  let [bars, setBars] = useState(false);

  return (
    <div className="Navbar">
      <div className="container">
        <div className="nav-logo">
          <h1>Restaurant</h1>
        </div>
        <div className="links-bars">
          <span
            onClick={() => {
              setBars(!bars);
            }}
          >
            {bars ? <HiBars3BottomRight/> : <HiBars3/>}
          </span>
        </div>
        <ul className={bars ? "active" : ""}>
          <a
            href="#hero"
            onClick={() => {
              setBars(false);
            }}
          >
            <li>WELCOME</li>
          </a>
          <a
            href="#about"
            onClick={() => {
              setBars(false);
            }}
          >
            <li>ABOUT</li>
          </a>
          <a
            href="#pricing"
            onClick={() => {
              setBars(false);
            }}
          >
            <li>PRICING</li>
          </a>
          <a
            href="#beer"
            onClick={() => {
              setBars(false);
            }}
          >
            <li>BEER</li>
          </a>
          <a
            href="#bread"
            onClick={() => {
              setBars(false);
            }}
          >
            <li>BREAD</li>
          </a>
          <a
            href="#featured"
            onClick={() => {
              setBars(false);
            }}
          >
            <li>FEATURED</li>
          </a>
          <a
            href="#reservati"
            onClick={() => {
              setBars(false);
            }}
          >
            <li>RESERVATION</li>
          </a>
          <a
            href="#contact"
            onClick={() => {
              setBars(false);
            }}
          >
            <li>CONTACT</li>
          </a>
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
