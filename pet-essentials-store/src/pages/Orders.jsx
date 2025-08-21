import React, { useState } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Badge,
  Button,
  Table,
  Modal,
  ListGroup,
  Alert,
} from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const Orders = () => {
  const navigate = useNavigate();
  const [showOrderModal, setShowOrderModal] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);

  // Mock order data - in a real app, this would come from your backend
  const [orders] = useState([
    {
      id: "ORD-2024-001",
      date: "2024-01-15",
      status: "delivered",
      total: 89.97,
      items: [
        {
          id: 1,
          name: "Premium Dog Food - Chicken & Rice",
          price: 18.99,
          quantity: 2,
          image:
            "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=400&h=400&fit=crop",
        },
        {
          id: 2,
          name: "Interactive Dog Toy Ball",
          price: 7.99,
          quantity: 1,
          image:
            "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=400&h=400&fit=crop",
        },
      ],
      shipping: {
        address: "123 Main St, Anytown, ST 12345",
        method: "Standard Shipping",
        trackingNumber: "TRK123456789",
      },
    },
    {
      id: "ORD-2024-002",
      date: "2024-01-20",
      status: "shipped",
      total: 156.48,
      items: [
        {
          id: 4,
          name: "Premium Cat Food - Salmon & Tuna",
          price: 11.99,
          quantity: 3,
          image:
            "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=400&h=400&fit=crop",
        },
        {
          id: 5,
          name: "Cat Scratching Post Tower",
          price: 35.99,
          quantity: 1,
          image:
            "https://images.unsplash.com/photo-1574144611937-0df059b5ef3e?w=400&h=400&fit=crop",
        },
      ],
      shipping: {
        address: "123 Main St, Anytown, ST 12345",
        method: "Express Shipping",
        trackingNumber: "TRK987654321",
      },
    },
    {
      id: "ORD-2024-003",
      date: "2024-01-25",
      status: "processing",
      total: 245.99,
      items: [
        {
          id: 8,
          name: "Large Bird Cage",
          price: 59.99,
          quantity: 1,
          image:
            "https://images.unsplash.com/photo-1452570053594-1b985d6ea890?w=400&h=400&fit=crop",
        },
        {
          id: 10,
          name: "Aquarium Filter System",
          price: 31.99,
          quantity: 1,
          image:
            "https://images.unsplash.com/photo-1579967327980-2a4117da0e4a?w=400&h=400&fit=crop",
        },
      ],
      shipping: {
        address: "123 Main St, Anytown, ST 12345",
        method: "Standard Shipping",
        trackingNumber: null,
      },
    },
  ]);

  const getStatusBadge = (status) => {
    const statusConfig = {
      processing: { variant: "warning", text: "Processing", icon: "bi-clock" },
      shipped: { variant: "info", text: "Shipped", icon: "bi-truck" },
      delivered: {
        variant: "success",
        text: "Delivered",
        icon: "bi-check-circle",
      },
      cancelled: { variant: "danger", text: "Cancelled", icon: "bi-x-circle" },
    };

    const config = statusConfig[status] || statusConfig.processing;

    return (
      <Badge bg={config.variant} className="d-flex align-items-center gap-1">
        <i className={config.icon}></i>
        {config.text}
      </Badge>
    );
  };

  const handleViewOrder = (order) => {
    setSelectedOrder(order);
    setShowOrderModal(true);
  };

  const handleTrackOrder = (trackingNumber) => {
    // In a real app, this would redirect to the shipping carrier's tracking page
    alert(`Tracking order with number: ${trackingNumber}`);
  };

  const handleReorder = (order) => {
    // In a real app, this would add all items from the order back to the cart
    alert(`Reordering items from order ${order.id}`);
    navigate("/cart");
  };

  // Check if user is logged in
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";

  if (!isLoggedIn) {
    return (
      <Container className="py-5">
        <Row className="justify-content-center">
          <Col lg={6} className="text-center">
            <i
              className="bi bi-person-x text-muted"
              style={{ fontSize: "4rem" }}
            ></i>
            <h3 className="mt-4 mb-3">Please Sign In</h3>
            <p className="text-muted mb-4">
              You need to be signed in to view your order history.
            </p>
            <Button
              onClick={() => navigate("/login")}
              variant="primary"
              size="lg"
            >
              Sign In
            </Button>
          </Col>
        </Row>
      </Container>
    );
  }

  return (
    <Container className="py-4">
      <Row>
        <Col>
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2 className="fw-bold">My Orders</h2>
            <Button
              onClick={() => navigate("/products")}
              variant="outline-primary"
            >
              <i className="bi bi-plus-circle me-2"></i>
              Shop More
            </Button>
          </div>
        </Col>
      </Row>

      {orders.length === 0 ? (
        <Row className="justify-content-center">
          <Col lg={6} className="text-center">
            <i
              className="bi bi-bag-x text-muted"
              style={{ fontSize: "4rem" }}
            ></i>
            <h4 className="mt-4 mb-3">No Orders Yet</h4>
            <p className="text-muted mb-4">
              You haven't placed any orders yet. Start shopping to see your
              orders here!
            </p>
            <Button
              onClick={() => navigate("/products")}
              variant="primary"
              size="lg"
            >
              Start Shopping
            </Button>
          </Col>
        </Row>
      ) : (
        <Row>
          <Col>
            {orders.map((order) => (
              <Card key={order.id} className="shadow-sm border-0 mb-4">
                <Card.Header className="bg-light">
                  <Row className="align-items-center">
                    <Col md={3}>
                      <div>
                        <strong>Order #{order.id}</strong>
                        <div className="text-muted small">
                          {new Date(order.date).toLocaleDateString()}
                        </div>
                      </div>
                    </Col>
                    <Col md={2}>{getStatusBadge(order.status)}</Col>
                    <Col md={2}>
                      <div className="text-end">
                        <strong>₹{order.total.toLocaleString("en-IN")}</strong>
                      </div>
                    </Col>
                    <Col md={5}>
                      <div className="d-flex gap-2 justify-content-end">
                        <Button
                          size="sm"
                          variant="outline-primary"
                          onClick={() => handleViewOrder(order)}
                        >
                          <i className="bi bi-eye me-1"></i>
                          View Details
                        </Button>
                        {order.shipping.trackingNumber && (
                          <Button
                            size="sm"
                            variant="outline-info"
                            onClick={() =>
                              handleTrackOrder(order.shipping.trackingNumber)
                            }
                          >
                            <i className="bi bi-truck me-1"></i>
                            Track
                          </Button>
                        )}
                        <Button
                          size="sm"
                          variant="outline-success"
                          onClick={() => handleReorder(order)}
                        >
                          <i className="bi bi-arrow-clockwise me-1"></i>
                          Reorder
                        </Button>
                      </div>
                    </Col>
                  </Row>
                </Card.Header>
                <Card.Body>
                  <Row>
                    {order.items.slice(0, 3).map((item) => (
                      <Col key={item.id} md={4} className="mb-3">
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
                          <div>
                            <div className="fw-bold small">{item.name}</div>
                            <div className="text-muted small">
                              Qty: {item.quantity} × ₹
                              {item.price.toLocaleString("en-IN")}
                            </div>
                          </div>
                        </div>
                      </Col>
                    ))}
                    {order.items.length > 3 && (
                      <Col md={4} className="mb-3">
                        <div className="text-muted text-center">
                          +{order.items.length - 3} more items
                        </div>
                      </Col>
                    )}
                  </Row>
                </Card.Body>
              </Card>
            ))}
          </Col>
        </Row>
      )}

      {/* Order Details Modal */}
      <Modal
        show={showOrderModal}
        onHide={() => setShowOrderModal(false)}
        size="lg"
      >
        <Modal.Header closeButton>
          <Modal.Title>Order Details - {selectedOrder?.id}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedOrder && (
            <>
              <Row className="mb-4">
                <Col md={6}>
                  <h6>Order Information</h6>
                  <p className="mb-1">
                    <strong>Order Date:</strong>{" "}
                    {new Date(selectedOrder.date).toLocaleDateString()}
                  </p>
                  <p className="mb-1">
                    <strong>Status:</strong>{" "}
                    {getStatusBadge(selectedOrder.status)}
                  </p>
                  <p className="mb-1">
                    <strong>Total:</strong> ₹
                    {selectedOrder.total.toLocaleString("en-IN")}
                  </p>
                </Col>
                <Col md={6}>
                  <h6>Shipping Information</h6>
                  <p className="mb-1">
                    <strong>Address:</strong> {selectedOrder.shipping.address}
                  </p>
                  <p className="mb-1">
                    <strong>Method:</strong> {selectedOrder.shipping.method}
                  </p>
                  {selectedOrder.shipping.trackingNumber && (
                    <p className="mb-1">
                      <strong>Tracking:</strong>{" "}
                      {selectedOrder.shipping.trackingNumber}
                    </p>
                  )}
                </Col>
              </Row>

              <h6>Order Items</h6>
              <ListGroup variant="flush">
                {selectedOrder.items.map((item) => (
                  <ListGroup.Item key={item.id} className="px-0">
                    <Row className="align-items-center">
                      <Col md={2}>
                        <img
                          src={item.image}
                          alt={item.name}
                          className="rounded"
                          style={{
                            width: "60px",
                            height: "60px",
                            objectFit: "cover",
                          }}
                        />
                      </Col>
                      <Col md={6}>
                        <h6 className="mb-1">{item.name}</h6>
                        <small className="text-muted">
                          Quantity: {item.quantity}
                        </small>
                      </Col>
                      <Col md={2}>
                        <div className="text-end">
                          ₹{item.price.toLocaleString("en-IN")}
                        </div>
                      </Col>
                      <Col md={2}>
                        <div className="text-end fw-bold">
                          ₹
                          {(item.price * item.quantity).toLocaleString("en-IN")}
                        </div>
                      </Col>
                    </Row>
                  </ListGroup.Item>
                ))}
              </ListGroup>
            </>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowOrderModal(false)}>
            Close
          </Button>
          {selectedOrder?.shipping.trackingNumber && (
            <Button
              variant="info"
              onClick={() =>
                handleTrackOrder(selectedOrder.shipping.trackingNumber)
              }
            >
              <i className="bi bi-truck me-2"></i>
              Track Order
            </Button>
          )}
          <Button
            variant="success"
            onClick={() => {
              handleReorder(selectedOrder);
              setShowOrderModal(false);
            }}
          >
            <i className="bi bi-arrow-clockwise me-2"></i>
            Reorder
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default Orders;
