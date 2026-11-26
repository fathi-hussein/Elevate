import { NavLink } from "react-router-dom";
import { Link } from "react-router-dom";

export default function Navbar() {
    return (
        <header className="header">
        <nav className="navbar container">

            <Link to="/" className="logo">
                elev<span>ate.</span>
            </Link>

            <ul className="nav-links">
                <li><NavLink  to="/" >Home</NavLink></li>
                <li><NavLink to="/explore">Explore</NavLink></li>
                <li><NavLink to="/about">About</NavLink></li>
            </ul>

        </nav>
    </header>
    );
}