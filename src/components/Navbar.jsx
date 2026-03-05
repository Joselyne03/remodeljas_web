import { useState } from 'react'
import './Navbar.css'
import {Link} from 'react-scroll';
import { IoCloseSharp } from "react-icons/io5";

function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
  
    return (
      <nav className="navbar">
        <div className={`left-group ${isOpen ? "open" : ""}`}>
            <div className="top-row">
                <div className="logo">Logo here</div>
                <button
                    className="media-bttn menu-btn"
                    onClick={() => setIsOpen(prev => !prev)}
                >
                    {isOpen ? "Close" : "Menu"}
                </button>
            </div>
            <div className={`sections ${isOpen ? "open" : ""}`}>
                <div className="section-wrapper">
                    <Link className="nav-link" to="Home" smooth duration={700} onClick={() => setIsOpen(false)} activeClass='active-link' spy={true}>Home</Link>
                    <Link className="nav-link" to="About-Us" smooth duration={700} onClick={() => setIsOpen(false)} activeClass='active-link' spy={true}>About Us</Link>
                    <Link className="nav-link" to="Services" smooth duration={700} onClick={() => setIsOpen(false)} activeClass='active-link' spy={true}>Services</Link>
                    <Link className="nav-link" to="Projects" smooth duration={700} onClick={() => setIsOpen(false)} activeClass='active-link' spy={true}>Projects</Link>
                    <Link className="nav-link" to="Why-Us" smooth duration={700} onClick={() => setIsOpen(false)} activeClass='active-link' spy={true}>Why Us</Link>
                </div>
            </div>
        </div>
  
  
        <button className="contact-us-bttn">
          <Link to="Contact-Us" smooth duration={700}>
            Get A Free Quote
          </Link>
        </button>
  
      </nav>
    );
  }

export default Navbar