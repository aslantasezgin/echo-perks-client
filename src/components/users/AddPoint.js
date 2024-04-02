"use client";
import React, { useState, useEffect } from "react";
import { Form } from "react-bootstrap";
import Col from "react-bootstrap/Col";
import MainModal from "../global/modal/MainModal";
import { toast } from "react-toastify";
import { addPoint } from "@/services/point";
import Swal from "sweetalert2";

const AddPoint = (props) => {
  const [form, setForm] = useState({});
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const setField = (field, value) => {
    setForm({
      ...form,
      [field]: value,
    });

    if (!!errors[field])
      setErrors({
        ...errors,
        [field]: null,
      });
  };

  //validateForm
  const validateForm = () => {
    const {point } = form;
    const newErrors = {};
    if (!point || !point === "") newErrors.point = "Please enter the point.";
    return newErrors;
  };

  //submit form
  const handleSubmit = async (e) => {
    e.preventDefault();
    const formErrors = validateForm();
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      return;
    }

    setIsLoading(true);
    try {
      console.log(form)
      const data = await addPoint(form, props.userId);
      setIsLoading(false);

      if (data.isSuccess) {
        Swal.fire({
          icon: "success",
          text: data.message,
        }).then((result) => {
          if (result.isConfirmed) {
            props.getUsers();
            props.onHide();
            setForm({});
          }
        });
      } else {
        Swal.fire({
          icon: "error",
          text: data.message,
        });
      }
    } catch (error) {
      console.error("Error:", error);
      Swal.fire({
        icon: "error",
        text: "An error occurred. Please try again later.",
      });
    }
  };
  return (
    <MainModal {...props} modalSize={"sm"}>
      <Col md={12}>
        <Form.Group className="mb-3" controlId="formBasicEmail">
          <Form.Label>Point</Form.Label>
          <Form.Control
            onChange={(e) => {
              setField("point", e.target.value);
            }}
            type="number"
            isInvalid={!!errors.point}
            className={!!errors.point && "red-border"}
          />
        </Form.Group>
        <Form.Control.Feedback type="invalid">
          {errors.point}
        </Form.Control.Feedback>
      </Col>

      <Col md={12} style={{ position: "relative" }}>
        <button
          className="create-btn"
          type="button"
          style={{
            width: "92%",
            right: "10px",
            height: "45px",
            marginTop: "5px",
          }}
          onClick={(e) => {
            handleSubmit(e);
          }}
        >
          Add Point
        </button>
      </Col>
    </MainModal>
  );
};

export default AddPoint;
