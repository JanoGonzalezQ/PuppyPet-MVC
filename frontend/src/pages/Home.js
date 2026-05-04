import { Container, Row, Col, Button, Card } from "react-bootstrap";
import { Link } from "react-router-dom";

function Home() {
  return (
    <>
      <section className="hero-section">
        <Container>
          <Row className="align-items-center py-5">
            <Col md={7}>
              <h1 className="display-5 fw-bold">
                PuppyPet
              </h1>

              <p className="lead">
                Punto de venta para tienda de mascotas con catálogo dinámico,
                carrito de compras y generación de boleta en formato XML.
              </p>

              <Button as={Link} to="/catalogo" variant="primary" size="lg">
                Ver catálogo
              </Button>
            </Col>

            <Col md={5} className="mt-4 mt-md-0">
              <Card className="shadow-sm">
                <Card.Body>
                  <Card.Title>Objetivo del sistema</Card.Title>
                  <Card.Text>
                    Simular una venta desde productos de catálogo y generar
                    un XML asociado a la boleta de venta.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      <Container className="py-5">
        <Row>
          <Col md={4}>
            <Card className="h-100 shadow-sm">
              <Card.Body>
                <Card.Title>Catálogo</Card.Title>
                <Card.Text>
                  Productos cargados desde base de datos mediante API REST.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4} className="mt-3 mt-md-0">
            <Card className="h-100 shadow-sm">
              <Card.Body>
                <Card.Title>Carrito</Card.Title>
                <Card.Text>
                  Selección de productos, cálculo de cantidades y totales.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4} className="mt-3 mt-md-0">
            <Card className="h-100 shadow-sm">
              <Card.Body>
                <Card.Title>XML</Card.Title>
                <Card.Text>
                  Al confirmar la venta, el backend genera el documento XML.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </>
  );
}

export default Home;