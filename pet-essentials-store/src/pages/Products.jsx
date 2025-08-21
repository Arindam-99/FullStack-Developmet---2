import { useState, useEffect } from "react";
import {
  Container,
  Row,
  Col,
  Form,
  Button,
  Card,
  Badge,
  Dropdown,
} from "react-bootstrap";
import { useSearchParams } from "react-router-dom";
import { products, categories, petTypes } from "../data/products";
import ProductCard from "../components/ProductCard";

const Products = ({ searchQuery }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filteredProducts, setFilteredProducts] = useState(products);
  const [filters, setFilters] = useState({
    category: searchParams.get("category") || "all",
    petType: searchParams.get("petType") || "all",
    priceRange: "all",
    sortBy: "name",
  });

  // Apply filters whenever filters or searchQuery changes
  useEffect(() => {
    let filtered = [...products];

    // Search filter
    if (searchQuery && searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (product) =>
          product.name.toLowerCase().includes(query) ||
          product.description.toLowerCase().includes(query) ||
          product.brand.toLowerCase().includes(query) ||
          product.category.toLowerCase().includes(query) ||
          product.petType.toLowerCase().includes(query)
      );
    }

    // Category filter
    if (filters.category !== "all") {
      filtered = filtered.filter(
        (product) => product.category === filters.category
      );
    }

    // Pet type filter
    if (filters.petType !== "all") {
      filtered = filtered.filter(
        (product) => product.petType === filters.petType
      );
    }

    // Price range filter
    if (filters.priceRange !== "all") {
      switch (filters.priceRange) {
        case "under-1000":
          filtered = filtered.filter((product) => product.price < 1000);
          break;
        case "1000-2500":
          filtered = filtered.filter(
            (product) => product.price >= 1000 && product.price <= 2500
          );
          break;
        case "2500-5000":
          filtered = filtered.filter(
            (product) => product.price > 2500 && product.price <= 5000
          );
          break;
        case "over-5000":
          filtered = filtered.filter((product) => product.price > 5000);
          break;
      }
    }

    // Sorting
    switch (filters.sortBy) {
      case "price-low":
        filtered.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        filtered.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case "name":
      default:
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
    }

    setFilteredProducts(filtered);
  }, [filters, searchQuery]);

  // Update URL params when filters change
  useEffect(() => {
    const params = new URLSearchParams();
    if (filters.category !== "all") params.set("category", filters.category);
    if (filters.petType !== "all") params.set("petType", filters.petType);
    if (searchQuery) params.set("search", searchQuery);
    setSearchParams(params);
  }, [filters, searchQuery, setSearchParams]);

  const handleFilterChange = (filterType, value) => {
    setFilters((prev) => ({
      ...prev,
      [filterType]: value,
    }));
  };

  const clearFilters = () => {
    setFilters({
      category: "all",
      petType: "all",
      priceRange: "all",
      sortBy: "name",
    });
    setSearchParams({});
  };

  const activeFiltersCount = Object.values(filters).filter(
    (value) => value !== "all" && value !== "name"
  ).length;

  return (
    <div
      className="products-page"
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
          {/* Filters Sidebar */}
          <Col lg={3} className="mb-4">
            <Card className="shadow-sm border-0">
              <Card.Header className="bg-primary text-white">
                <div className="d-flex justify-content-between align-items-center">
                  <h6 className="mb-0 fw-bold">
                    <i className="bi bi-funnel me-2"></i>
                    Filters
                  </h6>
                  {activeFiltersCount > 0 && (
                    <Badge bg="light" text="primary">
                      {activeFiltersCount}
                    </Badge>
                  )}
                </div>
              </Card.Header>
              <Card.Body>
                {/* Clear Filters */}
                {activeFiltersCount > 0 && (
                  <Button
                    variant="outline-secondary"
                    size="sm"
                    className="w-100 mb-3"
                    onClick={clearFilters}
                  >
                    <i className="bi bi-x-circle me-2"></i>
                    Clear All Filters
                  </Button>
                )}

                {/* Pet Type Filter */}
                <div className="mb-4">
                  <h6 className="fw-bold mb-3">Pet Type</h6>
                  {petTypes.map((petType) => (
                    <Form.Check
                      key={petType.id}
                      type="radio"
                      name="petType"
                      id={`pet-${petType.id}`}
                      label={
                        <span>
                          <i className={`bi ${petType.icon} me-2`}></i>
                          {petType.name}
                        </span>
                      }
                      checked={filters.petType === petType.id}
                      onChange={() => handleFilterChange("petType", petType.id)}
                      className="mb-2"
                    />
                  ))}
                </div>

                {/* Category Filter */}
                <div className="mb-4">
                  <h6 className="fw-bold mb-3">Category</h6>
                  {categories.map((category) => (
                    <Form.Check
                      key={category.id}
                      type="radio"
                      name="category"
                      id={`cat-${category.id}`}
                      label={
                        <span>
                          <i className={`bi ${category.icon} me-2`}></i>
                          {category.name}
                        </span>
                      }
                      checked={filters.category === category.id}
                      onChange={() =>
                        handleFilterChange("category", category.id)
                      }
                      className="mb-2"
                    />
                  ))}
                </div>

                {/* Price Range Filter */}
                <div className="mb-4">
                  <h6 className="fw-bold mb-3">Price Range</h6>
                  <Form.Select
                    value={filters.priceRange}
                    onChange={(e) =>
                      handleFilterChange("priceRange", e.target.value)
                    }
                  >
                    <option value="all">All Prices</option>
                    <option value="under-1000">Under ₹1,000</option>
                    <option value="1000-2500">₹1,000 - ₹2,500</option>
                    <option value="2500-5000">₹2,500 - ₹5,000</option>
                    <option value="over-5000">Over ₹5,000</option>
                  </Form.Select>
                </div>
              </Card.Body>
            </Card>
          </Col>

          {/* Products Grid */}
          <Col lg={9}>
            {/* Header with results count and sort */}
            <div className="d-flex justify-content-between align-items-center mb-4">
              <div>
                <h4 className="fw-bold mb-1">
                  {searchQuery
                    ? `Search Results for "${searchQuery}"`
                    : "All Products"}
                </h4>
                <p className="text-muted mb-0">
                  Showing {filteredProducts.length} of {products.length}{" "}
                  products
                </p>
              </div>
              <Dropdown>
                <Dropdown.Toggle variant="outline-secondary" size="sm">
                  <i className="bi bi-sort-down me-2"></i>
                  Sort by
                </Dropdown.Toggle>
                <Dropdown.Menu>
                  <Dropdown.Item
                    active={filters.sortBy === "name"}
                    onClick={() => handleFilterChange("sortBy", "name")}
                  >
                    Name (A-Z)
                  </Dropdown.Item>
                  <Dropdown.Item
                    active={filters.sortBy === "price-low"}
                    onClick={() => handleFilterChange("sortBy", "price-low")}
                  >
                    Price (Low to High)
                  </Dropdown.Item>
                  <Dropdown.Item
                    active={filters.sortBy === "price-high"}
                    onClick={() => handleFilterChange("sortBy", "price-high")}
                  >
                    Price (High to Low)
                  </Dropdown.Item>
                  <Dropdown.Item
                    active={filters.sortBy === "rating"}
                    onClick={() => handleFilterChange("sortBy", "rating")}
                  >
                    Highest Rated
                  </Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
            </div>

            {/* Active Filters Display */}
            {(activeFiltersCount > 0 || searchQuery) && (
              <div className="mb-4">
                <div className="d-flex flex-wrap gap-2 align-items-center">
                  <span className="text-muted small">Active filters:</span>
                  {searchQuery && (
                    <Badge bg="primary" className="d-flex align-items-center">
                      Search: {searchQuery}
                    </Badge>
                  )}
                  {filters.petType !== "all" && (
                    <Badge bg="info" className="d-flex align-items-center">
                      Pet:{" "}
                      {petTypes.find((p) => p.id === filters.petType)?.name}
                    </Badge>
                  )}
                  {filters.category !== "all" && (
                    <Badge bg="success" className="d-flex align-items-center">
                      Category:{" "}
                      {categories.find((c) => c.id === filters.category)?.name}
                    </Badge>
                  )}
                  {filters.priceRange !== "all" && (
                    <Badge bg="warning" className="d-flex align-items-center">
                      Price:{" "}
                      {filters.priceRange
                        .replace("-", " - ₹")
                        .replace("under", "Under ₹")
                        .replace("over", "Over ₹")}
                    </Badge>
                  )}
                </div>
              </div>
            )}

            {/* Products Grid */}
            {filteredProducts.length > 0 ? (
              <Row>
                {filteredProducts.map((product) => (
                  <Col lg={4} md={6} key={product.id} className="mb-4">
                    <ProductCard product={product} />
                  </Col>
                ))}
              </Row>
            ) : (
              <div className="text-center py-5">
                <i
                  className="bi bi-search text-muted"
                  style={{ fontSize: "4rem" }}
                ></i>
                <h4 className="mt-3 mb-2">No products found</h4>
                <p className="text-muted mb-4">
                  Try adjusting your filters or search terms to find what you're
                  looking for.
                </p>
                <Button variant="primary" onClick={clearFilters}>
                  <i className="bi bi-arrow-clockwise me-2"></i>
                  Clear All Filters
                </Button>
              </div>
            )}
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Products;
