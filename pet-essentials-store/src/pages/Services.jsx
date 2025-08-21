import { useState } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Form,
  Modal,
  Badge,
  Alert,
} from "react-bootstrap";
import { services } from "../data/products";

const Services = () => {
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  const [bookingForm, setBookingForm] = useState({
    petName: "",
    petType: "",
    ownerName: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    notes: "",
  });
  const [showSuccessAlert, setShowSuccessAlert] = useState(false);

  const handleBookService = (service) => {
    setSelectedService(service);
    setShowBookingModal(true);
  };

  const handleFormChange = (e) => {
    setBookingForm({
      ...bookingForm,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmitBooking = (e) => {
    e.preventDefault();
    // Here you would typically send the booking data to your backend
    console.log("Booking submitted:", {
      service: selectedService,
      form: bookingForm,
    });

    setShowBookingModal(false);
    setShowSuccessAlert(true);
    setBookingForm({
      petName: "",
      petType: "",
      ownerName: "",
      email: "",
      phone: "",
      date: "",
      time: "",
      notes: "",
    });

    // Hide success alert after 5 seconds
    setTimeout(() => setShowSuccessAlert(false), 5000);
  };

  const getPetTypeIcon = (petType) => {
    const icons = {
      dog: "bi-heart-fill",
      cat: "bi-heart-fill",
      bird: "bi-heart-fill",
      fish: "bi-heart-fill",
      "small-pets": "bi-heart-fill",
    };
    return icons[petType] || "bi-heart";
  };

  return (
    <div
      className="w-100 services-page"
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
        {/* Success Alert */}
        {showSuccessAlert && (
          <Alert
            variant="success"
            className="mb-4"
            dismissible
            onClose={() => setShowSuccessAlert(false)}
          >
            <i className="bi bi-check-circle me-2"></i>
            <strong>Booking Confirmed!</strong> We'll contact you soon to
            confirm your appointment details.
          </Alert>
        )}

        {/* Header */}
        <Row className="mb-5">
          <Col className="text-center">
            <div className="mx-auto" style={{ maxWidth: "800px" }}>
              <h1 className="fw-bold mb-3">Professional Pet Services</h1>
              <p className="lead text-muted">
                Expert care and professional services for your beloved pets.
                Book an appointment with our certified professionals.
              </p>
            </div>
          </Col>
        </Row>

        {/* Services Grid */}
        <div className="services-grid">
          <Row className="g-4 justify-content-center">
            {services.map((service) => (
              <Col lg={4} md={6} key={service.id} className="mb-4">
                <Card className="h-100 shadow-sm border-0 service-card">
                  <Card.Img
                    variant="top"
                    src={service.image}
                    alt={service.name}
                    style={{ height: "250px", objectFit: "cover" }}
                  />
                  <Card.Body className="d-flex flex-column">
                    <Card.Title className="fw-bold mb-3">
                      {service.name}
                    </Card.Title>
                    <Card.Text className="text-muted mb-3 flex-grow-1">
                      {service.description}
                    </Card.Text>

                    {/* Service Details */}
                    <div className="mb-3">
                      <div className="d-flex justify-content-between align-items-center mb-2">
                        <span className="text-muted">Duration:</span>
                        <span className="fw-semibold">{service.duration}</span>
                      </div>
                      <div className="d-flex justify-content-between align-items-center mb-3">
                        <span className="text-muted">Price:</span>
                        <span className="fw-bold text-primary fs-5">
                          ₹{service.price.toLocaleString("en-IN")}
                        </span>
                      </div>

                      {/* Suitable Pet Types */}
                      <div className="mb-3">
                        <small className="text-muted d-block mb-2">
                          Suitable for:
                        </small>
                        <div className="d-flex flex-wrap gap-1">
                          {service.petTypes.map((petType) => (
                            <Badge
                              key={petType}
                              bg="secondary"
                              className="text-capitalize"
                            >
                              <i
                                className={`bi ${getPetTypeIcon(petType)} me-1`}
                              ></i>
                              {petType.replace("-", " ")}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="d-grid">
                      <Button
                        variant="primary"
                        onClick={() => handleBookService(service)}
                        className="fw-semibold"
                      >
                        <i className="bi bi-calendar-plus me-2"></i>
                        Book Appointment
                      </Button>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </div>
      </Container>

      {/* Features Section */}
      <section className="mt-5 py-5 bg-light">
        <Container>
          <Row>
            <Col className="text-center mb-4">
              <h3 className="fw-bold mb-3">Why Choose Our Services?</h3>
            </Col>
          </Row>
          <Row className="g-4 justify-content-center">
            <Col lg={3} md={6} className="text-center mb-4">
              <i className="bi bi-award text-primary fs-1 mb-3"></i>
              <h5 className="fw-bold">Certified Professionals</h5>
              <p className="text-muted">
                Licensed and experienced pet care specialists
              </p>
            </Col>
            <Col lg={3} md={6} className="text-center mb-4">
              <i className="bi bi-clock text-success fs-1 mb-3"></i>
              <h5 className="fw-bold">Flexible Scheduling</h5>
              <p className="text-muted">
                Convenient appointment times that work for you
              </p>
            </Col>
            <Col lg={3} md={6} className="text-center mb-4">
              <i className="bi bi-heart text-danger fs-1 mb-3"></i>
              <h5 className="fw-bold">Compassionate Care</h5>
              <p className="text-muted">
                Gentle, loving treatment for all pets
              </p>
            </Col>
            <Col lg={3} md={6} className="text-center mb-4">
              <i className="bi bi-shield-check text-info fs-1 mb-3"></i>
              <h5 className="fw-bold">Satisfaction Guaranteed</h5>
              <p className="text-muted">
                100% satisfaction guarantee on all services
              </p>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Booking Modal */}
      <Modal
        show={showBookingModal}
        onHide={() => setShowBookingModal(false)}
        size="lg"
      >
        <Modal.Header closeButton>
          <Modal.Title>
            <i className="bi bi-calendar-plus me-2"></i>
            Book {selectedService?.name}
          </Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleSubmitBooking}>
          <Modal.Body>
            {selectedService && (
              <div className="mb-4 p-3 bg-light rounded">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <h6 className="fw-bold mb-1">{selectedService.name}</h6>
                    <small className="text-muted">
                      {selectedService.duration} • ₹
                      {selectedService.price.toLocaleString("en-IN")}
                    </small>
                  </div>
                </div>
              </div>
            )}

            <Row>
              <Col md={6} className="mb-3">
                <Form.Label>Pet Name *</Form.Label>
                <Form.Control
                  type="text"
                  name="petName"
                  value={bookingForm.petName}
                  onChange={handleFormChange}
                  required
                />
              </Col>
              <Col md={6} className="mb-3">
                <Form.Label>Pet Type *</Form.Label>
                <Form.Select
                  name="petType"
                  value={bookingForm.petType}
                  onChange={handleFormChange}
                  required
                >
                  <option value="">Select pet type</option>
                  <option value="dog">Dog</option>
                  <option value="cat">Cat</option>
                  <option value="bird">Bird</option>
                  <option value="fish">Fish</option>
                  <option value="small-pets">Small Pet</option>
                </Form.Select>
              </Col>
            </Row>

            <Row>
              <Col md={6} className="mb-3">
                <Form.Label>Your Name *</Form.Label>
                <Form.Control
                  type="text"
                  name="ownerName"
                  value={bookingForm.ownerName}
                  onChange={handleFormChange}
                  required
                />
              </Col>
              <Col md={6} className="mb-3">
                <Form.Label>Email *</Form.Label>
                <Form.Control
                  type="email"
                  name="email"
                  value={bookingForm.email}
                  onChange={handleFormChange}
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
                  onChange={handleFormChange}
                  required
                />
              </Col>
              <Col md={6} className="mb-3">
                <Form.Label>Preferred Date *</Form.Label>
                <Form.Control
                  type="date"
                  name="date"
                  value={bookingForm.date}
                  onChange={handleFormChange}
                  min={new Date().toISOString().split("T")[0]}
                  required
                />
              </Col>
            </Row>

            <Row>
              <Col md={6} className="mb-3">
                <Form.Label>Preferred Time *</Form.Label>
                <Form.Select
                  name="time"
                  value={bookingForm.time}
                  onChange={handleFormChange}
                  required
                >
                  <option value="">Select time</option>
                  <option value="09:00">9:00 AM</option>
                  <option value="10:00">10:00 AM</option>
                  <option value="11:00">11:00 AM</option>
                  <option value="14:00">2:00 PM</option>
                  <option value="15:00">3:00 PM</option>
                  <option value="16:00">4:00 PM</option>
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
                onChange={handleFormChange}
                placeholder="Any special requirements or notes about your pet..."
              />
            </div>
          </Modal.Body>
          <Modal.Footer>
            <Button
              variant="secondary"
              onClick={() => setShowBookingModal(false)}
            >
              Cancel
            </Button>
            <Button variant="primary" type="submit">
              <i className="bi bi-check-circle me-2"></i>
              Confirm Booking
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </div>
  );
};

export default Services;
