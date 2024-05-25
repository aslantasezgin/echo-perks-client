"use client";
import React, { useEffect, useState } from "react";
import { Form } from "react-bootstrap";
import Col from "react-bootstrap/Col";
import MainModal from "../global/modal/MainModal";
import { getTeamUsers } from "@/services/teams";
import { createTask, getAllTasks } from "@/services/tasks";
import Swal from "sweetalert2";
import BaseLoader from "../loader/baseLoader";

const AddTask = (props) => {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [form, setForm] = useState({});
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [teamUsers, setTeamUsers] = useState([]);
  const today = new Date().toISOString().split("T")[0];

  const handleStartDateChange = (e) => {
    const selectedStartDate = e.target.value;
    setStartDate(selectedStartDate);
    setField("startDate", e.target.value);
    setEndDate("");
  };

  const handleEndDateChange = (e) => {
    const selectedEndDate = e.target.value;
    setEndDate(selectedEndDate);
    setField("endDate", e.target.value);
  };

  //setForm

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
    const { title, description, startDate, endDate, userId, point } = form;
    const newErrors = {};
    if (!title || !title === "") newErrors.title = "Please enter task title.";
    if (!description || !description === "")
      newErrors.description = "Please enter task description.";
    if (!startDate || !startDate === "")
      newErrors.startDate = "Please enter task startDate.";
    if (!endDate || !endDate === "")
      newErrors.endDate = "Please enter task endDate.";
    if (!userId || !userId === "") newErrors.userId = "Please select user.";
    if (!point || !point === "") newErrors.point = "Please enter the point.";

    return newErrors;
  };

  //getTeamUsers
  const getTeamsUsers = async () => {
    const data = await getTeamUsers();
    if (data.isSuccess == true) {
      setTeamUsers(data.users);
    }
  };

  useEffect(() => {
    getTeamsUsers();
  }, []);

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
      const data = await createTask(form);
      setIsLoading(false);

      if (data.isSuccess) {
        Swal.fire({
          icon: "success",
          text: data.message,
        }).then((result) => {
          if (result.isConfirmed) {
            props.getTasks();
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

  const [leadPoint, setLeadPoint] = useState(1240);
  return (
    <MainModal {...props} buttonText={"Create"}>
      {isLoading ? <BaseLoader /> : ""}

      <Col md={6}>
        <Form.Label>Title</Form.Label>
        <Form.Control
          onChange={(e) => {
            setField("title", e.target.value);
          }}
          isInvalid={!!errors.title}
          className={!!errors.title && "red-border"}
          type="text"
        />

        <Form.Control.Feedback type="invalid">
          {errors.title}
        </Form.Control.Feedback>
      </Col>

      <Col md={6}>
        <Form.Label>User</Form.Label>
        <Form.Select
          onChange={(e) => {
            setField("userId", e.target.value);
          }}
          isInvalid={!!errors.userId}
          className={!!errors.userId && "red-border"}
        >
          <option value="0">Select User</option>
          {teamUsers.map((item) => {
            return <option value={item._id}>{item.fullname}</option>;
          })}
        </Form.Select>
        <Form.Control.Feedback type="invalid">
          {errors.userId}
        </Form.Control.Feedback>
      </Col>

      <Col md={12} className="mt-3">
        <Form.Label>Description</Form.Label>
        <Form.Control
          as="textarea"
          onChange={(e) => {
            setField("description", e.target.value);
          }}
          isInvalid={!!errors.description}
          className={!!errors.description && "red-border"}
          style={{ height: "100px" }}
        />
        <Form.Control.Feedback type="invalid">
          {errors.description}
        </Form.Control.Feedback>
      </Col>

      <Col md={4} className="mt-3">
        <Form.Label>Start Date</Form.Label>
        <Form.Control
          type="date"
          value={startDate}
          onChange={handleStartDateChange}
          min={today}
          isInvalid={!!errors.startDate}
          className={!!errors.startDate && "red-border"}
        />
        <Form.Control.Feedback type="invalid">
          {errors.startDate}
        </Form.Control.Feedback>
      </Col>

      <Col md={4} className="mt-3">
        <Form.Label>Due Date</Form.Label>
        <Form.Control
          type="date"
          value={endDate}
          onChange={handleEndDateChange}
          min={startDate || today}
          isInvalid={!!errors.endDate}
          className={!!errors.endDate && "red-border"}
        />
        <Form.Control.Feedback type="invalid">
          {errors.endDate}
        </Form.Control.Feedback>
      </Col>

      <Col md={4} className="mt-3">
        <Form.Label>Point - Remaining Points: {leadPoint} </Form.Label>
        <Form.Control
          type="number"
          onChange={(e) => {
            if (e.target.value.length > 0) {
              setLeadPoint(1240 - e.target.value);
              setField("point", e.target.value);
            } else {
              setLeadPoint(1240);
            }
          }}
          isInvalid={!!errors.point}
          className={!!errors.point && "red-border"}
        />
        <Form.Control.Feedback type="invalid">
          {errors.point}
        </Form.Control.Feedback>
      </Col>

      <Col md={12} className="mt-3">
        <button
          className="create-btn"
          type="button"
          onClick={(e) => {
            handleSubmit(e);
          }}
        >
          Create Task
        </button>
      </Col>
    </MainModal>
  );
};

export default AddTask;
