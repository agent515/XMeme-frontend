import { React } from "react";
import { Link } from "react-router-dom";

export default function Http404NotFound(props) {
    return(
        <div className="container">
            <br />
            <br />
            <h1>404 - Not Found!</h1>
            <Link to="/">
                <h4>Return to Home Page</h4>
            </Link>
        </div>
    );
}