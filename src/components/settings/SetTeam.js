import React from "react";
import { Form } from "react-bootstrap";
import Col from "react-bootstrap/Col";
import MainModal from "../global/modal/MainModal";

const SetTeam = (props) => {
    
  return (
    <MainModal {...props} buttonText={"Set Team"} modalSize={"md"}>
      <Col md={12} >
        <Form.Label>Team Name</Form.Label>
        <Form.Control value={"Development"} type="text" />
      </Col>

      <Col md={12} className="mb-3">
        <Form.Label>Team Lead</Form.Label>
        <Form.Select>
          <option value="1">Beyza</option>
          <option value="2">Sezgin</option>
          <option value="1">Performance Bonus</option>
          <option value="2">Morale Point</option>
        </Form.Select>
      </Col>

    </MainModal>
  );
};

export default SetTeam;
