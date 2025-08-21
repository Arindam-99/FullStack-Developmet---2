import React, { useState } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Form,
  Button,
  Alert,
  ListGroup,
} from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

const Checkout = () => {
  const { items, getCartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [formData, setFormData] = useState({
    // Shipping Information
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zipCode: "",
    country: "United States",

    // Payment Information
    cardNumber: "",
    expiryDate: "",
    cvv: "",
    cardName: "",

    // Order Notes
    orderNotes: "",
  });

  const subtotal = getCartTotal();
  const shipping = subtotal > 2000 ? 0 : 150;
  const tax = subtotal * 0.18;
  const total = subtotal + shipping + tax;

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would typically process the payment and create the order
    console.log("Order submitted:", { items, formData, total });

    setOrderPlaced(true);
    clearCart();

    // Redirect to home after 3 seconds
    setTimeout(() => {
      navigate("/");
    }, 3000);
  };

  if (items.length === 0 && !orderPlaced) {
    return (
      <Container fluid className="py-5">
        <Row className="justify-content-center">
          <Col lg={6} className="text-center">
            <i
              className="bi bi-cart-x text-muted"
              style={{ fontSize: "4rem" }}
            ></i>
            <h3 className="mt-4 mb-3">Your cart is empty</h3>
            <p className="text-muted mb-4">
              Add some items to your cart before proceeding to checkout.
            </p>
            <Button
              onClick={() => navigate("/products")}
              variant="primary"
              size="lg"
            >
              Continue Shopping
            </Button>
          </Col>
        </Row>
      </Container>
    );
  }

  if (orderPlaced) {
    return (
      <Container className="py-5">
        <Row className="justify-content-center">
          <Col lg={6} className="text-center">
            <div className="py-5">
              <i
                className="bi bi-check-circle text-success"
                style={{ fontSize: "4rem" }}
              ></i>
              <h2 className="mt-4 mb-3 text-success">
                Order Placed Successfully!
              </h2>
              <p className="text-muted mb-4">
                Thank you for your purchase! We'll send you a confirmation email
                shortly. You'll be redirected to the home page in a few seconds.
              </p>
              <div className="d-flex justify-content-center gap-3">
                <Button onClick={() => navigate("/")} variant="primary">
                  Go to Home
                </Button>
                <Button
                  onClick={() => navigate("/products")}
                  variant="outline-primary"
                >
                  Continue Shopping
                </Button>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    );
  }

  return (
    <Container className="py-4">
      <Row>
        <Col>
          <h2 className="fw-bold mb-4">Checkout</h2>
        </Col>
      </Row>

      <Form onSubmit={handleSubmit} id="checkout-form">
        <Row>
          <Col lg={8}>
            {/* Shipping Information */}
            <Card className="shadow-sm border-0 mb-4">
              <Card.Header className="bg-primary text-white">
                <h5 className="mb-0 fw-bold">
                  <i className="bi bi-truck me-2"></i>
                  Shipping Information
                </h5>
              </Card.Header>
              <Card.Body>
                <Row>
                  <Col md={6} className="mb-3">
                    <Form.Label>First Name *</Form.Label>
                    <Form.Control
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      required
                    />
                  </Col>
                  <Col md={6} className="mb-3">
                    <Form.Label>Last Name *</Form.Label>
                    <Form.Control
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      required
                    />
                  </Col>
                </Row>
                <Row>
                  <Col md={6} className="mb-3">
                    <Form.Label>Email *</Form.Label>
                    <Form.Control
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                    />
                  </Col>
                  <Col md={6} className="mb-3">
                    <Form.Label>Phone Number *</Form.Label>
                    <Form.Control
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                    />
                  </Col>
                </Row>
                <div className="mb-3">
                  <Form.Label>Address *</Form.Label>
                  <Form.Control
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <Row>
                  <Col md={4} className="mb-3">
                    <Form.Label>City *</Form.Label>
                    <Form.Control
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      required
                    />
                  </Col>
                  <Col md={4} className="mb-3">
                    <Form.Label>State *</Form.Label>
                    <Form.Control
                      type="text"
                      name="state"
                      value={formData.state}
                      onChange={handleInputChange}
                      required
                    />
                  </Col>
                  <Col md={4} className="mb-3">
                    <Form.Label>ZIP Code *</Form.Label>
                    <Form.Control
                      type="text"
                      name="zipCode"
                      value={formData.zipCode}
                      onChange={handleInputChange}
                      required
                    />
                  </Col>
                </Row>
              </Card.Body>
            </Card>

            {/* Payment Information */}
            <Card className="shadow-sm border-0 mb-4">
              <Card.Header className="bg-success text-white">
                <h5 className="mb-0 fw-bold">
                  <i className="bi bi-credit-card me-2"></i>
                  Payment Information
                </h5>
              </Card.Header>
              <Card.Body>
                <div className="mb-3">
                  <Form.Label>Cardholder Name *</Form.Label>
                  <Form.Control
                    type="text"
                    name="cardName"
                    value={formData.cardName}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="mb-3">
                  <Form.Label>Card Number *</Form.Label>
                  <Form.Control
                    type="text"
                    name="cardNumber"
                    value={formData.cardNumber}
                    onChange={handleInputChange}
                    placeholder="1234 5678 9012 3456"
                    required
                  />
                </div>
                <Row>
                  <Col md={6} className="mb-3">
                    <Form.Label>Expiry Date *</Form.Label>
                    <Form.Control
                      type="text"
                      name="expiryDate"
                      value={formData.expiryDate}
                      onChange={handleInputChange}
                      placeholder="MM/YY"
                      required
                    />
                  </Col>
                  <Col md={6} className="mb-3">
                    <Form.Label>CVV *</Form.Label>
                    <Form.Control
                      type="text"
                      name="cvv"
                      value={formData.cvv}
                      onChange={handleInputChange}
                      placeholder="123"
                      required
                    />
                  </Col>
                </Row>
              </Card.Body>
            </Card>

            {/* Order Notes */}
            <Card className="shadow-sm border-0 mb-4">
              <Card.Header className="bg-info text-white">
                <h5 className="mb-0 fw-bold">
                  <i className="bi bi-chat-text me-2"></i>
                  Order Notes (Optional)
                </h5>
              </Card.Header>
              <Card.Body>
                <Form.Control
                  as="textarea"
                  rows={3}
                  name="orderNotes"
                  value={formData.orderNotes}
                  onChange={handleInputChange}
                  placeholder="Any special instructions for your order..."
                />
              </Card.Body>
            </Card>
          </Col>

          {/* Order Summary */}
          <Col lg={4}>
            <Card
              className="shadow-sm border-0 sticky-top"
              style={{ top: "20px" }}
            >
              <Card.Header className="bg-warning text-dark">
                <h5 className="mb-0 fw-bold">
                  <i className="bi bi-receipt me-2"></i>
                  Order Summary
                </h5>
              </Card.Header>
              <Card.Body>
                {/* Order Items */}
                <div className="mb-3">
                  <h6 className="fw-bold mb-3">Items ({items.length})</h6>
                  <ListGroup variant="flush">
                    {items.map((item) => (
                      <ListGroup.Item key={item.id} className="px-0 py-2">
                        <div className="d-flex align-items-center">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="rounded me-3"
                            style={{
                              width: "50px",
                              height: "50px",
                              objectFit: "cover",
                            }}
                          />
                          <div className="flex-grow-1">
                            <h6 className="mb-1 small">{item.name}</h6>
                            <small className="text-muted">
                              Qty: {item.quantity} × ₹
                              {item.price.toLocaleString("en-IN")}
                            </small>
                          </div>
                          <div className="text-end">
                            <span className="fw-bold">
                              ₹
                              {(item.price * item.quantity).toLocaleString(
                                "en-IN"
                              )}
                            </span>
                          </div>
                        </div>
                      </ListGroup.Item>
                    ))}
                  </ListGroup>
                </div>

                <hr />

                {/* Order Totals */}
                <div className="mb-3">
                  <div className="d-flex justify-content-between mb-2">
                    <span>Subtotal:</span>
                    <span className="fw-bold">
                      ₹{subtotal.toLocaleString("en-IN")}
                    </span>
                  </div>
                  <div className="d-flex justify-content-between mb-2">
                    <span>Shipping:</span>
                    <span
                      className={shipping === 0 ? "text-success fw-bold" : ""}
                    >
                      {shipping === 0
                        ? "FREE"
                        : `₹${shipping.toLocaleString("en-IN")}`}
                    </span>
                  </div>
                  <div className="d-flex justify-content-between mb-2">
                    <span>GST (18%):</span>
                    <span>₹{tax.toLocaleString("en-IN")}</span>
                  </div>
                  <hr />
                  <div className="d-flex justify-content-between mb-4">
                    <span className="fw-bold fs-5">Total:</span>
                    <span className="fw-bold fs-5 text-primary">
                      ₹{total.toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>

                {/* Place Order Button */}
                <div className="d-grid">
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    className="fw-bold"
                    form="checkout-form"
                  >
                    <i className="bi bi-credit-card me-2"></i>
                    Place Order
                  </Button>
                </div>

                <div className="text-center mt-3">
                  <small className="text-muted">
                    <i className="bi bi-shield-check me-1"></i>
                    Your payment information is secure
                  </small>
                </div>

                {/* Security Features */}
                <div className="mt-4 pt-3 border-top">
                  <div className="row text-center">
                    <div className="col-4">
                      <i className="bi bi-shield-lock text-success"></i>
                      <div className="small mt-1">SSL Secure</div>
                    </div>
                    <div className="col-4">
                      <i className="bi bi-truck text-primary"></i>
                      <div className="small mt-1">Fast Delivery</div>
                    </div>
                    <div className="col-4">
                      <i className="bi bi-arrow-clockwise text-info"></i>
                      <div className="small mt-1">Easy Returns</div>
                    </div>
                  </div>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Form>
    </Container>
  );
};

export default Checkout;
