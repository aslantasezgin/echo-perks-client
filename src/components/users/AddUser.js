"use client";
import React, { useEffect, useState } from "react";
import { Form } from "react-bootstrap";
import Col from "react-bootstrap/Col";
import MainModal from "../global/modal/MainModal";
import { createUser } from "@/services/auth";
import Swal from "sweetalert2";
import BaseLoader from "../loader/baseLoader";
import { getAllTeams } from "@/services/teams";
import { getAllPositions } from "@/services/positions";
import { getAllCountries, getCitiesFromCountry } from "@/services/location";

const AddUser = (props) => {
  const [form, setForm] = useState({});
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [userImg, setUserImg] = useState();
  const [teams, setAllTeams] = useState([]);
  const [positions, setAllPositions] = useState([]);
  const [countries, setCountries] = useState([]);
  const [cities, setCities] = useState([]);

  const handleUserImageUpload = (e) => {
    const file = e.target.files[0];
    transformFile(file);
  };

  const transformFile = (file) => {
    const reader = new FileReader();
    if (file) {
      reader.readAsDataURL(file);
      reader.onloadend = () => {
        setUserImg(reader.result);
        setField("img", reader.result);
      };
    } else {
      setUserImg("");
    }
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
    const {
      fullname,
      username,
      email,
      countryId,
      cityId,
      positionId,
      teamId,
      birthday,
      gender,
      password,
      phoneNumber,
    } = form;
    const newErrors = {};
    if (!fullname || !fullname === "")
      newErrors.fullname = "Please enter your fullname.";

    if (!username || !username === "")
      newErrors.username = "Please enter your username.";
    if (!phoneNumber || !phoneNumber === "")
      newErrors.phoneNumber = "Please enter your phone number.";

    if (!email || !email === "") newErrors.email = "Please enter your email.";

    if (!countryId || !countryId === "")
      newErrors.countryId = "Please select your country.";

    if (!cityId || !cityId === "")
      newErrors.cityId = "Please select your city.";

    if (!positionId || !positionId === "")
      newErrors.positionId = "Please select your position.";

    if (!teamId || !teamId === "")
      newErrors.teamId = "Please select your team.";

    if (!birthday || !birthday === "")
      newErrors.birthday = "Please enter your birthday.";

    if (!gender || !gender === "")
      newErrors.gender = "Please select your gender.";

    if (!password || !password === "")
      newErrors.password = "Please select your password.";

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
      const data = await createUser(form);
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

  //getAllTeams
  const getTeams = async () => {
    const data = await getAllTeams();
    if (data.isSuccess == true) {
      setAllTeams(data.teams);
    }
  };

  //getAllPositions

  const getPositions = async () => {
    const data = await getAllPositions();
    if (data.isSuccess == true) {
      setAllPositions(data.positions);
    }
  };

  //getCountries
  const getCountries = async () => {
    const data = await getAllCountries();
    if (data.isSuccess == true) {
      setCountries(data.countries);
    }
  };

  //getCities
  const getCities = async (id) => {
    const data = await getCitiesFromCountry(id);
    if (data.isSuccess == true) {
      setCities(data.cities);
    }
  };

  useEffect(() => {
    getTeams();
    getPositions();
    getCountries();
  }, []);

  useEffect(() => {
    getCities(form.countryId);
  }, [form.countryId]);

  return (
    <MainModal {...props}>
      {isLoading ? <BaseLoader /> : ""}

      <Col md={4} className="mb-3">
        <Form.Label>Profile Image</Form.Label>
        <Form.Control
          onChange={handleUserImageUpload}
          type="file"
          accept="image/"
        />
      </Col>

      <Col md={4} className="mb-3">
        <Form.Label>Full Name</Form.Label>
        <Form.Control
          type="text"
          onChange={(e) => {
            setField("fullname", e.target.value);
          }}
          isInvalid={!!errors.fullname}
          className={!!errors.fullname && "red-border"}
        />
        <Form.Control.Feedback type="invalid">
          {errors.fullname}
        </Form.Control.Feedback>
      </Col>

      <Col md={4} className="mb-3">
        <Form.Label>Username</Form.Label>
        <Form.Control
          type="text"
          onChange={(e) => {
            setField("username", e.target.value);
          }}
          isInvalid={!!errors.username}
          className={!!errors.username && "red-border"}
        />
        <Form.Control.Feedback type="invalid">
          {errors.username}
        </Form.Control.Feedback>
      </Col>

      <Col md={4} className="mb-3">
        <Form.Label>Phone</Form.Label>
        <Form.Control
          type="text"
          onChange={(e) => {
            setField("phoneNumber", e.target.value);
          }}
          isInvalid={!!errors.phoneNumber}
          className={!!errors.phoneNumber && "red-border"}
        />
        <Form.Control.Feedback type="invalid">
          {errors.email}
        </Form.Control.Feedback>
      </Col>

      <Col md={4} className="mb-3">
        <Form.Label>Email</Form.Label>
        <Form.Control
          type="mail"
          onChange={(e) => {
            setField("email", e.target.value);
          }}
          isInvalid={!!errors.email}
          className={!!errors.email && "red-border"}
        />
        <Form.Control.Feedback type="invalid">
          {errors.email}
        </Form.Control.Feedback>
      </Col>

      <Col md={4} className="mb-3">
        <Form.Label>Country</Form.Label>
        <Form.Select
          onChange={(e) => {
            setField("countryId", e.target.value);
          }}
          isInvalid={!!errors.countryId}
          className={!!errors.countryId && "red-border"}
        >
          <option value="0">Select</option>
          {countries.map((item) => {
            return (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            );
          })}
        </Form.Select>
        <Form.Control.Feedback type="invalid">
          {errors.countryId}
        </Form.Control.Feedback>
      </Col>

      <Col md={4} className="mb-3">
        <Form.Label>City</Form.Label>
        <Form.Select
          onChange={(e) => {
            setField("cityId", e.target.value);
          }}
          isInvalid={!!errors.cityId}
          className={!!errors.cityId && "red-border"}
        >
          <option value="0">Select</option>

          {form.countryId !== undefined || null
            ? cities.map((item) => (
                <option key={item._id} value={item._id}>
                  {item.name}
                </option>
              ))
            : ""}
        </Form.Select>
        <Form.Control.Feedback type="invalid">
          {errors.cityId}
        </Form.Control.Feedback>
      </Col>

      <Col md={4} className="mb-3">
        <Form.Label>Team</Form.Label>
        <Form.Select
          onChange={(e) => {
            setField("teamId", e.target.value);
          }}
          isInvalid={!!errors.teamId}
          className={!!errors.teamId && "red-border"}
        >
          <option value="0">Select</option>
          {teams.map((item) => {
            return (
              <option key={item._id} value={item._id}>
                {item.teamName}
              </option>
            );
          })}
        </Form.Select>
        <Form.Control.Feedback type="invalid">
          {errors.teamId}
        </Form.Control.Feedback>
      </Col>

      <Col md={4} className="mb-3">
        <Form.Label>Position</Form.Label>
        <Form.Select
          onChange={(e) => {
            setField("positionId", e.target.value);
          }}
          isInvalid={!!errors.positionId}
          className={!!errors.positionId && "red-border"}
        >
          <option value="0">Select</option>
          {positions.map((item) => {
            return (
              <option key={item._id} value={item._id}>
                {item.positionName}
              </option>
            );
          })}
        </Form.Select>
        <Form.Control.Feedback type="invalid">
          {errors.positionId}
        </Form.Control.Feedback>
      </Col>

      <Col md={4} className="mb-3">
        <Form.Label>Birthday</Form.Label>
        <Form.Control
          onChange={(e) => {
            setField("birthday", e.target.value);
          }}
          type="date"
          isInvalid={!!errors.birthday}
          className={!!errors.birthday && "red-border"}
        />
        <Form.Control.Feedback type="invalid">
          {errors.birthday}
        </Form.Control.Feedback>
      </Col>

      <Col md={4} className="mb-3">
        <Form.Label>Gender</Form.Label>
        <Form.Select
          onChange={(e) => {
            setField("gender", e.target.value);
          }}
          isInvalid={!!errors.gender}
          className={!!errors.gender && "red-border"}
        >
          <option value="0">Select</option>
          <option value="1">Male</option>
          <option value="2">Female</option>
        </Form.Select>
        <Form.Control.Feedback type="invalid">
          {errors.gender}
        </Form.Control.Feedback>
      </Col>

      <Col md={4} className="mb-3">
        <Form.Label>Password</Form.Label>
        <Form.Control
          onChange={(e) => {
            setField("password", e.target.value);
          }}
          type="password"
          isInvalid={!!errors.password}
          className={!!errors.password && "red-border"}
        />
        <Form.Control.Feedback type="invalid">
          {errors.password}
        </Form.Control.Feedback>
      </Col>

      <Col md={12}>
        <button
          className="create-btn"
          type="button"
          onClick={(e) => {
            handleSubmit(e);
          }}
        >
          Create User
        </button>
      </Col>
    </MainModal>
  );
};

export default AddUser;
