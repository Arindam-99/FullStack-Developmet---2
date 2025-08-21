import React, { useState } from "react";
import {
  Container,
  Row,
  Col,
  Button,
  Card,
  Badge,
  Form,
  Alert,
  Tabs,
  Tab,
} from "react-bootstrap";
import { useParams, Link } from "react-router-dom";
import { products } from "../data/products";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import ProductCard from "../components/ProductCard";

const ProductDetails = () => {
  const { id } = useParams();
  const product = products.find((p) => p.id === parseInt(id));
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("description");

  const { addToCart, isInCart, getItemQuantity } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

  if (!product) {
    return (
      <Container className="py-5">
        <Row className="justify-content-center">
          <Col lg={6} className="text-center">
            <i
              className="bi bi-exclamation-triangle text-muted"
              style={{ fontSize: "4rem" }}
            ></i>
            <h3 className="mt-4 mb-3">Product Not Found</h3>
            <p className="text-muted mb-4">
              The product you're looking for doesn't exist or has been removed.
            </p>
            <Button as={Link} to="/products" variant="primary">
              <i className="bi bi-arrow-left me-2"></i>
              Back to Products
            </Button>
          </Col>
        </Row>
      </Container>
    );
  }

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
  };

  const handleWishlistToggle = () => {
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

  // Get related products (same pet type, different product)
  const relatedProducts = products
    .filter((p) => p.petType === product.petType && p.id !== product.id)
    .slice(0, 4);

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
    <Container fluid className="py-4">
      {/* Breadcrumb */}
      <nav aria-label="breadcrumb" className="mb-4">
        <ol className="breadcrumb">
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
          <li className="breadcrumb-item">
            <Link
              to={`/products?petType=${product.petType}`}
              className="text-decoration-none text-capitalize"
            >
              {product.petType.replace("-", " ")}
            </Link>
          </li>
          <li className="breadcrumb-item active" aria-current="page">
            {product.name}
          </li>
        </ol>
      </nav>

      <Row>
        <Col lg={6} className="mb-4">
          <div className="position-relative">
            <img
              src={product.image}
              alt={product.name}
              className="img-fluid rounded-3 shadow-sm w-100"
              style={{ height: "500px", objectFit: "cover" }}
            />
            {discountPercentage > 0 && (
              <Badge
                bg="danger"
                className="position-absolute top-0 start-0 m-3 fs-6"
              >
                -{discountPercentage}% OFF
              </Badge>
            )}
            {!product.inStock && (
              <div className="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center bg-dark bg-opacity-50 rounded-3">
                <Badge bg="secondary" className="fs-4">
                  Out of Stock
                </Badge>
              </div>
            )}
          </div>
        </Col>

        <Col lg={6}>
          <div className="mb-3">
            <Badge
              bg={getPetTypeColor(product.petType)}
              className="text-capitalize mb-2"
            >
              <i className="bi bi-heart-fill me-1"></i>
              {product.petType.replace("-", " ")}
            </Badge>
            <Badge bg="secondary" className="text-capitalize ms-2">
              {product.category}
            </Badge>
          </div>

          <h1 className="fw-bold mb-3">{product.name}</h1>

          <div className="d-flex align-items-center mb-3">
            <div className="text-warning me-3">
              {[...Array(5)].map((_, i) => (
                <i
                  key={i}
                  className={`bi ${
                    i < Math.floor(product.rating) ? "bi-star-fill" : "bi-star"
                  }`}
                ></i>
              ))}
            </div>
            <span className="text-muted">
              {product.rating} ({product.reviews} reviews)
            </span>
          </div>

          <div className="mb-4">
            <div className="d-flex align-items-center mb-2">
              <span className="fs-2 fw-bold text-primary me-3">
                ₹{product.price.toLocaleString("en-IN")}
              </span>
              {product.originalPrice && (
                <span className="fs-5 text-muted text-decoration-line-through">
                  ₹{product.originalPrice.toLocaleString("en-IN")}
                </span>
              )}
            </div>
            <p className="text-muted">
              <i className="bi bi-tag me-2"></i>
              Brand: <strong>{product.brand}</strong>
            </p>
          </div>

          <p className="lead mb-4">{product.description}</p>

          {product.inStock ? (
            <div className="mb-4">
              <Row className="align-items-center">
                <Col sm={6} className="mb-3">
                  <Form.Label className="fw-bold">Quantity:</Form.Label>
                  <div className="d-flex align-items-center">
                    <Button
                      variant="outline-secondary"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      disabled={quantity <= 1}
                    >
                      <i className="bi bi-dash"></i>
                    </Button>
                    <Form.Control
                      type="number"
                      value={quantity}
                      onChange={(e) =>
                        setQuantity(Math.max(1, parseInt(e.target.value) || 1))
                      }
                      className="mx-2 text-center"
                      style={{ width: "80px" }}
                      min="1"
                    />
                    <Button
                      variant="outline-secondary"
                      onClick={() => setQuantity(quantity + 1)}
                    >
                      <i className="bi bi-plus"></i>
                    </Button>
                  </div>
                </Col>
              </Row>

              <div className="d-grid gap-2 d-md-flex">
                <Button
                  variant="primary"
                  size="lg"
                  className="flex-fill fw-bold"
                  onClick={handleAddToCart}
                >
                  <i className="bi bi-cart-plus me-2"></i>
                  Add to Cart
                </Button>
                <Button
                  variant={
                    isInWishlist(product.id) ? "danger" : "outline-danger"
                  }
                  size="lg"
                  onClick={handleWishlistToggle}
                >
                  <i
                    className={`bi ${
                      isInWishlist(product.id) ? "bi-heart-fill" : "bi-heart"
                    } me-2`}
                  ></i>
                  {isInWishlist(product.id) ? "In Wishlist" : "Add to Wishlist"}
                </Button>
              </div>

              {isInCart(product.id) && (
                <Alert variant="success" className="mt-3">
                  <i className="bi bi-check-circle me-2"></i>
                  This item is already in your cart (
                  {getItemQuantity(product.id)} items)
                </Alert>
              )}
            </div>
          ) : (
            <Alert variant="warning" className="mb-4">
              <i className="bi bi-exclamation-triangle me-2"></i>
              This product is currently out of stock
            </Alert>
          )}

          <div className="border-top pt-4">
            <div className="row text-center">
              <div className="col-4">
                <i className="bi bi-truck text-primary fs-4"></i>
                <div className="small mt-2">
                  <strong>Free Shipping</strong>
                  <br />
                  <span className="text-muted">On orders over ₹2000</span>
                </div>
              </div>
              <div className="col-4">
                <i className="bi bi-arrow-clockwise text-success fs-4"></i>
                <div className="small mt-2">
                  <strong>30-Day Returns</strong>
                  <br />
                  <span className="text-muted">Easy returns</span>
                </div>
              </div>
              <div className="col-4">
                <i className="bi bi-shield-check text-info fs-4"></i>
                <div className="small mt-2">
                  <strong>Secure Payment</strong>
                  <br />
                  <span className="text-muted">100% secure</span>
                </div>
              </div>
            </div>
          </div>
        </Col>
      </Row>

      {/* Product Details Tabs */}
      <Row className="mt-5">
        <Col>
          <Tabs activeKey={activeTab} onSelect={setActiveTab} className="mb-4">
            <Tab eventKey="description" title="Description">
              <Card className="border-0">
                <Card.Body>
                  <h5 className="fw-bold mb-3">Product Description</h5>
                  <p>{product.description}</p>
                  <h6 className="fw-bold mt-4 mb-2">Key Features:</h6>
                  <ul>
                    <li>High-quality materials and ingredients</li>
                    <li>Suitable for {product.petType.replace("-", " ")}</li>
                    <li>Brand: {product.brand}</li>
                    <li>Category: {product.category}</li>
                    {product.weight && <li>Weight: {product.weight}</li>}
                    {product.size && <li>Size: {product.size}</li>}
                    {product.includes && <li>Includes: {product.includes}</li>}
                  </ul>
                </Card.Body>
              </Card>
            </Tab>
            <Tab eventKey="reviews" title={`Reviews (${product.reviews})`}>
              <Card className="border-0">
                <Card.Body>
                  <h5 className="fw-bold mb-3">Customer Reviews</h5>
                  <div className="d-flex align-items-center mb-4">
                    <div className="text-warning me-3 fs-4">
                      {[...Array(5)].map((_, i) => (
                        <i
                          key={i}
                          className={`bi ${
                            i < Math.floor(product.rating)
                              ? "bi-star-fill"
                              : "bi-star"
                          }`}
                        ></i>
                      ))}
                    </div>
                    <div>
                      <span className="fs-4 fw-bold">{product.rating}</span>
                      <span className="text-muted ms-2">out of 5 stars</span>
                    </div>
                  </div>
                  <p className="text-muted">
                    Based on {product.reviews} customer reviews. Reviews are
                    coming soon!
                  </p>
                </Card.Body>
              </Card>
            </Tab>
            <Tab eventKey="shipping" title="Shipping & Returns">
              <Card className="border-0">
                <Card.Body>
                  <h5 className="fw-bold mb-3">Shipping Information</h5>
                  <ul>
                    <li>
                      <strong>Free Shipping:</strong> On orders over ₹2000
                    </li>
                    <li>
                      <strong>Standard Shipping:</strong> ₹150 (3-5 business
                      days)
                    </li>
                    <li>
                      <strong>Express Shipping:</strong> ₹300 (1-2 business
                      days)
                    </li>
                  </ul>

                  <h5 className="fw-bold mt-4 mb-3">Return Policy</h5>
                  <ul>
                    <li>
                      <strong>30-Day Returns:</strong> Easy returns within 30
                      days
                    </li>
                    <li>
                      <strong>Condition:</strong> Items must be in original
                      condition
                    </li>
                    <li>
                      <strong>Refund:</strong> Full refund to original payment
                      method
                    </li>
                  </ul>
                </Card.Body>
              </Card>
            </Tab>
          </Tabs>
        </Col>
      </Row>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <Row className="mt-5">
          <Col>
            <h3 className="fw-bold mb-4">Related Products</h3>
            <Row>
              {relatedProducts.map((relatedProduct) => (
                <Col lg={3} md={6} key={relatedProduct.id} className="mb-4">
                  <ProductCard product={relatedProduct} />
                </Col>
              ))}
            </Row>
          </Col>
        </Row>
      )}
    </Container>
  );
};

export default ProductDetails;
