// import React from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Table,
  Form,
  Alert,
} from "react-bootstrap";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

const Cart = () => {
  const { items, updateQuantity, removeFromCart, getCartTotal, clearCart } =
    useCart();

  const handleQuantityChange = (productId, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(productId);
    } else {
      updateQuantity(productId, newQuantity);
    }
  };

  const subtotal = getCartTotal();
  const shipping = subtotal > 2000 ? 0 : 150;
  const tax = subtotal * 0.18; // 18% GST
  const total = subtotal + shipping + tax;

  if (items.length === 0) {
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
          className="py-5"
          style={{ paddingLeft: "15px", paddingRight: "15px" }}
        >
          <Row className="justify-content-center">
            <Col lg={6} className="text-center">
              <div className="py-5">
                <i
                  className="bi bi-cart-x text-muted"
                  style={{ fontSize: "4rem" }}
                ></i>
                <h3 className="mt-4 mb-3">Your cart is empty</h3>
                <p className="text-muted mb-4">
                  Looks like you haven't added any items to your cart yet. Start
                  shopping to fill it up!
                </p>
                <Button as={Link} to="/products" variant="primary" size="lg">
                  <i className="bi bi-arrow-left me-2"></i>
                  Continue Shopping
                </Button>
              </div>
            </Col>
          </Row>
        </Container>
      </div>
    );
  }

  return (
    <div
      className="cart-page"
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
        <Row>
          <Col>
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h2 className="fw-bold">Shopping Cart</h2>
              <Button variant="outline-danger" size="sm" onClick={clearCart}>
                <i className="bi bi-trash me-2"></i>
                Clear Cart
              </Button>
            </div>
          </Col>
        </Row>

        <Row>
          <Col lg={8}>
            <Card className="shadow-sm border-0 mb-4">
              <Card.Body className="p-0">
                <Table responsive className="mb-0">
                  <thead className="bg-light">
                    <tr>
                      <th className="border-0 py-3 ps-4">Product</th>
                      <th className="border-0 py-3 text-center">Price</th>
                      <th className="border-0 py-3 text-center">Quantity</th>
                      <th className="border-0 py-3 text-center">Total</th>
                      <th className="border-0 py-3 text-center pe-4">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {items.map((item) => (
                      <tr key={item.id}>
                        <td className="py-4 ps-4">
                          <div className="d-flex align-items-center">
                            <img
                              src={item.image}
                              alt={item.name}
                              className="rounded"
                              style={{
                                width: "80px",
                                height: "80px",
                                objectFit: "cover",
                              }}
                            />
                            <div className="ms-3">
                              <h6 className="fw-bold mb-1">
                                <Link
                                  to={`/product/${item.id}`}
                                  className="text-decoration-none text-dark"
                                >
                                  {item.name}
                                </Link>
                              </h6>
                              <p className="text-muted small mb-1">
                                Brand: {item.brand}
                              </p>
                              <div className="d-flex align-items-center">
                                <span className="badge bg-primary text-capitalize me-2">
                                  {item.petType.replace("-", " ")}
                                </span>
                                <span className="badge bg-secondary text-capitalize">
                                  {item.category}
                                </span>
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="py-4 text-center align-middle">
                          <div>
                            <span className="fw-bold text-primary">
                              ₹{item.price.toLocaleString("en-IN")}
                            </span>
                            {item.originalPrice && (
                              <div>
                                <small className="text-muted text-decoration-line-through">
                                  ₹{item.originalPrice.toLocaleString("en-IN")}
                                </small>
                              </div>
                            )}
                          </div>
                        </td>
                        <td className="py-4 text-center align-middle">
                          <div className="d-flex justify-content-center align-items-center">
                            <Button
                              variant="outline-secondary"
                              size="sm"
                              onClick={() =>
                                handleQuantityChange(item.id, item.quantity - 1)
                              }
                              disabled={item.quantity <= 1}
                            >
                              <i className="bi bi-dash"></i>
                            </Button>
                            <Form.Control
                              type="number"
                              value={item.quantity}
                              onChange={(e) =>
                                handleQuantityChange(
                                  item.id,
                                  parseInt(e.target.value) || 1
                                )
                              }
                              className="mx-2 text-center"
                              style={{ width: "70px" }}
                              min="1"
                            />
                            <Button
                              variant="outline-secondary"
                              size="sm"
                              onClick={() =>
                                handleQuantityChange(item.id, item.quantity + 1)
                              }
                            >
                              <i className="bi bi-plus"></i>
                            </Button>
                          </div>
                        </td>
                        <td className="py-4 text-center align-middle">
                          <span className="fw-bold">
                            ₹
                            {(item.price * item.quantity).toLocaleString(
                              "en-IN"
                            )}
                          </span>
                        </td>
                        <td className="py-4 text-center align-middle pe-4">
                          <Button
                            variant="outline-danger"
                            size="sm"
                            onClick={() => removeFromCart(item.id)}
                          >
                            <i className="bi bi-trash"></i>
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </Card.Body>
            </Card>

            <div className="d-flex justify-content-between">
              <Button as={Link} to="/products" variant="outline-primary">
                <i className="bi bi-arrow-left me-2"></i>
                Continue Shopping
              </Button>
            </div>
          </Col>

          <Col lg={4}>
            <Card
              className="shadow-sm border-0 sticky-top"
              style={{ top: "20px" }}
            >
              <Card.Header className="bg-primary text-white">
                <h5 className="mb-0 fw-bold">Order Summary</h5>
              </Card.Header>
              <Card.Body>
                <div className="d-flex justify-content-between mb-2">
                  <span>
                    Subtotal (
                    {items.reduce((sum, item) => sum + item.quantity, 0)}{" "}
                    items):
                  </span>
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

                {shipping > 0 && (
                  <Alert variant="info" className="small py-2 mb-3">
                    <i className="bi bi-info-circle me-2"></i>
                    Add ₹{(2000 - subtotal).toLocaleString("en-IN")} more for
                    free shipping!
                  </Alert>
                )}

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

                <div className="d-grid">
                  <Button
                    as={Link}
                    to="/checkout"
                    variant="primary"
                    size="lg"
                    className="fw-bold"
                  >
                    <i className="bi bi-credit-card me-2"></i>
                    Proceed to Checkout
                  </Button>
                </div>

                <div className="text-center mt-3">
                  <small className="text-muted">
                    <i className="bi bi-shield-check me-1"></i>
                    Secure checkout guaranteed
                  </small>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Cart;
