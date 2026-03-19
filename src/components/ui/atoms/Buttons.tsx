import React from "react";
import { Button, Col, Row, Spinner } from "react-bootstrap";
import Image from "next/image";

export default function Buttons() {
  return (
    <>
      <h3 className="my-4"> Buttons</h3>
      <Row className="mb-4 g-3">
        <Col lg={2}>
          <Button variant="primary" className="btn btn-theme">
            Default
          </Button>
        </Col>
        <Col lg={2}>
          <Button variant="primary" className="btn btn-theme " size="lg">
            Large
            <Image
              src="/images/sidebar/arrow-right-btn.svg"
              alt="right arrow"
              width={20}
              height={20}
            />
          </Button>
        </Col>
        <Col lg={2}>
          <Button variant="primary" className="btn btn-theme " size="sm">
            Small
            <Image
              src="/images/sidebar/arrow-right-btn.svg"
              alt="right arrow"
              width={20}
              height={20}
            />
          </Button>
        </Col>
        <Col lg={2}>
          <Button variant="primary" className="btn btn-theme disabled" disabled>
            Disabled
          </Button>
        </Col>
      </Row>

      <Row className="mb-4 g-3">
        <Col lg={2}>
          <Button variant="primary" className="btn btn-cancel">
            Cancel
          </Button>
        </Col>
        <Col lg={2}>
          <Button variant="primary" className="btn btn-cancel btn-sm">
            Cancel
          </Button>
        </Col>
        <Col lg={2}>
          <Button variant="primary" className="btn btn-theme-light">
            Success
          </Button>
        </Col>
        <Col lg={2}>
          <Button variant="primary" className="btn btn-cancel modal-btn">
            Modal btn
          </Button>
        </Col>
        <Col lg={2}>
          <Button variant="primary" className="btn btn-theme modal-btn btn ">
            Modal btn
            <Image
              src="/images/sidebar/arrow-right-btn.svg"
              alt="right arrow"
              width={20}
              height={20}
            />
          </Button>
        </Col>
      </Row>

      <Row className="mb-4">
        <Col lg={12}>
          <Button variant="primary" className="btn btn-theme w-100">
            Full width
          </Button>
        </Col>
      </Row>
    </>
  );
}
