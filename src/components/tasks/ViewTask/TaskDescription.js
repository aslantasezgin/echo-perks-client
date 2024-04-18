"use client";
import { formatDate } from "@/helpers/formatDate";
import React, { useEffect, useState } from "react";
import { DropdownButton, Dropdown, ButtonGroup } from "react-bootstrap";

const MyDropdown = (props) => {
  const [selectedItem, setSelectedItem] = useState("Pending");

  const handleItemClick = (eventKey) => {
    setSelectedItem(eventKey);
  };


  useEffect(() => {
    setSelectedItem(props.taskDetail.taskStatus)
  },[props.taskDetail.taskStatus])

  return (
    <>
      <span className="task-info">Start Date: {formatDate(props.taskDetail.startDate)} </span>
      <span className="task-info">End Date: {formatDate(props.taskDetail.endDate)} </span>
      <span className="task-info">Point: {props.taskDetail.point}</span>

      <DropdownButton
        as={ButtonGroup}
        key={"warning"}
        variant={
          selectedItem == 0
            ? "warning"
            : selectedItem == 1
            ? "secondary"
            : selectedItem == 2
            ? "primary"
            : "success"
        }
        title={
          selectedItem == 0
            ? "Pending"
            : selectedItem == 1
            ? "In Process"
            : selectedItem == 2
            ? "Ready For Test"
            : "Completed"
        }
        className="buttons"
      >
        <Dropdown.Item eventKey={0} onClick={() => handleItemClick(0)}>
          Pending
        </Dropdown.Item>
        <Dropdown.Item eventKey={1} onClick={() => handleItemClick(1)}>
          In Process
        </Dropdown.Item>
        <Dropdown.Item eventKey={2} onClick={() => handleItemClick(2)}>
          Ready For Test
        </Dropdown.Item>
        <Dropdown.Item eventKey={3} onClick={() => handleItemClick(3)}>
          Completed
        </Dropdown.Item>
      </DropdownButton>
    </>
  );
};

export default MyDropdown;
