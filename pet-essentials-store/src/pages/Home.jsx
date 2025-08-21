import React, { useState } from "react";
import {
  Container,
  Row,
  Col,
  Button,
  Card,
  Carousel,
  Badge,
  Modal,
  Form,
  Alert,
} from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { products, petTypes, services } from "../data/products";
import ProductCard from "../components/ProductCard";

const Home = () => {
  const navigate = useNavigate();

  // State for booking modal
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  const [bookingForm, setBookingForm] = useState({
    name: "",
    email: "",
    phone: "",
    petName: "",
    petType: "",
    preferredDate: "",
    preferredTime: "",
    notes: "",
  });
  const [showBookingAlert, setShowBookingAlert] = useState(false);

  // Get featured products (first 4 products)
  const featuredProducts = products.slice(0, 4);

  // Get products by pet type for showcase
  const dogProducts = products.filter((p) => p.petType === "dog").slice(0, 2);
  const catProducts = products.filter((p) => p.petType === "cat").slice(0, 2);

  // Handle booking form
  const handleBookingChange = (e) => {
    setBookingForm({
      ...bookingForm,
      [e.target.name]: e.target.value,
    });
  };

  const handleBookNow = (service) => {
    // Check if user is logged in
    const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";

    if (!isLoggedIn) {
      // Redirect to login page
      navigate("/login");
      return;
    }

    setSelectedService(service);
    setShowBookingModal(true);
  };

  const handleBookingSubmit = (e) => {
    e.preventDefault();

    // Here you would typically send the booking data to your backend
    console.log("Booking submitted:", {
      service: selectedService,
      bookingDetails: bookingForm,
    });

    // Show success message
    setShowBookingAlert(true);
    setShowBookingModal(false);

    // Reset form
    setBookingForm({
      name: "",
      email: "",
      phone: "",
      petName: "",
      petType: "",
      preferredDate: "",
      preferredTime: "",
      notes: "",
    });

    // Hide alert after 5 seconds
    setTimeout(() => {
      setShowBookingAlert(false);
    }, 5000);
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-primary text-white py-5">
        <Container fluid>
          <Row className="align-items-center min-vh-50">
            <Col lg={6}>
              <h1 className="display-4 fw-bold mb-4">
                Everything Your Pet Needs, All in One Place
              </h1>
              <p className="lead mb-4">
                Discover premium pet food, toys, grooming supplies, and
                accessories for dogs, cats, birds, fish, and small pets. Plus
                professional services to keep your furry friends healthy and
                happy.
              </p>
              <div className="d-flex gap-3 flex-wrap">
                <Button
                  as={Link}
                  to="/products"
                  variant="light"
                  size="lg"
                  className="fw-semibold"
                >
                  <i className="bi bi-grid me-2"></i>
                  Shop Now
                </Button>
                <Button
                  as={Link}
                  to="/services"
                  variant="outline-light"
                  size="lg"
                  className="fw-semibold"
                >
                  <i className="bi bi-calendar-check me-2"></i>
                  Book Services
                </Button>
              </div>
            </Col>
            <Col lg={6} className="text-center">
              <div className="position-relative">
                <img
                  src="https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=600&h=400&fit=crop"
                  alt="Happy pets"
                  className="img-fluid rounded-3 shadow-lg"
                />
                <Badge
                  bg="danger"
                  className="position-absolute top-0 end-0 m-3 fs-6"
                >
                  Free Shipping Over ₹2000!
                </Badge>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Features Section */}
      <section className="py-5 bg-light">
        <Container fluid>
          <Row className="text-center">
            <Col md={3} className="mb-4">
              <div className="bg-white p-4 rounded-3 shadow-sm h-100">
                <i className="bi bi-truck text-primary fs-1 mb-3"></i>
                <h5 className="fw-bold">Free Shipping</h5>
                <p className="text-muted mb-0">On orders over ₹2000</p>
              </div>
            </Col>
            <Col md={3} className="mb-4">
              <div className="bg-white p-4 rounded-3 shadow-sm h-100">
                <i className="bi bi-shield-check text-success fs-1 mb-3"></i>
                <h5 className="fw-bold">Secure Payment</h5>
                <p className="text-muted mb-0">100% secure transactions</p>
              </div>
            </Col>
            <Col md={3} className="mb-4">
              <div className="bg-white p-4 rounded-3 shadow-sm h-100">
                <i className="bi bi-arrow-clockwise text-info fs-1 mb-3"></i>
                <h5 className="fw-bold">30-Day Returns</h5>
                <p className="text-muted mb-0">Easy return policy</p>
              </div>
            </Col>
            <Col md={3} className="mb-4">
              <div className="bg-white p-4 rounded-3 shadow-sm h-100">
                <i className="bi bi-headset text-warning fs-1 mb-3"></i>
                <h5 className="fw-bold">24/7 Support</h5>
                <p className="text-muted mb-0">Always here to help</p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Shop by Pet Type */}
      <section className="py-5">
        <Container fluid>
          <Row className="mb-5">
            <Col className="text-center">
              <h2 className="fw-bold mb-3">Shop by Pet Type</h2>
              <p className="text-muted lead">
                Find everything your pet needs, tailored to their species
              </p>
            </Col>
          </Row>
          <Row>
            {petTypes
              .filter((pet) => pet.id !== "all")
              .map((petType) => (
                <Col lg={2} md={4} sm={6} key={petType.id} className="mb-4">
                  <Card
                    as={Link}
                    to={`/products?petType=${petType.id}`}
                    className="text-center border-0 shadow-sm h-100 text-decoration-none pet-type-card"
                    style={{ transition: "transform 0.2s" }}
                  >
                    <Card.Body className="p-4">
                      <i
                        className={`bi ${petType.icon} text-primary fs-1 mb-3`}
                      ></i>
                      <h6 className="fw-bold text-dark">{petType.name}</h6>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
          </Row>
        </Container>
      </section>

      {/* Featured Products */}
      <section className="py-5 bg-light">
        <Container fluid>
          <Row className="mb-5">
            <Col className="text-center">
              <h2 className="fw-bold mb-3">Featured Products</h2>
              <p className="text-muted lead">
                Top-rated products loved by pet owners
              </p>
            </Col>
          </Row>
          <Row>
            {featuredProducts.map((product) => (
              <Col lg={3} md={6} key={product.id} className="mb-4">
                <ProductCard product={product} />
              </Col>
            ))}
          </Row>
          <Row>
            <Col className="text-center">
              <Button
                as={Link}
                to="/products"
                variant="primary"
                size="lg"
                className="fw-semibold"
              >
                View All Products
                <i className="bi bi-arrow-right ms-2"></i>
              </Button>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Services Section */}
      <section className="py-5">
        <Container fluid>
          <Row className="mb-5">
            <Col className="text-center">
              <h2 className="fw-bold mb-3">Professional Pet Services</h2>
              <p className="text-muted lead">
                Expert care for your beloved pets
              </p>
            </Col>
          </Row>
          <Row>
            {services.map((service) => (
              <Col lg={4} md={6} key={service.id} className="mb-4">
                <Card className="h-100 shadow-sm border-0">
                  <Card.Img
                    variant="top"
                    src={service.image}
                    alt={service.name}
                    style={{ height: "200px", objectFit: "cover" }}
                  />
                  <Card.Body>
                    <Card.Title className="fw-bold">{service.name}</Card.Title>
                    <Card.Text className="text-muted">
                      {service.description}
                    </Card.Text>
                    <div className="d-flex justify-content-between align-items-center">
                      <div>
                        <span className="fw-bold text-primary fs-5">
                          ₹{service.price.toLocaleString()}
                        </span>
                        <small className="text-muted ms-2">
                          ({service.duration})
                        </small>
                      </div>
                      <Button
                        variant="outline-primary"
                        size="sm"
                        onClick={() => handleBookNow(service)}
                      >
                        Book Now
                      </Button>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Newsletter Section */}
      <section className="py-5 bg-primary text-white">
        <Container fluid>
          <Row className="justify-content-center text-center">
            <Col lg={6}>
              <h3 className="fw-bold mb-3">Stay Updated with Pet Care Tips</h3>
              <p className="mb-4">
                Subscribe to our newsletter for the latest pet care advice,
                product updates, and exclusive offers.
              </p>
              <div className="d-flex gap-2 justify-content-center">
                <input
                  type="email"
                  className="form-control"
                  placeholder="Enter your email"
                  style={{ maxWidth: "300px" }}
                />
                <Button variant="light" className="fw-semibold">
                  Subscribe
                </Button>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Booking Success Alert */}
      {showBookingAlert && (
        <div
          className="position-fixed top-0 start-50 translate-middle-x mt-3"
          style={{ zIndex: 1050 }}
        >
          <Alert
            variant="success"
            onClose={() => setShowBookingAlert(false)}
            dismissible
          >
            <Alert.Heading>Booking Confirmed!</Alert.Heading>
            <p>
              Your booking for <strong>{selectedService?.name}</strong> has been
              submitted successfully. We'll contact you shortly to confirm the
              appointment details.
            </p>
          </Alert>
        </div>
      )}

      {/* Booking Modal */}
      <Modal
        show={showBookingModal}
        onHide={() => setShowBookingModal(false)}
        size="lg"
      >
        <Modal.Header closeButton>
          <Modal.Title>Book Service: {selectedService?.name}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedService && (
            <>
              <div className="mb-4 p-3 bg-light rounded">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <h6 className="mb-1">{selectedService.name}</h6>
                    <p className="text-muted mb-0">
                      {selectedService.description}
                    </p>
                  </div>
                  <div className="text-end">
                    <div className="fw-bold text-primary fs-5">
                      ₹{selectedService.price.toLocaleString()}
                    </div>
                    <small className="text-muted">
                      {selectedService.duration}
                    </small>
                  </div>
                </div>
              </div>

              <Form onSubmit={handleBookingSubmit}>
                <Row>
                  <Col md={6} className="mb-3">
                    <Form.Label>Your Name *</Form.Label>
                    <Form.Control
                      type="text"
                      name="name"
                      value={bookingForm.name}
                      onChange={handleBookingChange}
                      required
                    />
                  </Col>
                  <Col md={6} className="mb-3">
                    <Form.Label>Email *</Form.Label>
                    <Form.Control
                      type="email"
                      name="email"
                      value={bookingForm.email}
                      onChange={handleBookingChange}
                      required
                    />
                  </Col>
                </Row>

                <Row>
                  <Col md={6} className="mb-3">
                    <Form.Label>Phone Number *</Form.Label>
                    <Form.Control
                      type="tel"
                      name="phone"
                      value={bookingForm.phone}
                      onChange={handleBookingChange}
                      required
                    />
                  </Col>
                  <Col md={6} className="mb-3">
                    <Form.Label>Pet Name *</Form.Label>
                    <Form.Control
                      type="text"
                      name="petName"
                      value={bookingForm.petName}
                      onChange={handleBookingChange}
                      required
                    />
                  </Col>
                </Row>

                <div className="mb-3">
                  <Form.Label>Pet Type *</Form.Label>
                  <Form.Select
                    name="petType"
                    value={bookingForm.petType}
                    onChange={handleBookingChange}
                    required
                  >
                    <option value="">Select pet type</option>
                    {selectedService.petTypes.map((petType) => (
                      <option key={petType} value={petType}>
                        {petType.charAt(0).toUpperCase() +
                          petType.slice(1).replace("-", " ")}
                      </option>
                    ))}
                  </Form.Select>
                </div>

                <Row>
                  <Col md={6} className="mb-3">
                    <Form.Label>Preferred Date *</Form.Label>
                    <Form.Control
                      type="date"
                      name="preferredDate"
                      value={bookingForm.preferredDate}
                      onChange={handleBookingChange}
                      min={new Date().toISOString().split("T")[0]}
                      required
                    />
                  </Col>
                  <Col md={6} className="mb-3">
                    <Form.Label>Preferred Time *</Form.Label>
                    <Form.Select
                      name="preferredTime"
                      value={bookingForm.preferredTime}
                      onChange={handleBookingChange}
                      required
                    >
                      <option value="">Select time</option>
                      <option value="09:00">9:00 AM</option>
                      <option value="10:00">10:00 AM</option>
                      <option value="11:00">11:00 AM</option>
                      <option value="12:00">12:00 PM</option>
                      <option value="14:00">2:00 PM</option>
                      <option value="15:00">3:00 PM</option>
                      <option value="16:00">4:00 PM</option>
                      <option value="17:00">5:00 PM</option>
                    </Form.Select>
                  </Col>
                </Row>

                <div className="mb-3">
                  <Form.Label>Additional Notes</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={3}
                    name="notes"
                    value={bookingForm.notes}
                    onChange={handleBookingChange}
                    placeholder="Any special requirements or notes about your pet..."
                  />
                </div>

                <div className="d-flex justify-content-end gap-2">
                  <Button
                    variant="secondary"
                    onClick={() => setShowBookingModal(false)}
                  >
                    Cancel
                  </Button>
                  <Button type="submit" variant="primary">
                    <i className="bi bi-calendar-check me-2"></i>
                    Confirm Booking
                  </Button>
                </div>
              </Form>
            </>
          )}
        </Modal.Body>
      </Modal>
    </div>
  );
};

export default Home;
