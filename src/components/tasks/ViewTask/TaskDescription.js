"use client";
import React, { useState } from "react";
import { DropdownButton, Dropdown, ButtonGroup } from "react-bootstrap";

const MyDropdown = () => {
  const [selectedItem, setSelectedItem] = useState("Pending");

  const handleItemClick = (eventKey) => {
    setSelectedItem(eventKey);
  };

  return (
    <>

      <span className="task-info">End Date: 10.11.2024</span>
      <span className="task-info">Point: 1000</span>

      <DropdownButton
        as={ButtonGroup}
        key={"warning"}
        variant={
          selectedItem == 0
            ? "secondary"
            : selectedItem == 1
            ? "success" : selectedItem == 4 ? "primary"
            : "warning"
        }
        title={
          selectedItem == 0
            ? "In Process"
            : selectedItem == 1
            ? "Completed" : selectedItem == 4 ? "Ready For Test"
            : "Pending"
        }
        className="buttons"
      >
        <Dropdown.Item eventKey="3" onClick={() => handleItemClick(3)}>
          Pending
        </Dropdown.Item>
        <Dropdown.Item eventKey="0" onClick={() => handleItemClick(0)}>
          In Process
        </Dropdown.Item>
        <Dropdown.Item eventKey="4" onClick={() => handleItemClick(4)}>
          Ready For Test
        </Dropdown.Item>
        <Dropdown.Item eventKey="1" onClick={() => handleItemClick(1)}>
          Completed
        </Dropdown.Item>

      </DropdownButton>
    </>
  );
};

export default MyDropdown;
