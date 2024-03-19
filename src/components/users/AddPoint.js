import React from "react";
import { Form } from "react-bootstrap";
import Col from "react-bootstrap/Col";
import MainModal from "../global/modal/MainModal";
import { toast } from 'react-toastify';

const AddPoint = (props) => {
  return (
    <MainModal {...props} buttonText={"Add Point"} modalSize={"md"}>
      <Col md={6} className="mb-3">
        <Form.Label>Category</Form.Label>
        <Form.Select>
          <option value="1">Performance Bonus</option>
          <option value="2">Morale Point</option>
        </Form.Select>
      </Col>

      <Col md={6}>
         <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Point* </Form.Label>
        <Form.Control onKeyPress={(event) => {
        if (!/[0-9]/.test(event.key)) {
          toast.warning("You Can Only Enter Numbers")
        }
      }}  type="number" />
      </Form.Group> 
         </Col> 

    </MainModal>
  );
};

export default AddPoint;
