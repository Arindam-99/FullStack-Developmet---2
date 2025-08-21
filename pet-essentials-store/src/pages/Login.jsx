import React, { useState } from "react";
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
import { useNavigate, Link } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("login");
  const [showAlert, setShowAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState("");
  const [alertVariant, setAlertVariant] = useState("success");

  // Login form state
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
    rememberMe: false,
  });

  // Register form state
  const [registerData, setRegisterData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
    phone: "",
    agreeToTerms: false,
  });

  const handleLoginChange = (e) => {
    const { name, value, type, checked } = e.target;
    setLoginData({
      ...loginData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleRegisterChange = (e) => {
    const { name, value, type, checked } = e.target;
    setRegisterData({
      ...registerData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    // Here you would typically authenticate with your backend
    console.log("Login attempt:", loginData);

    // Simulate login success
    setAlertMessage("Login successful! Welcome back!");
    setAlertVariant("success");
    setShowAlert(true);

    // Store user session (in real app, you'd use proper authentication)
    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("userEmail", loginData.email);

    // Redirect to profile or previous page after 2 seconds
    setTimeout(() => {
      navigate("/profile");
    }, 2000);
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();

    // Validate passwords match
    if (registerData.password !== registerData.confirmPassword) {
      setAlertMessage("Passwords do not match!");
      setAlertVariant("danger");
      setShowAlert(true);
      return;
    }

    // Validate terms agreement
    if (!registerData.agreeToTerms) {
      setAlertMessage("Please agree to the terms and conditions!");
      setAlertVariant("danger");
      setShowAlert(true);
      return;
    }

    // Here you would typically register with your backend
    console.log("Registration attempt:", registerData);

    // Simulate registration success
    setAlertMessage("Registration successful! Please check your email to verify your account.");
    setAlertVariant("success");
    setShowAlert(true);

    // Switch to login tab after successful registration
    setTimeout(() => {
      setActiveTab("login");
      setShowAlert(false);
    }, 3000);
  };

  return (
    <Container className="py-5">
      <Row className="justify-content-center">
        <Col lg={6} md={8}>
          <Card className="shadow-lg border-0">
            <Card.Header className="bg-primary text-white text-center py-4">
              <h3 className="mb-0 fw-bold">
                <i className="bi bi-person-circle me-2"></i>
                Pet Essentials Account
              </h3>
            </Card.Header>
            <Card.Body className="p-4">
              {showAlert && (
                <Alert
                  variant={alertVariant}
                  onClose={() => setShowAlert(false)}
                  dismissible
                  className="mb-4"
                >
                  {alertMessage}
                </Alert>
              )}

              <Tabs
                activeKey={activeTab}
                onSelect={(k) => setActiveTab(k)}
                className="mb-4"
                justify
              >
                {/* Login Tab */}
                <Tab eventKey="login" title="Sign In">
                  <Form onSubmit={handleLoginSubmit}>
                    <div className="mb-3">
                      <Form.Label>Email Address</Form.Label>
                      <Form.Control
                        type="email"
                        name="email"
                        value={loginData.email}
                        onChange={handleLoginChange}
                        placeholder="Enter your email"
                        required
                      />
                    </div>

                    <div className="mb-3">
                      <Form.Label>Password</Form.Label>
                      <Form.Control
                        type="password"
                        name="password"
                        value={loginData.password}
                        onChange={handleLoginChange}
                        placeholder="Enter your password"
                        required
                      />
                    </div>

                    <div className="mb-3 d-flex justify-content-between align-items-center">
                      <Form.Check
                        type="checkbox"
                        name="rememberMe"
                        checked={loginData.rememberMe}
                        onChange={handleLoginChange}
                        label="Remember me"
                      />
                      <Link to="/forgot-password" className="text-decoration-none">
                        Forgot password?
                      </Link>
                    </div>

                    <div className="d-grid mb-3">
                      <Button type="submit" variant="primary" size="lg">
                        <i className="bi bi-box-arrow-in-right me-2"></i>
                        Sign In
                      </Button>
                    </div>

                    <div className="text-center">
                      <small className="text-muted">
                        Don't have an account?{" "}
                        <Button
                          variant="link"
                          className="p-0 text-decoration-none"
                          onClick={() => setActiveTab("register")}
                        >
                          Sign up here
                        </Button>
                      </small>
                    </div>
                  </Form>
                </Tab>

                {/* Register Tab */}
                <Tab eventKey="register" title="Sign Up">
                  <Form onSubmit={handleRegisterSubmit}>
                    <Row>
                      <Col md={6} className="mb-3">
                        <Form.Label>First Name</Form.Label>
                        <Form.Control
                          type="text"
                          name="firstName"
                          value={registerData.firstName}
                          onChange={handleRegisterChange}
                          placeholder="First name"
                          required
                        />
                      </Col>
                      <Col md={6} className="mb-3">
                        <Form.Label>Last Name</Form.Label>
                        <Form.Control
                          type="text"
                          name="lastName"
                          value={registerData.lastName}
                          onChange={handleRegisterChange}
                          placeholder="Last name"
                          required
                        />
                      </Col>
                    </Row>

                    <div className="mb-3">
                      <Form.Label>Email Address</Form.Label>
                      <Form.Control
                        type="email"
                        name="email"
                        value={registerData.email}
                        onChange={handleRegisterChange}
                        placeholder="Enter your email"
                        required
                      />
                    </div>

                    <div className="mb-3">
                      <Form.Label>Phone Number</Form.Label>
                      <Form.Control
                        type="tel"
                        name="phone"
                        value={registerData.phone}
                        onChange={handleRegisterChange}
                        placeholder="Enter your phone number"
                        required
                      />
                    </div>

                    <Row>
                      <Col md={6} className="mb-3">
                        <Form.Label>Password</Form.Label>
                        <Form.Control
                          type="password"
                          name="password"
                          value={registerData.password}
                          onChange={handleRegisterChange}
                          placeholder="Create password"
                          required
                        />
                      </Col>
                      <Col md={6} className="mb-3">
                        <Form.Label>Confirm Password</Form.Label>
                        <Form.Control
                          type="password"
                          name="confirmPassword"
                          value={registerData.confirmPassword}
                          onChange={handleRegisterChange}
                          placeholder="Confirm password"
                          required
                        />
                      </Col>
                    </Row>

                    <div className="mb-3">
                      <Form.Check
                        type="checkbox"
                        name="agreeToTerms"
                        checked={registerData.agreeToTerms}
                        onChange={handleRegisterChange}
                        label={
                          <span>
                            I agree to the{" "}
                            <Link to="/terms" className="text-decoration-none">
                              Terms of Service
                            </Link>{" "}
                            and{" "}
                            <Link to="/privacy" className="text-decoration-none">
                              Privacy Policy
                            </Link>
                          </span>
                        }
                        required
                      />
                    </div>

                    <div className="d-grid mb-3">
                      <Button type="submit" variant="success" size="lg">
                        <i className="bi bi-person-plus me-2"></i>
                        Create Account
                      </Button>
                    </div>

                    <div className="text-center">
                      <small className="text-muted">
                        Already have an account?{" "}
                        <Button
                          variant="link"
                          className="p-0 text-decoration-none"
                          onClick={() => setActiveTab("login")}
                        >
                          Sign in here
                        </Button>
                      </small>
                    </div>
                  </Form>
                </Tab>
              </Tabs>

              {/* Social Login Options */}
              <div className="mt-4 pt-4 border-top">
                <div className="text-center mb-3">
                  <small className="text-muted">Or continue with</small>
                </div>
                <Row>
                  <Col md={6} className="mb-2">
                    <Button variant="outline-danger" className="w-100">
                      <i className="bi bi-google me-2"></i>
                      Google
                    </Button>
                  </Col>
                  <Col md={6} className="mb-2">
                    <Button variant="outline-primary" className="w-100">
                      <i className="bi bi-facebook me-2"></i>
                      Facebook
                    </Button>
                  </Col>
                </Row>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Login;
