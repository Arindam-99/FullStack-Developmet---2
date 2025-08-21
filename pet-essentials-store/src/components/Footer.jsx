import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-dark text-light py-5 mt-5">
      <Container fluid>
        <Row>
          <Col lg={4} md={6} className="mb-4">
            <h5 className="fw-bold mb-3">
              <i className="bi bi-heart-fill text-success me-2"></i>
              PetEssentials
            </h5>
            <p className="text-white">
              Your one-stop shop for all pet essentials. We provide high-quality
              products and services to keep your furry, feathered, and finned
              friends happy and healthy.
            </p>
            <div className="d-flex gap-3">
              <Button
                variant="outline-light"
                size="sm"
                className="rounded-circle"
              >
                <i className="bi bi-facebook"></i>
              </Button>
              <Button
                variant="outline-light"
                size="sm"
                className="rounded-circle"
              >
                <i className="bi bi-twitter"></i>
              </Button>
              <Button
                variant="outline-light"
                size="sm"
                className="rounded-circle"
              >
                <i className="bi bi-instagram"></i>
              </Button>
              <Button
                variant="outline-light"
                size="sm"
                className="rounded-circle"
              >
                <i className="bi bi-youtube"></i>
              </Button>
            </div>
          </Col>

          <Col lg={2} md={6} className="mb-4">
            <h6 className="fw-bold mb-3">Shop</h6>
            <ul className="list-unstyled">
              <li className="mb-2">
                <Link
                  to="/products?petType=dog"
                  className="text-light text-decoration-none"
                >
                  Dogs
                </Link>
              </li>
              <li className="mb-2">
                <Link
                  to="/products?petType=cat"
                  className="text-muted text-decoration-none"
                >
                  Cats
                </Link>
              </li>
              <li className="mb-2">
                <Link
                  to="/products?petType=bird"
                  className="text-muted text-decoration-none"
                >
                  Birds
                </Link>
              </li>
              <li className="mb-2">
                <Link
                  to="/products?petType=fish"
                  className="text-muted text-decoration-none"
                >
                  Fish
                </Link>
              </li>
              <li className="mb-2">
                <Link
                  to="/products?petType=small-pets"
                  className="text-muted text-decoration-none"
                >
                  Small Pets
                </Link>
              </li>
            </ul>
          </Col>

          <Col lg={2} md={6} className="mb-4">
            <h6 className="fw-bold mb-3">Categories</h6>
            <ul className="list-unstyled">
              <li className="mb-2">
                <Link
                  to="/products?category=food"
                  className="text-muted text-decoration-none"
                >
                  Food & Treats
                </Link>
              </li>
              <li className="mb-2">
                <Link
                  to="/products?category=toys"
                  className="text-muted text-decoration-none"
                >
                  Toys
                </Link>
              </li>
              <li className="mb-2">
                <Link
                  to="/products?category=grooming"
                  className="text-muted text-decoration-none"
                >
                  Grooming
                </Link>
              </li>
              <li className="mb-2">
                <Link
                  to="/products?category=accessories"
                  className="text-muted text-decoration-none"
                >
                  Accessories
                </Link>
              </li>
            </ul>
          </Col>

          <Col lg={2} md={6} className="mb-4">
            <h6 className="fw-bold mb-3">Services</h6>
            <ul className="list-unstyled">
              <li className="mb-2">
                <Link
                  to="/services"
                  className="text-muted text-decoration-none"
                >
                  Pet Grooming
                </Link>
              </li>
              <li className="mb-2">
                <Link
                  to="/services"
                  className="text-muted text-decoration-none"
                >
                  Vet Checkups
                </Link>
              </li>
              <li className="mb-2">
                <Link
                  to="/services"
                  className="text-muted text-decoration-none"
                >
                  Training
                </Link>
              </li>
              <li className="mb-2">
                <Link to="/blog" className="text-muted text-decoration-none">
                  Pet Care Tips
                </Link>
              </li>
            </ul>
          </Col>

          <Col lg={2} md={6} className="mb-4">
            <h6 className="fw-bold mb-3">Support</h6>
            <ul className="list-unstyled">
              <li className="mb-2">
                <Link to="/contact" className="text-muted text-decoration-none">
                  Contact Us
                </Link>
              </li>
              <li className="mb-2">
                <Link to="/faq" className="text-muted text-decoration-none">
                  FAQ
                </Link>
              </li>
              <li className="mb-2">
                <Link
                  to="/shipping"
                  className="text-muted text-decoration-none"
                >
                  Shipping Info
                </Link>
              </li>
              <li className="mb-2">
                <Link to="/returns" className="text-muted text-decoration-none">
                  Returns
                </Link>
              </li>
            </ul>
          </Col>
        </Row>

        <hr className="my-4 border-secondary" />

        <Row className="align-items-center">
          <Col md={6}>
            <p className="text-muted mb-0">
              &copy; 2025 PetEssentials. All rights reserved.
            </p>
          </Col>
          <Col md={6} className="text-md-end">
            <div className="d-flex justify-content-md-end gap-3 mt-3 mt-md-0">
              <Link
                to="/privacy"
                className="text-muted text-decoration-none small"
              >
                Privacy Policy
              </Link>
              <Link
                to="/terms"
                className="text-muted text-decoration-none small"
              >
                Terms of Service
              </Link>
            </div>
          </Col>
        </Row>

        <Row className="mt-4">
          <Col className="text-center">
            <div className="d-flex justify-content-center align-items-center gap-4 flex-wrap">
              <div className="d-flex align-items-center text-muted">
                <i className="bi bi-truck me-2"></i>
                <small>Free Shipping Over ₹2000</small>
              </div>
              <div className="d-flex align-items-center text-muted">
                <i className="bi bi-shield-check me-2"></i>
                <small>Secure Payment</small>
              </div>
              <div className="d-flex align-items-center text-muted">
                <i className="bi bi-arrow-clockwise me-2"></i>
                <small>30-Day Returns</small>
              </div>
              <div className="d-flex align-items-center text-muted">
                <i className="bi bi-headset me-2"></i>
                <small>24/7 Support</small>

                
                
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
