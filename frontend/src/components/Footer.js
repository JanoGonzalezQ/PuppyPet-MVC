import { Container } from "react-bootstrap";

function Footer() {
  return (
    <footer className="bg-dark text-light py-4 mt-5">
      <Container className="text-center">
        <p className="mb-1">PuppyPet SPA</p>
        <small>
          Punto de venta académico con generación de boleta XML.
        </small>
      </Container>
    </footer>
  );
}

export default Footer;