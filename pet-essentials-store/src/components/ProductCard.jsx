import React from "react";
import { Card, Button, Badge, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

const ProductCard = ({ product, showAddToCart = true }) => {
  const { addToCart, isInCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
  };

  const handleWishlistToggle = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  const discountPercentage = product.originalPrice
    ? Math.round(
        ((product.originalPrice - product.price) / product.originalPrice) * 100
      )
    : 0;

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

  const getPetTypeColor = (petType) => {
    const colors = {
      dog: "primary",
      cat: "warning",
      bird: "info",
      fish: "success",
      "small-pets": "secondary",
    };
    return colors[petType] || "primary";
  };

  return (
    <Card className="h-100 shadow-sm border-0 product-card">
      <div className="position-relative">
        <Card.Img
          variant="top"
          src={product.image}
          alt={product.name}
          style={{ height: "200px", objectFit: "cover" }}
        />

        {/* Discount Badge */}
        {discountPercentage > 0 && (
          <Badge bg="danger" className="position-absolute top-0 start-0 m-2">
            -{discountPercentage}%
          </Badge>
        )}

        {/* Wishlist Button */}
        <Button
          variant={isInWishlist(product.id) ? "danger" : "outline-light"}
          size="sm"
          className="position-absolute top-0 end-0 m-2 rounded-circle"
          onClick={handleWishlistToggle}
          style={{ width: "35px", height: "35px" }}
        >
          <i
            className={`bi ${
              isInWishlist(product.id) ? "bi-heart-fill" : "bi-heart"
            }`}
          ></i>
        </Button>

        {/* Stock Status */}
        {!product.inStock && (
          <div className="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center bg-dark bg-opacity-50">
            <Badge bg="secondary" className="fs-6">
              Out of Stock
            </Badge>
          </div>
        )}
      </div>

      <Card.Body className="d-flex flex-column">
        {/* Pet Type Badge */}
        <div className="mb-2">
          <Badge
            bg={getPetTypeColor(product.petType)}
            className="text-capitalize"
          >
            <i className={`bi ${getPetTypeIcon(product.petType)} me-1`}></i>
            {product.petType.replace("-", " ")}
          </Badge>
        </div>

        {/* Product Name */}
        <Card.Title
          className="fs-6 fw-bold mb-2"
          style={{ minHeight: "2.5rem" }}
        >
          <Link
            to={`/product/${product.id}`}
            className="text-decoration-none text-dark"
          >
            {product.name}
          </Link>
        </Card.Title>

        {/* Brand */}
        <div className="text-muted small mb-2">
          <i className="bi bi-tag me-1"></i>
          {product.brand}
        </div>

        {/* Rating */}
        <div className="d-flex align-items-center mb-2">
          <div className="text-warning me-2">
            {[...Array(5)].map((_, i) => (
              <i
                key={i}
                className={`bi ${
                  i < Math.floor(product.rating) ? "bi-star-fill" : "bi-star"
                }`}
              ></i>
            ))}
          </div>
          <small className="text-muted">
            {product.rating} ({product.reviews} reviews)
          </small>
        </div>

        {/* Description */}
        <Card.Text
          className="text-muted small mb-3"
          style={{ minHeight: "3rem" }}
        >
          {product.description.length > 100
            ? `${product.description.substring(0, 100)}...`
            : product.description}
        </Card.Text>

        {/* Price and Actions */}
        <div className="mt-auto">
          <Row className="align-items-center mb-3">
            <Col>
              <div className="d-flex align-items-center">
                <span className="fw-bold text-primary fs-5">
                  ₹{product.price.toLocaleString("en-IN")}
                </span>
                {product.originalPrice && (
                  <span className="text-muted text-decoration-line-through ms-2 small">
                    ₹{product.originalPrice.toLocaleString("en-IN")}
                  </span>
                )}
              </div>
            </Col>
          </Row>

          {/* Action Buttons */}
          {showAddToCart && (
            <div className="d-grid gap-2">
              <Button
                variant={isInCart(product.id) ? "success" : "primary"}
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className="fw-semibold"
              >
                <i
                  className={`bi ${
                    isInCart(product.id) ? "bi-check-circle" : "bi-cart-plus"
                  } me-2`}
                ></i>
                {isInCart(product.id) ? "Added to Cart" : "Add to Cart"}
              </Button>
            </div>
          )}
        </div>
      </Card.Body>
    </Card>
  );
};

export default ProductCard;
