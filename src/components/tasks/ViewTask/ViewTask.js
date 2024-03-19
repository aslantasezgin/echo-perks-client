"use client";
import React, { useState } from "react";
import Col from "react-bootstrap/Col";
import MainModal from "../../global/modal/MainModal";
import TaskDescription from "./TaskDescription";
import TaskMessages from "./TaskMessages";
import "./ViewTask.css";

const ViewTask = (props) => {
  return (
    <MainModal {...props} buttonText={"Save"} modalSize="xl">
      <Col md={9} className="task-messages-content">
      <TaskMessages/>
      </Col>

      <Col md={3}>
        <div className="task-description">

         <TaskDescription/>
       
        </div>
      </Col>
    </MainModal>
  );
};

export default ViewTask;
