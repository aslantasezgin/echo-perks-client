"use client";
import React, { useState } from "react";
import "./LoginWrapper.css";
import { Col, Form, Row } from "react-bootstrap";
import { AwardFill } from "react-bootstrap-icons";
import { login } from "@/services/auth";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import { useRouter } from "next/navigation";
import BaseLoader from "../loader/baseLoader";

const LoginWrapper = () => {
  const router = useRouter();
  const [form, setForm] = useState({});
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false)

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

  const validateForm = () => {
    const { email, password } = form;
    const newErrors = {};
    if (!email || !email === "")
      newErrors.email = "Please enter your email.";
    if (!password || !password === "")
      newErrors.password = "Please enter your password.";

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formErrors = validateForm();
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
    } else {

      setIsLoading(true)
      const loginControl = await login(form);
      if (loginControl.isSuccess == true) {
        setIsLoading(false)
        toast.success("Login successful.");
        document.cookie = `token=${loginControl.token}`;
        setTimeout(() => {
          router.push("/");
        }, 1000);
      } else {
        setIsLoading(false)
        Swal.fire({
          icon: "error",
          title: "Login failed",
          text: loginControl.message,
        });
      }
    }
  };

  return (
    <div className="login-wrapper">
      {isLoading ? <BaseLoader/> : ""}
      <div className="login-content">
        <span className="login-icon">
          <AwardFill />{" "}
        </span>

        <div className="login-form">
          <h2>LOGIN</h2>
          <form className="needs-validation">
            <Row>
              <Col md={12}>
                <Form.Label>Email</Form.Label>
                <Form.Control
                  onChange={(e) => {
                    setField("email", e.target.value);
                  }}
                  type="text"
                  value={form.email}
                  isInvalid={!!errors.email}
                  className={!!errors.email && "red-border"}
                />
                <Form.Control.Feedback type="invalid">
                  {errors.email}
                </Form.Control.Feedback>
              </Col>

              <Col md={12}>
                <Form.Label>Password</Form.Label>
                <Form.Control
                  onChange={(e) => {
                    setField("password", e.target.value);
                  }}
                  value={form.password}
                  type="password"
                  required
                  isInvalid={!!errors.password}
                  className={!!errors.password && "red-border"}
                />
                <Form.Control.Feedback type="invalid">
                  {errors.password}
                </Form.Control.Feedback>
              </Col>

              <Col md={12} className="login-form-btn">
                <button
                  type="submit"
                  onClick={handleSubmit}
                  className="create-btn"
                >
                  LOGIN
                </button>
              </Col>
            </Row>
          </form>
        </div>
      </div>

      <div className="login-img">
        <img src="https://www.thanks.com/wp-content/uploads/2021/03/Prizes-Awards-and-Rewards-Differences-in-Employee-Motivation-1536x688.png"></img>
      </div>
    </div>
  );
};

export default LoginWrapper;
