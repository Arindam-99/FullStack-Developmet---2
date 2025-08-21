// import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import { useWishlist } from "../context/WishlistContext";
import ProductCard from "../components/ProductCard";

const Wishlist = () => {
  const { items, clearWishlist } = useWishlist();

  if (items.length === 0) {
    return (
      <Container fluid className="py-5">
        <Row className="justify-content-center">
          <Col lg={6} className="text-center">
            <div className="py-5">
              <i
                className="bi bi-heart text-muted"
                style={{ fontSize: "4rem" }}
              ></i>
              <h3 className="mt-4 mb-3">Your wishlist is empty</h3>
              <p className="text-muted mb-4">
                Save items you love to your wishlist and never lose track of
                them. Start browsing to add your favorite pet products!
              </p>
              <Button as={Link} to="/products" variant="primary" size="lg">
                <i className="bi bi-arrow-left me-2"></i>
                Start Shopping
              </Button>
            </div>
          </Col>
        </Row>
      </Container>
    );
  }

  return (
    <div
      className="wishlist-page"
      style={{
        width: "100vw",
        minHeight: "100vh",
        margin: 0,
        padding: 0,
        overflow: "hidden",
      }}
    >
      <Container
        className="py-4"
        style={{
          maxWidth: "1200px",
          width: "100%",
          margin: "0 auto",
          paddingLeft: "15px",
          paddingRight: "15px",
        }}
      >
        <Row>
          <Col>
            <div className="d-flex justify-content-between align-items-center mb-4">
              <div>
                <h2 className="fw-bold mb-1">My Wishlist</h2>
                <p className="text-muted mb-0">
                  {items.length} item{items.length !== 1 ? "s" : ""} saved for
                  later
                </p>
              </div>
              <Button
                variant="outline-danger"
                size="sm"
                onClick={clearWishlist}
              >
                <i className="bi bi-trash me-2"></i>
                Clear Wishlist
              </Button>
            </div>
          </Col>
        </Row>

        <Row>
          {items.map((product) => (
            <Col lg={3} md={6} key={product.id} className="mb-4">
              <ProductCard product={product} />
            </Col>
          ))}
        </Row>

        <Row className="mt-4">
          <Col className="text-center">
            <Button
              as={Link}
              to="/products"
              variant="outline-primary"
              size="lg"
            >
              <i className="bi bi-plus-circle me-2"></i>
              Add More Items
            </Button>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Wishlist;
