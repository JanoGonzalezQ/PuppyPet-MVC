import { Navbar, Nav, Container, NavDropdown } from "react-bootstrap";
import { Link } from "react-router-dom";

function NavbarPrincipal() {
  return (
    <Navbar bg="dark" variant="dark" expand="lg" sticky="top">
      <Container>
        <Navbar.Brand as={Link} to="/">
          PuppyPet
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="navbar-puppypet" />

        <Navbar.Collapse id="navbar-puppypet">
          <Nav className="ms-auto">
            <Nav.Link as={Link} to="/">
              Inicio
            </Nav.Link>

            <NavDropdown title="Catálogo" id="catalogo-dropdown">
              <NavDropdown.Item as={Link} to="/catalogo">
                Todos
              </NavDropdown.Item>

              <NavDropdown.Divider />

              <NavDropdown.Item as={Link} to="/catalogo/Perros">
                Perros
              </NavDropdown.Item>

              <NavDropdown.Item as={Link} to="/catalogo/Gatos">
                Gatos
              </NavDropdown.Item>

              <NavDropdown.Item as={Link} to="/catalogo/Snack">
                Snack
              </NavDropdown.Item>

              <NavDropdown.Item as={Link} to="/catalogo/Accesorios">
                Accesorios
              </NavDropdown.Item>

              <NavDropdown.Item as={Link} to="/catalogo/Higiene">
                Higiene
              </NavDropdown.Item>

              <NavDropdown.Item as={Link} to="/catalogo/Juguetes">
                Juguetes
              </NavDropdown.Item>
            </NavDropdown>

            <Nav.Link as={Link} to="/nosotros">
              Nosotros
            </Nav.Link>

            <Nav.Link as={Link} to="/contacto">
              Contacto
            </Nav.Link>

            <Nav.Link as={Link} to="/carrito">
              Carrito
            </Nav.Link>

            <Nav.Link as={Link} to="/login">
              Iniciar sesión
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavbarPrincipal;