import { useState, useEffect } from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import { products } from "../data/products";
import ProductCard from "../components/ProductCard";

const Grooming = () => {
  const [groomingProducts, setGroomingProducts] = useState([]);

  useEffect(() => {
    // Filter products for grooming category
    const filtered = products.filter(
      (product) => product.category === "grooming"
    );
    setGroomingProducts(filtered);
  }, []);

  const groomingServices = [
    {
      id: 1,
      name: "Basic Grooming Package",
      description: "Bath, brush, nail trim, and ear cleaning",
      price: 2000,
      duration: "2 hours",
      image:
        "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=400&h=400&fit=crop",
    },
    {
      id: 2,
      name: "Premium Grooming Package",
      description:
        "Full grooming with styling, teeth cleaning, and aromatherapy",
      price: 3500,
      duration: "3 hours",
      image:
        "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=400&h=400&fit=crop",
    },
    {
      id: 3,
      name: "Spa Treatment",
      description: "Luxury spa experience with massage and premium products",
      price: 5000,
      duration: "4 hours",
      image:
        "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=400&h=400&fit=crop",
    },
  ];

  return (
    <div
      style={{
        width: "100vw",
        minHeight: "100vh",
        margin: 0,
        padding: 0,
        overflow: "hidden",
      }}
    >
      <Container
        fluid
        className="py-4"
        style={{
          maxWidth: "100%",
          width: "100%",
          paddingLeft: "15px",
          paddingRight: "15px",
        }}
      >
        {/* Header Section */}
        <Row className="mb-5">
          <Col className="text-center">
            <h1 className="fw-bold mb-3">
              <i className="bi bi-scissors text-primary me-3"></i>
              Pet Grooming
            </h1>
            <p className="lead text-muted">
              Keep your pets looking and feeling their best with our
              professional grooming products and services
            </p>
            <nav aria-label="breadcrumb">
              <ol className="breadcrumb justify-content-center">
                <li className="breadcrumb-item">
                  <Link to="/" className="text-decoration-none">
                    Home
                  </Link>
                </li>
                <li className="breadcrumb-item">
                  <Link to="/products" className="text-decoration-none">
                    Products
                  </Link>
                </li>
                <li className="breadcrumb-item active" aria-current="page">
                  Grooming
                </li>
              </ol>
            </nav>
          </Col>
        </Row>

        {/* Grooming Services Section */}
        <Row className="mb-5">
          <Col>
            <h2 className="fw-bold mb-4 text-center">
              Professional Grooming Services
            </h2>
            <Row className="g-4">
              {groomingServices.map((service) => (
                <Col lg={4} md={6} key={service.id}>
                  <Card className="h-100 shadow-sm border-0 service-card">
                    <Card.Img
                      variant="top"
                      src={service.image}
                      alt={service.name}
                      style={{ height: "200px", objectFit: "cover" }}
                    />
                    <Card.Body className="d-flex flex-column">
                      <Card.Title className="fw-bold">
                        {service.name}
                      </Card.Title>
                      <Card.Text className="text-muted flex-grow-1">
                        {service.description}
                      </Card.Text>
                      <div className="d-flex justify-content-between align-items-center mb-3">
                        <div>
                          <span className="fw-bold text-primary fs-5">
                            ₹{service.price.toLocaleString("en-IN")}
                          </span>
                          <small className="text-muted ms-2">
                            ({service.duration})
                          </small>
                        </div>
                      </div>
                      <div className="d-grid">
                        <Button variant="primary" as={Link} to="/services">
                          <i className="bi bi-calendar-plus me-2"></i>
                          Book Now
                        </Button>
                      </div>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>
          </Col>
        </Row>

        {/* Grooming Products Section */}
        <Row className="mb-5">
          <Col>
            <h2 className="fw-bold mb-4 text-center">Grooming Products</h2>
            {groomingProducts.length > 0 ? (
              <Row className="g-4">
                {groomingProducts.map((product) => (
                  <Col lg={3} md={6} key={product.id}>
                    <ProductCard product={product} />
                  </Col>
                ))}
              </Row>
            ) : (
              <div className="text-center py-5">
                <i
                  className="bi bi-scissors text-muted"
                  style={{ fontSize: "4rem" }}
                ></i>
                <h4 className="mt-3 mb-2">No grooming products available</h4>
                <p className="text-muted mb-4">
                  Check back soon for our grooming product collection!
                </p>
                <Button as={Link} to="/products" variant="primary">
                  Browse All Products
                </Button>
              </div>
            )}
          </Col>
        </Row>

        {/* Grooming Tips Section */}
        <div
          className="py-5 bg-light"
          style={{
            width: "100vw",
            marginLeft: "calc(-50vw + 50%)",
            marginRight: "calc(-50vw + 50%)",
          }}
        >
          <Container fluid>
            <Row>
              <Col className="text-center mb-4">
                <h3 className="fw-bold mb-3">Grooming Tips & Benefits</h3>
              </Col>
            </Row>
            <Row className="g-4">
              <Col md={3} className="text-center">
                <i className="bi bi-heart text-danger fs-1 mb-3"></i>
                <h5 className="fw-bold">Health Benefits</h5>
                <p className="text-muted">
                  Regular grooming promotes healthy skin and coat
                </p>
              </Col>
              <Col md={3} className="text-center">
                <i className="bi bi-scissors text-primary fs-1 mb-3"></i>
                <h5 className="fw-bold">Professional Care</h5>
                <p className="text-muted">
                  Expert grooming techniques for all pet types
                </p>
              </Col>
              <Col md={3} className="text-center">
                <i className="bi bi-star text-warning fs-1 mb-3"></i>
                <h5 className="fw-bold">Premium Products</h5>
                <p className="text-muted">
                  High-quality, pet-safe grooming products
                </p>
              </Col>
              <Col md={3} className="text-center">
                <i className="bi bi-clock text-success fs-1 mb-3"></i>
                <h5 className="fw-bold">Convenient Scheduling</h5>
                <p className="text-muted">
                  Flexible appointment times that work for you
                </p>
              </Col>
            </Row>
          </Container>
        </div>

        {/* Call to Action */}
        <Row className="mt-5 text-center">
          <Col>
            <h3 className="fw-bold mb-3">Ready to Pamper Your Pet?</h3>
            <p className="lead text-muted mb-4">
              Book a professional grooming session or shop our grooming products
              today!
            </p>
            <div className="d-flex gap-3 justify-content-center flex-wrap">
              <Button as={Link} to="/services" variant="primary" size="lg">
                <i className="bi bi-calendar-check me-2"></i>
                Book Grooming Service
              </Button>
              <Button
                as={Link}
                to="/products?category=grooming"
                variant="outline-primary"
                size="lg"
              >
                <i className="bi bi-bag me-2"></i>
                Shop Grooming Products
              </Button>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Grooming;
