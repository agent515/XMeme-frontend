import {React, Component} from "react";
import {Navbar} from "react-bootstrap";
import { FaEarlybirds } from "@react-icons/all-files/fa/FaEarlybirds";
import "../index.css";
export default class MyNavbar extends Component {
    
    render() {
        return(
            <Navbar className="navbar justify-content-center" variant="dark"  fixed="top">
            <Navbar.Brand  href="/"><FaEarlybirds className="align-top" size={25}/>&nbsp;XMeme</Navbar.Brand>
            <Navbar.Toggle aria-controls="responsive-navbar-nav" />
            </Navbar>
        );
    }
}