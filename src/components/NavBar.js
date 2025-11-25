import { Navbar, Nav, Container } from "react-bootstrap";
import { Link } from "react-router-dom";
import "../components/NavBar.css";

function NavBar() {
    return (
        <Navbar
            expand="lg"
            fixed="top"
            className="custom-navbar"
        >
            <Container>
                <Navbar.Brand as={Link} to="/" className="navbar-brand-custom">
                    Advika Beejawat
                </Navbar.Brand>

                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="ms-auto">
                        <Nav.Link as={Link} to="/">Home</Nav.Link>
                        <Nav.Link as={Link} to="/about">About Me</Nav.Link>
                        <Nav.Link as={Link} to="/spotify">Spotify</Nav.Link>
                        <Nav.Link as={Link} to="/hobbies">Hobbies</Nav.Link>
                        <Nav.Link as={Link} to="/timeline">Timeline</Nav.Link>
                        <Nav.Link as={Link} to="/travel">Travel Globe</Nav.Link>
                        <Nav.Link as={Link} to="/visionboard">VisionBoard</Nav.Link>

                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}

export default NavBar;
