import { Link } from "react-router-dom";

export default function Navbar() {
    return (
        <nav>

            <Link to="/">Home</Link>

            {" | "}

            <Link to="/upload">Upload</Link>

            {" | "}

            <Link to="/result">Result</Link>

            {" | "}

            <Link to="/about">About</Link>

        </nav>
    );
}