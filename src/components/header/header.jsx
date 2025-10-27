import { FaArrowRight } from "react-icons/fa";
import "./header.css";
import { Link } from "react-router-dom";
export default function Header() {
  return (
    <header id="header">
      <nav className="navbar">
        <Link to="/" className="logo">Edubridge</Link>
         <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/learn">Courses</Link></li>
          <li><Link to="/contact">Contact</Link></li>
         </ul>
         <div className="account">
           <Link to="/login" className="login">Login </Link>
           <Link to="/join" className="join">Join Us <FaArrowRight /></Link>
         </div>
      </nav>
    </header>
  );
}
