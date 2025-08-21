import React, { useState } from "react";
import {
  Navbar,
  Nav,
  Container,
  Badge,
  Form,
  Button,
  Dropdown,
} from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

const Header = ({ onSearch, searchQuery }) => {
  const { getCartItemsCount } = useCart();
  const { getWishlistCount } = useWishlist();
  const [localSearchQuery, setLocalSearchQuery] = useState(searchQuery || "");
  const navigate = useNavigate();

  // Check if user is logged in
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
  const userEmail = localStorage.getItem("userEmail");

  const handleSearch = (e) => {
    e.preventDefault();
    if (onSearch) {
      onSearch(localSearchQuery);
    }
    // Navigate to products page if not already there
    if (window.location.pathname !== "/products") {
      navigate(`/products?search=${encodeURIComponent(localSearchQuery)}`);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userEmail");
    navigate("/");
  };

  const cartItemsCount = getCartItemsCount();
  const wishlistCount = getWishlistCount();

  return (
    <Navbar
      bg="primary"
      variant="dark"
      expand="lg"
      className="shadow-sm"
      style={{ width: "100vw", margin: 0, padding: 0 }}
    >
      <Container
        fluid
        style={{
          maxWidth: "100%",
          width: "100%",
          paddingLeft: "15px",
          paddingRight: "15px",
        }}
      >
        <Navbar.Brand as={Link} to="/" className="fw-bold fs-3">
          <i className="bi bi-heart-fill text-success me-2"></i>
          PetEssentials
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/" className="fw-semibold">
              <i className="bi bi-house-door me-1"></i>
              Home
            </Nav.Link>
            <Nav.Link as={Link} to="/products" className="fw-semibold">
              <i className="bi bi-grid me-1"></i>
              Products
            </Nav.Link>
            <Dropdown as={Nav.Item}>
              <Dropdown.Toggle as={Nav.Link} className="fw-semibold">
                <i className="bi bi-list me-1"></i>
                Categories
              </Dropdown.Toggle>
              <Dropdown.Menu>
                <Dropdown.Item as={Link} to="/products?category=food">
                  <i className="bi bi-cup-straw me-2"></i>
                  Food & Treats
                </Dropdown.Item>
                <Dropdown.Item as={Link} to="/products?category=toys">
                  <i className="bi bi-balloon me-2"></i>
                  Toys
                </Dropdown.Item>
                <Dropdown.Item as={Link} to="/grooming">
                  <i className="bi bi-scissors me-2"></i>
                  Grooming
                </Dropdown.Item>
                <Dropdown.Item as={Link} to="/accessories">
                  <i className="bi bi-bag me-2"></i>
                  Accessories
                </Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>
            <Nav.Link as={Link} to="/services" className="fw-semibold">
              <i className="bi bi-calendar-check me-1"></i>
              Services
            </Nav.Link>
          </Nav>

          {/* Search Form */}
          <Form className="d-flex me-3" onSubmit={handleSearch}>
            <Form.Control
              type="search"
              placeholder="Search products..."
              className="me-2"
              value={localSearchQuery}
              onChange={(e) => setLocalSearchQuery(e.target.value)}
              style={{ minWidth: "200px" }}
            />
            <Button variant="outline-light" type="submit">
              <i className="bi bi-search"></i>
            </Button>
          </Form>

          {/* User Actions */}
          <Nav className="align-items-center">
            <Nav.Link
              as={Link}
              to="/wishlist"
              className="position-relative me-3"
            >
              <i className="bi bi-heart fs-5"></i>
              {wishlistCount > 0 && (
                <Badge
                  bg="danger"
                  pill
                  className="position-absolute top-0 start-100 translate-middle"
                  style={{ fontSize: "0.7rem" }}
                >
                  {wishlistCount}
                </Badge>
              )}
            </Nav.Link>

            <Nav.Link as={Link} to="/cart" className="position-relative me-3">
              <i className="bi bi-cart3 fs-5"></i>
              {cartItemsCount > 0 && (
                <Badge
                  bg="danger"
                  pill
                  className="position-absolute top-0 start-100 translate-middle"
                  style={{ fontSize: "0.7rem" }}
                >
                  {cartItemsCount}
                </Badge>
              )}
            </Nav.Link>

            {isLoggedIn ? (
              <Dropdown as={Nav.Item}>
                <Dropdown.Toggle
                  as={Nav.Link}
                  className="d-flex align-items-center"
                >
                  <i className="bi bi-person-circle fs-5 me-1"></i>
                  {userEmail ? userEmail.split("@")[0] : "Account"}
                </Dropdown.Toggle>
                <Dropdown.Menu align="end">
                  <Dropdown.Item as={Link} to="/profile">
                    <i className="bi bi-person me-2"></i>
                    Profile
                  </Dropdown.Item>
                  <Dropdown.Item as={Link} to="/orders">
                    <i className="bi bi-bag-check me-2"></i>
                    My Orders
                  </Dropdown.Item>
                  <Dropdown.Divider />
                  <Dropdown.Item onClick={handleLogout}>
                    <i className="bi bi-box-arrow-right me-2"></i>
                    Logout
                  </Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
            ) : (
              <Nav.Link as={Link} to="/login" className="fw-semibold">
                <i className="bi bi-person-circle fs-5 me-1"></i>
                Sign In
              </Nav.Link>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;
