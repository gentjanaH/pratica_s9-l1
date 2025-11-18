import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import "../style/MyNav.css"


const MyNav = function () {
    return (
        <Navbar expand="lg" bg="dark" data-bs-theme="dark" sticky="top" className="border-bottom">
            <Container fluid >
                <Navbar.Brand href="start" className="fw-bold text-info custom-font">EPI-BOOKS</Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="me-auto">
                        <Nav.Link href="#home">Home</Nav.Link>
                        <Nav.Link href="#link">About</Nav.Link>
                        <Nav.Link href="#footer">Browse</Nav.Link>
                        <NavDropdown title="Category" id="basic-nav-dropdown">

                            <NavDropdown.Item onClick={() => this.setState({ genre: "fantasy" })}>
                                Fantasy
                            </NavDropdown.Item>
                            <NavDropdown.Item onClick={() => this.setState({ genre: "horror" })}>Horror</NavDropdown.Item>
                            <NavDropdown.Divider />
                            <NavDropdown.Item onClick={() => this.setState({ genre: "all" })}>
                                All
                            </NavDropdown.Item>
                        </NavDropdown>

                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}

export default MyNav;