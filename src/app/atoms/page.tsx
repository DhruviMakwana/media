import Buttons from "@/components/ui/atoms/Buttons";
import Inputs from "@/components/ui/atoms/Inputs";
import Title from "@/components/ui/atoms/Title";
import React from "react";
import { Container } from "react-bootstrap";

export default function index() {
  return (
    <>
      <Container className="mt-5">
        <Title />
        <Buttons />
        <Inputs />
      </Container>
    </>
  );
}
