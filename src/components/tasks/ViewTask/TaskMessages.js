import React from "react";
import { Form } from "react-bootstrap";
import TaskMessage from "./TaskMessage";
import Col from "react-bootstrap/Col";

const TaskMessages = (props) => {
  return (
    <>
      <div className="task-messages">
        <TaskMessage taskDetail={props.taskDetail} />
      </div>

      <div className="message-area">
        <Col md={12}>
          <Form.Label>Your Message</Form.Label>
          <Form.Control as="textarea" style={{ height: "80px" }} />
          <button className="btn-send-message">Send Message</button>
        </Col>
      </div>
    </>
  );
};

export default TaskMessages;
