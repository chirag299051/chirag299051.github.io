import { useContext } from "react";
import { Context } from "../context";
import { Navbar, Nav, Container } from "react-bootstrap";
const Header = () => {
  const { activeSection, navigateToSection } = useContext(Context);
  return (
    <Navbar collapseOnSelect className="header" expand="md">
      <Container fluid className="header-container">
        <Navbar.Toggle aria-controls="navbar-nav" className="navbar-toggle" />
        <Navbar.Collapse id="navbar-nav">
          <Nav activeKey={activeSection} className="nav-links">
            <Nav.Link
              eventKey="About"
              href="#About"
              onClick={() => navigateToSection("About")}
            >
              About
            </Nav.Link>
            <Nav.Link
              eventKey="Skills"
              href="#Skills"
              onClick={() => navigateToSection("Skills")}
            >
              Skills
            </Nav.Link>
            <Nav.Link
              eventKey="Projects"
              href="#Projects"
              onClick={() => navigateToSection("Projects")}
            >
              Projects
            </Nav.Link>
            <Nav.Link
              eventKey="Contact"
              href="#Contact"
              onClick={() => navigateToSection("Contact")}
            >
              Contact
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};
export default Header;
