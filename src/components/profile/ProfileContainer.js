import React from "react";
import "./Profile.css";
import { Row } from "react-bootstrap";
import { Form } from "react-bootstrap";
import Col from "react-bootstrap/Col";
const ProfileContainer = () => {
  return (
    <div className="profile-container">


     <Row>
        <Col md={12}>
        <img className="profile-content-img" src="https://pbs.twimg.com/media/FLatiFLX0Ag2Q0H?format=jpg&name=large"></img>
          <Form.Label>Profile Image</Form.Label>
          <Form.Control type="file" />
        </Col>

        <Col md={4}>
          <Form.Label>Username</Form.Label>
          <Form.Control value={"aslantasezginn@gmail.com"} type="text" disabled/>
        </Col>

        <Col md={4}>
          <Form.Label>Full Name</Form.Label>
          <Form.Control type="text" value={"Sezgin Aslantaş"}  />
        </Col>

        <Col md={4}>
          <Form.Label>E-Mail</Form.Label>
          <Form.Control type="text"   />
        </Col>

        <Col md={4}>
          <Form.Label>Position</Form.Label>
          <Form.Select>
            <option value="1">Developer</option>
            <option value="2">Designer</option>
            <option value="3">Manager</option>
          </Form.Select>
        </Col>


        <Col md={4}>
          <Form.Label>Birtday</Form.Label>
          <Form.Control type="date" />
        </Col>

        <Col md={4}>
          <Form.Label>Password</Form.Label>
          <Form.Control type="password" />
        </Col>

        <Col md={4}>
          <Form.Label>Password Again</Form.Label>
          <Form.Control type="password" />
        </Col>

        <Col md={4}>
          <Form.Label>Gender</Form.Label>
          <Form.Control type="text" />
        </Col>
      </Row>


      <Col md={12} className="profile-content-btn">
       <button className="create-btn">Save</button> 
      </Col>
 
    </div>
  );
};

export default ProfileContainer;
