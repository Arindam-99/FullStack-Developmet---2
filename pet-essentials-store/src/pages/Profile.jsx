import { useState } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Form,
  Button,
  Alert,
  Tab,
  Tabs,
} from "react-bootstrap";

const Profile = () => {
  const [activeTab, setActiveTab] = useState("profile");
  const [showAlert, setShowAlert] = useState(false);
  const [profileData, setProfileData] = useState({
    firstName: "Arindam",
    lastName: "Das",
    email: "dasarindam342@gmail.com",
    phone: "+91 8420891899",
    address: "103 prafullanagar Belgharia",
    city: "Kolkata",
    state: "West Bengal",
    zipCode: "700056",
    petName: "Dogesh Bhai",
    petType: "dog",
    petBreed: "Golden Retriever",
    petAge: "3 years",
  });

  const handleInputChange = (e) => {
    setProfileData({
      ...profileData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowAlert(true);
    setTimeout(() => setShowAlert(false), 3000);
  };

  const orderHistory = [
    {
      id: "#PET001",
      date: "2024-01-15",
      items: 3,
      total: 2599,
      status: "Delivered",
    },
    {
      id: "#PET002",
      date: "2024-01-10",
      items: 1,
      total: 1899,
      status: "Delivered",
    },
    {
      id: "#PET003",
      date: "2024-01-05",
      items: 2,
      total: 1299,
      status: "Processing",
    },
  ];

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
        className="py-4"
        style={{
          maxWidth: "100%",
          width: "100%",
          paddingLeft: "15px",
          paddingRight: "15px",
        }}
      >
        {showAlert && (
          <Alert
            variant="success"
            className="mb-4"
            dismissible
            onClose={() => setShowAlert(false)}
          >
            <i className="bi bi-check-circle me-2"></i>
            Profile updated successfully!
          </Alert>
        )}

        <Row>
          <Col lg={3} className="mb-4">
            <Card className="shadow-sm border-0">
              <Card.Body className="text-center">
                <div className="mb-3">
                  <i
                    className="bi bi-person-circle text-primary"
                    style={{ fontSize: "4rem" }}
                  ></i>
                </div>
                <h5 className="fw-bold">
                  {profileData.firstName} {profileData.lastName}
                </h5>
                <p className="text-muted mb-3">{profileData.email}</p>
                <div className="d-grid gap-2">
                  <Button variant="outline-primary" size="sm">
                    <i className="bi bi-camera me-2"></i>
                    Change Photo
                  </Button>
                </div>
              </Card.Body>
            </Card>

            <Card className="shadow-sm border-0 mt-4">
              <Card.Header className="bg-primary text-white">
                <h6 className="mb-0 fw-bold">
                  <i className="bi bi-heart-fill me-2"></i>
                  My Pet
                </h6>
              </Card.Header>
              <Card.Body>
                <div className="text-center mb-3">
                  <i
                    className="bi bi-heart-fill text-warning"
                    style={{ fontSize: "3rem" }}
                  ></i>
                </div>
                <h6 className="fw-bold text-center">{profileData.petName}</h6>
                <p className="text-muted text-center mb-2">
                  {profileData.petBreed}
                </p>
                <p className="text-muted text-center small">
                  Age: {profileData.petAge}
                </p>
              </Card.Body>
            </Card>
          </Col>

          <Col lg={9}>
            <Card className="shadow-sm border-0">
              <Card.Header className="bg-light">
                <h4 className="mb-0 fw-bold">Account Settings</h4>
              </Card.Header>
              <Card.Body>
                <Tabs
                  activeKey={activeTab}
                  onSelect={setActiveTab}
                  className="mb-4"
                >
                  <Tab eventKey="profile" title="Personal Info">
                    <Form onSubmit={handleSubmit}>
                      <Row>
                        <Col md={6} className="mb-3">
                          <Form.Label>First Name</Form.Label>
                          <Form.Control
                            type="text"
                            name="firstName"
                            value={profileData.firstName}
                            onChange={handleInputChange}
                          />
                        </Col>
                        <Col md={6} className="mb-3">
                          <Form.Label>Last Name</Form.Label>
                          <Form.Control
                            type="text"
                            name="lastName"
                            value={profileData.lastName}
                            onChange={handleInputChange}
                          />
                        </Col>
                      </Row>
                      <Row>
                        <Col md={6} className="mb-3">
                          <Form.Label>Email</Form.Label>
                          <Form.Control
                            type="email"
                            name="email"
                            value={profileData.email}
                            onChange={handleInputChange}
                          />
                        </Col>
                        <Col md={6} className="mb-3">
                          <Form.Label>Phone</Form.Label>
                          <Form.Control
                            type="tel"
                            name="phone"
                            value={profileData.phone}
                            onChange={handleInputChange}
                          />
                        </Col>
                      </Row>
                      <div className="mb-3">
                        <Form.Label>Address</Form.Label>
                        <Form.Control
                          type="text"
                          name="address"
                          value={profileData.address}
                          onChange={handleInputChange}
                        />
                      </div>
                      <Row>
                        <Col md={4} className="mb-3">
                          <Form.Label>City</Form.Label>
                          <Form.Control
                            type="text"
                            name="city"
                            value={profileData.city}
                            onChange={handleInputChange}
                          />
                        </Col>
                        <Col md={4} className="mb-3">
                          <Form.Label>State</Form.Label>
                          <Form.Control
                            type="text"
                            name="state"
                            value={profileData.state}
                            onChange={handleInputChange}
                          />
                        </Col>
                        <Col md={4} className="mb-3">
                          <Form.Label>ZIP Code</Form.Label>
                          <Form.Control
                            type="text"
                            name="zipCode"
                            value={profileData.zipCode}
                            onChange={handleInputChange}
                          />
                        </Col>
                      </Row>
                      <div className="d-flex gap-2">
                        <Button type="submit" variant="primary">
                          <i className="bi bi-check-circle me-2"></i>
                          Save Changes
                        </Button>
                        <Button type="button" variant="outline-secondary">
                          <i className="bi bi-arrow-clockwise me-2"></i>
                          Reset
                        </Button>
                      </div>
                    </Form>
                  </Tab>

                  <Tab eventKey="pet" title="Pet Information">
                    <Form onSubmit={handleSubmit}>
                      <Row>
                        <Col md={6} className="mb-3">
                          <Form.Label>Pet Name</Form.Label>
                          <Form.Control
                            type="text"
                            name="petName"
                            value={profileData.petName}
                            onChange={handleInputChange}
                          />
                        </Col>
                        <Col md={6} className="mb-3">
                          <Form.Label>Pet Type</Form.Label>
                          <Form.Select
                            name="petType"
                            value={profileData.petType}
                            onChange={handleInputChange}
                          >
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
                          <Form.Label>Breed</Form.Label>
                          <Form.Control
                            type="text"
                            name="petBreed"
                            value={profileData.petBreed}
                            onChange={handleInputChange}
                          />
                        </Col>
                        <Col md={6} className="mb-3">
                          <Form.Label>Age</Form.Label>
                          <Form.Control
                            type="text"
                            name="petAge"
                            value={profileData.petAge}
                            onChange={handleInputChange}
                          />
                        </Col>
                      </Row>
                      <Button type="submit" variant="primary">
                        <i className="bi bi-check-circle me-2"></i>
                        Update Pet Info
                      </Button>
                    </Form>
                  </Tab>

                  <Tab eventKey="orders" title="Order History">
                    <div className="table-responsive">
                      <table className="table table-hover">
                        <thead className="table-light">
                          <tr>
                            <th>Order ID</th>
                            <th>Date</th>
                            <th>Items</th>
                            <th>Total</th>
                            <th>Status</th>
                            <th>Action</th>
                          </tr>
                        </thead>
                        <tbody>
                          {orderHistory.map((order) => (
                            <tr key={order.id}>
                              <td className="fw-bold">{order.id}</td>
                              <td>{order.date}</td>
                              <td>{order.items} items</td>
                              <td className="fw-bold text-primary">
                                ₹{order.total.toLocaleString("en-IN")}
                              </td>
                              <td>
                                <span
                                  className={`badge ${
                                    order.status === "Delivered"
                                      ? "bg-success"
                                      : order.status === "Processing"
                                      ? "bg-warning"
                                      : "bg-secondary"
                                  }`}
                                >
                                  {order.status}
                                </span>
                              </td>
                              <td>
                                <Button variant="outline-primary" size="sm">
                                  View Details
                                </Button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </Tab>
                </Tabs>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Profile;
