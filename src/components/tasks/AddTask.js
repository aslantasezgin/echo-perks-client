"use client";
import React, { useState } from "react";
import { Form } from "react-bootstrap";
import Col from "react-bootstrap/Col";
import MainModal from "../global/modal/MainModal";

const AddTask = (props) => {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const today = new Date().toISOString().split("T")[0];

  const handleStartDateChange = (e) => {
    const selectedStartDate = e.target.value;
    setStartDate(selectedStartDate);
    setEndDate("");
  };

  const handleEndDateChange = (e) => {
    const selectedEndDate = e.target.value;
    setEndDate(selectedEndDate);
  };

  const [leadPoint, setLeadPoint] = useState(1240);
  return (
    <MainModal {...props} buttonText={"Create"}>
      <Col md={6}>
        <Form.Label>Title</Form.Label>
        <Form.Control type="text" />
      </Col>

      <Col md={6}>
        <Form.Label>User</Form.Label>
        <Form.Select>
          <option value="1">Sezgin</option>
          <option value="2">Beyza</option>
        </Form.Select>
      </Col>

      <Col md={12}>
        <Form.Label>Description</Form.Label>
        <Form.Control as="textarea" style={{ height: "100px" }} />
      </Col>

      <Col md={4}>
        <Form.Label>Start Date</Form.Label>
        <Form.Control
          type="date"
          value={startDate}
          onChange={handleStartDateChange}
          min={today}
        />
      </Col>

      <Col md={4}>
        <Form.Label>Due Date</Form.Label>
        <Form.Control
          type="date"
          value={endDate}
          onChange={handleEndDateChange}
          min={startDate || today}
        />
      </Col>

      <Col md={4}>
        <Form.Label>Point - Remaining Points: {leadPoint} </Form.Label>
        <Form.Control
          type="number"
          onChange={(e) => {
            if(e.target.value.length > 0){
              setLeadPoint(1240 - e.target.value);
            }else{
              setLeadPoint(1240)
            }
            
          }}
        />
      </Col>
    </MainModal>
  );
};

export default AddTask;
