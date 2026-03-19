"use client";
import React, { useState } from "react";
import { Col, Form, InputGroup, Row } from "react-bootstrap";

export default function Inputs() {
  // Show hide password start
  const [showPassword, setShowPassword] = useState(false);
  const togglePassword = () => setShowPassword(!showPassword);
  // Show hide password end
  return (
    <>
      <h3 className="my-4">Inputs Filled</h3>
      <Form>
        <Row className="gap-3">
          <Col lg={12}>
            <Form.Group className="form-group">
              <Form.Label>Default</Form.Label>
              <Form.Control
                type="text"
                placeholder="Default"
                className="input-filled"
              />
            </Form.Group>
          </Col>
          <Col lg={12}>
            <Form.Group className="form-group">
              <Form.Label>Disabled</Form.Label>
              <Form.Control
                type="email"
                placeholder="name@example.com"
                disabled
                className="input-filled"
              />
            </Form.Group>
          </Col>
          <Col lg={12}>
            <Form.Group className="form-group">
              <Form.Label>Email address</Form.Label>
              <Form.Control
                type="email"
                placeholder="Enter your email"
                className="input-filled"
              />
              <Form.Text className="text-danger">
                We'll never share your email with anyone else.
              </Form.Text>
            </Form.Group>
          </Col>
          <Col lg={12}>
            <Form.Group className="form-group">
              <Form.Label>Select</Form.Label>
              <Form.Select
                aria-label="Default select example"
                className="input-filled"
              >
                <option>Open this select menu</option>
                <option value="1">One</option>
                <option value="2">Two</option>
                <option value="3">Three</option>
              </Form.Select>
            </Form.Group>
          </Col>
          <Col lg={12}>
            <Form.Group className="form-group">
              <Form.Label>Password</Form.Label>
              <div className="input-group-password">
                <Form.Control
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter password"
                  className="input-filled"
                />
                <div className="inputPassword" onClick={togglePassword}>
                  {showPassword ? (
                    <img src="/images/eye-slash.svg" alt="hide password" />
                  ) : (
                    <img src="/images/eye.svg" alt="show password" />
                  )}
                </div>
              </div>
            </Form.Group>
          </Col>
          <Col lg={12}>
            <Form.Group className="form-group">
              <Form.Label>Size lg</Form.Label>
              <Form.Control
                type="text"
                placeholder="Size Lg"
                className="input-filled"
                size="lg"
              />
            </Form.Group>
          </Col>
          <Col lg={12}>
            <Form.Group className="form-group">
              <Form.Label>Size Sm</Form.Label>
              <Form.Control
                type="text"
                placeholder="Size Sm"
                className="input-filled"
                size="sm"
              />
            </Form.Group>
          </Col>
        </Row>
      </Form>
    </>
  );
}
