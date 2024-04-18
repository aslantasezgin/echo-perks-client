"use client";
import React, { useEffect, useState } from "react";
import { Form } from "react-bootstrap";
import Col from "react-bootstrap/Col";
import MainModal from "../../global/modal/MainModal";
import Swal from "sweetalert2";
import { getTeamDetail, updateTeam } from "@/services/teams";

const SetTeam = (props) => {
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
    const { teamName } = form;
    const newErrors = {};
    if (!teamName || !teamName === "")
      newErrors.teamName = "Please enter the team name.";
    return newErrors;
  };

  //getTeamDetail
  const getTeam = async (id) => {
    setIsLoading(true);
    const data = await getTeamDetail(id);
    if (data.isSuccess == true) {
      console.log(data);
      setForm(data.teams[0]);
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (props.show && props.teamId) {
      getTeam(props.teamId);
    }
  }, [props.show, props.teamId]);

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
      const data = await updateTeam(props.teamId, form);
      setIsLoading(false);

      if (data.isSuccess) {
        Swal.fire({
          icon: "success",
          text: data.message,
        }).then((result) => {
          if (result.isConfirmed) {
            props.onHide();
            props.getTeams();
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
      setIsLoading(false);
      console.error("Error:", error);
      Swal.fire({
        icon: "error",
        text: "An error occurred. Please try again later.",
      });
    }
  };

  return (
    <MainModal {...props} modalSize={"md"}>
      <Col md={12}>
        <Form.Label>Team Name</Form.Label>
        <Form.Control
          type="text"
          isInvalid={!!errors.teamName}
          className={!!errors.teamName && "red-border"}
          value={form.teamName}
          onChange={(e) => {
            setField("teamName", e.target.value);
          }}
        />
        <Form.Control.Feedback type="invalid">
          {errors.teamName}
        </Form.Control.Feedback>
      </Col>

      <Col md={12} className="mt-2">
        <button
          className="create-btn"
          type="button"
          onClick={(e) => {
            handleSubmit(e);
          }}
          style={{ right: "15px" }}
        >
          Update Team
        </button>
      </Col>
    </MainModal>
  );
};

export default SetTeam;
