"use client";
import React, { useEffect, useState } from "react";
import { Navbar, Nav, Container, Button } from "react-bootstrap";
import headerStyle from "./header.module.scss";
import Image from "next/image";
import { ROUTES } from "@/constants/appRoutes";

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [expanded, setExpanded] = useState(false); // <- control collapse

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`${headerStyle.header} ${
        scrolled ? headerStyle.stickyHeader : ""
      }`}
    >
      <Container className={`${headerStyle.headerContainer} container-custom`}>
        <Navbar
          expand="md"
          expanded={expanded} // <-- important
          onToggle={() => setExpanded(!expanded)} // optional
          className={`sticky-top ${headerStyle.navbar} NavbarUser`}
        >
          <Navbar.Brand href="#" className={headerStyle.navbarBrand}>
            <Image
              src="/images/landing-page/logo.svg"
              alt="Engage Beast Logo"
              width={142}
              height={49}
              className={headerStyle.navbarLogo}
            />
          </Navbar.Brand>

          {/* Hamburger Toggle */}
          <Navbar.Toggle
            aria-controls="basic-navbar-nav"
            onClick={() => setExpanded(true)} // open
            className={headerStyle.navbarToggle}
          >
            <Image
              src="/images/landing-page/hamburger.svg"
              alt="toggle icon"
              width={24}
              height={24}
              className="hamburgerIcon"
            />
          </Navbar.Toggle>

          {/* Navbar Menu */}
          <Navbar.Collapse
            id="basic-navbar-nav"
            className={headerStyle.navbarCollapse}
          >
            <div className={headerStyle.navbarMenuMain}>
              {/* ❌ Close Icon */}
              <Image
                src="/images/landing-page/close-circle.svg"
                alt="close icon"
                width={24}
                height={24}
                onClick={() => setExpanded(false)} // close on click
                className={headerStyle["closeIcon"]}
              />
              <Nav className={headerStyle.navbarMenu}>
                <Nav.Link
                  href="#feature"
                  className={headerStyle.navbarLink}
                  onClick={() => setExpanded(false)} // also close on link click
                >
                  Features
                </Nav.Link>
                <Nav.Link
                  href="#faq"
                  className={headerStyle.navbarLink}
                  onClick={() => setExpanded(false)}
                >
                  How It Works
                </Nav.Link>
                <Nav.Link
                  href="#pricing"
                  className={headerStyle.navbarLink}
                  onClick={() => setExpanded(false)}
                >
                  Pricing
                </Nav.Link>
                <Nav.Link
                  href="#contact"
                  className={headerStyle.navbarLink}
                  onClick={() => setExpanded(false)}
                >
                  Contact Us
                </Nav.Link>
              </Nav>
            </div>

            <div className={headerStyle.navbarLoginLink}>
              <Button
                href={ROUTES.AUTH.LOGIN}
                className={`${headerStyle.navbarLoginButton} btn btn-theme btn btn-primary`}
              >
                Get Started
                <Image
                  src="/images/landing-page/arrow-white.svg"
                  alt="right arrow"
                  width={20}
                  height={20}
                />
              </Button>
            </div>
          </Navbar.Collapse>
        </Navbar>
      </Container>
    </header>
  );
};

export default Header;
