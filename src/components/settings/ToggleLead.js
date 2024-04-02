"use client";
import React, { useEffect, useState } from "react";
import { Form } from "react-bootstrap";
import Col from "react-bootstrap/Col";
import MainModal from "../global/modal/MainModal";
import Swal from "sweetalert2";
import { getAllUsers } from "@/services/user";
import { addLeadToTeam } from "@/services/teams";

const ToggleLead = (props) => {
  const [form, setForm] = useState({});
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [userList, setUserList] = useState([]);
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
    const { teamLeadId } = form;
    const newErrors = {};
    if (!teamLeadId || !teamLeadId === "")
      newErrors.teamLeadId = "Please select the team lead.";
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
      const data = await addLeadToTeam(props.teamId,form);
      setIsLoading(false);

      if (data.isSuccess) {
        Swal.fire({
          icon: "success",
          text: data.message,
        }).then((result) => {
          if (result.isConfirmed) {
            props.onHide();
            props.getTeams()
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
  

  //getUsers
  const getUsers = async () => {
    setIsLoading(true);
    const data = await getAllUsers();
    if (data.isSuccess == true) {
      setUserList(data.user);
      setIsLoading(false);
    } else {
      setIsLoading(false);
      Swal.fire({
        title: "Hey, Wait!",
        text: "You must be login",
        icon: "warning",
      });
    }
  };

  useEffect(() => {
    getUsers();
  }, []);

  return (
    <MainModal {...props} buttonText={"Set Lead"} modalSize={"md"}>
      <Col md={12} className="mb-3">
        <Form.Label>Team Lead</Form.Label>
        <Form.Select
          value={props.leadId}
          isInvalid={!!errors.teamLeadId}
          className={!!errors.teamLeadId && "red-border"}
          onChange={(e) => {
            setField("teamLeadId", e.target.value);
            props.setLeadId(e.target.value)
          }}
        >
          <option value={0}>Select a Lead</option>
          {userList.map((item) => {
            return <option value={item._id}>{item.fullname}</option>;
          })}
        </Form.Select>
        <Form.Control.Feedback type="invalid">
          {errors.teamLeadId}
        </Form.Control.Feedback>
      </Col>

      <Col md={12} className="mt-2" >
        <button
          className="create-btn"
          type="button"
          onClick={(e) => {
            handleSubmit(e);
          }}
          style={{right:"15px"}}
        >
          Save
        </button>
        </Col>
    </MainModal>
  );
};

export default ToggleLead;
