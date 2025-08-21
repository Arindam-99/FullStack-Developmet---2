import React, { useState, useEffect } from "react";
import { Container, Row, Col, Card, Button, Form } from "react-bootstrap";
import { Link } from "react-router-dom";
import { products, petTypes } from "../data/products";
import ProductCard from "../components/ProductCard";

const Accessories = () => {
  const [accessoryProducts, setAccessoryProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [selectedPetType, setSelectedPetType] = useState("all");

  useEffect(() => {
    // Filter products for accessories category
    const filtered = products.filter(
      (product) => product.category === "accessories"
    );
    setAccessoryProducts(filtered);
    setFilteredProducts(filtered);
  }, []);

  useEffect(() => {
    // Filter by pet type
    if (selectedPetType === "all") {
      setFilteredProducts(accessoryProducts);
    } else {
      const filtered = accessoryProducts.filter(
        (product) => product.petType === selectedPetType
      );
      setFilteredProducts(filtered);
    }
  }, [selectedPetType, accessoryProducts]);

  const accessoryCategories = [
    {
      id: "beds",
      name: "Beds & Furniture",
      icon: "bi-house",
      description: "Comfortable beds, crates, and furniture for your pets",
      image:
        "https://images.unsplash.com/photo-1574144611937-0df059b5ef3e?w=400&h=400&fit=crop",
    },
    {
      id: "collars",
      name: "Collars & Leashes",
      icon: "bi-circle",
      description: "Stylish and durable collars, leashes, and harnesses",
      image:
        "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=400&h=400&fit=crop",
    },
    {
      id: "carriers",
      name: "Carriers & Travel",
      icon: "bi-bag",
      description: "Safe and comfortable carriers for travel and transport",
      image:
        "https://images.unsplash.com/photo-1545249390-6bdfa286032f?w=400&h=400&fit=crop",
    },
    {
      id: "bowls",
      name: "Bowls & Feeders",
      icon: "bi-cup",
      description: "Food and water bowls, automatic feeders, and dispensers",
      image:
        "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=400&h=400&fit=crop",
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
              <i className="bi bi-bag text-primary me-3"></i>
              Pet Accessories
            </h1>
            <p className="lead text-muted">
              Essential accessories to keep your pets comfortable, safe, and
              stylish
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
                  Accessories
                </li>
              </ol>
            </nav>
          </Col>
        </Row>

        {/* Accessory Categories */}
        <Row className="mb-5">
          <Col>
            <h2 className="fw-bold mb-4 text-center">Shop by Category</h2>
            <Row className="g-4">
              {accessoryCategories.map((category) => (
                <Col lg={3} md={6} key={category.id}>
                  <Card className="h-100 shadow-sm border-0 pet-type-card">
                    <Card.Img
                      variant="top"
                      src={category.image}
                      alt={category.name}
                      style={{ height: "200px", objectFit: "cover" }}
                    />
                    <Card.Body className="text-center">
                      <i
                        className={`bi ${category.icon} text-primary fs-1 mb-3`}
                      ></i>
                      <Card.Title className="fw-bold">
                        {category.name}
                      </Card.Title>
                      <Card.Text className="text-muted">
                        {category.description}
                      </Card.Text>
                      <Button
                        variant="outline-primary"
                        as={Link}
                        to={`/products?category=accessories&subcategory=${category.id}`}
                      >
                        Shop Now
                      </Button>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>
          </Col>
        </Row>

        {/* Filter Section */}
        <Row className="mb-4">
          <Col>
            <Card className="shadow-sm border-0">
              <Card.Body>
                <Row className="align-items-center">
                  <Col md={6}>
                    <h4 className="fw-bold mb-0">Accessory Products</h4>
                    <p className="text-muted mb-0">
                      {filteredProducts.length} products available
                    </p>
                  </Col>
                  <Col md={6}>
                    <div className="d-flex align-items-center justify-content-md-end">
                      <Form.Label className="me-3 mb-0 fw-semibold">
                        Filter by Pet:
                      </Form.Label>
                      <Form.Select
                        value={selectedPetType}
                        onChange={(e) => setSelectedPetType(e.target.value)}
                        style={{ width: "auto" }}
                      >
                        {petTypes.map((petType) => (
                          <option key={petType.id} value={petType.id}>
                            {petType.name}
                          </option>
                        ))}
                      </Form.Select>
                    </div>
                  </Col>
                </Row>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Products Section */}
        <Row className="mb-5">
          <Col>
            {filteredProducts.length > 0 ? (
              <Row className="g-4">
                {filteredProducts.map((product) => (
                  <Col lg={3} md={6} key={product.id}>
                    <ProductCard product={product} />
                  </Col>
                ))}
              </Row>
            ) : (
              <div className="text-center py-5">
                <i
                  className="bi bi-bag text-muted"
                  style={{ fontSize: "4rem" }}
                ></i>
                <h4 className="mt-3 mb-2">No accessories found</h4>
                <p className="text-muted mb-4">
                  {selectedPetType === "all"
                    ? "Check back soon for our accessory collection!"
                    : `No accessories available for ${petTypes
                        .find((p) => p.id === selectedPetType)
                        ?.name.toLowerCase()}`}
                </p>
                <div className="d-flex gap-2 justify-content-center">
                  <Button
                    onClick={() => setSelectedPetType("all")}
                    variant="outline-primary"
                  >
                    View All Accessories
                  </Button>
                  <Button as={Link} to="/products" variant="primary">
                    Browse All Products
                  </Button>
                </div>
              </div>
            )}
          </Col>
        </Row>

        {/* Features Section */}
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
                <h3 className="fw-bold mb-3">Why Choose Our Accessories?</h3>
              </Col>
            </Row>
            <Row className="g-4">
              <Col md={3} className="text-center">
                <i className="bi bi-shield-check text-success fs-1 mb-3"></i>
                <h5 className="fw-bold">Quality Materials</h5>
                <p className="text-muted">
                  Durable, pet-safe materials that last
                </p>
              </Col>
              <Col md={3} className="text-center">
                <i className="bi bi-heart text-danger fs-1 mb-3"></i>
                <h5 className="fw-bold">Comfort First</h5>
                <p className="text-muted">
                  Designed with your pet's comfort in mind
                </p>
              </Col>
              <Col md={3} className="text-center">
                <i className="bi bi-palette text-warning fs-1 mb-3"></i>
                <h5 className="fw-bold">Stylish Designs</h5>
                <p className="text-muted">Trendy accessories that look great</p>
              </Col>
              <Col md={3} className="text-center">
                <i className="bi bi-tools text-info fs-1 mb-3"></i>
                <h5 className="fw-bold">Easy to Use</h5>
                <p className="text-muted">
                  Simple, functional designs for everyday use
                </p>
              </Col>
            </Row>
          </Container>
        </div>

        {/* Call to Action */}
        <Row className="mt-5 text-center">
          <Col>
            <h3 className="fw-bold mb-3">Find the Perfect Accessories</h3>
            <p className="lead text-muted mb-4">
              Browse our complete collection of pet accessories for all your
              furry friends!
            </p>
            <div className="d-flex gap-3 justify-content-center flex-wrap">
              <Button
                as={Link}
                to="/products?category=accessories"
                variant="primary"
                size="lg"
              >
                <i className="bi bi-bag me-2"></i>
                Shop All Accessories
              </Button>
              <Button
                as={Link}
                to="/products"
                variant="outline-primary"
                size="lg"
              >
                <i className="bi bi-grid me-2"></i>
                Browse All Products
              </Button>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Accessories;
