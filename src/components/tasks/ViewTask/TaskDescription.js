"use client";
import BaseLoader from "@/components/loader/baseLoader";
import { formatDate } from "@/helpers/formatDate";
import { updateTasks } from "@/services/tasks";
import React, { useEffect, useState } from "react";
import { DropdownButton, Dropdown, ButtonGroup } from "react-bootstrap";
import Skeleton from "react-loading-skeleton";
import Swal from "sweetalert2";

const MyDropdown = (props) => {
  const [selectedItem, setSelectedItem] = useState(props.taskDetail.taskStatus);
  const [isLoading, setIsLoading] = useState(false);

  const handleItemClick = async (eventKey) => {
    const payload = {
      "taskStatus": eventKey
    }
    setIsLoading(true);

    const data = await updateTasks(props.taskDetail._id, payload);
    if(data.isSuccess){
      setIsLoading(false);
      setSelectedItem(eventKey);
      Swal.fire({
        icon: "success",
        text: data.message,
      }).then((result) => {
        if (result.isConfirmed) {
          props.getTasks();
        }
      });
    }else{
      setIsLoading(false);

      Swal.fire({
        icon: "error",
        text: data.error.message,
      });
    }

  };

  console.log(selectedItem)

  useEffect(() => {
    setSelectedItem(props.taskDetail.taskStatus)
  },[props.taskDetail.taskStatus])

  return (
    <>
          {isLoading ? <BaseLoader /> : ""}

      <span className="task-info">Start Date: {formatDate(props.taskDetail.startDate)} </span>
      <span className="task-info">End Date: {formatDate(props.taskDetail.endDate)} </span>
      <span className="task-info">Point: {props.taskDetail.point }</span>

      {selectedItem == undefined ? <Skeleton/> : selectedItem == 3 ? "" : <DropdownButton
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
       
      </DropdownButton> }

      {selectedItem == 3 ? <img  className="task-completed-img" src="img/task_completed.jpg"></img> : ""}
      
    </>
  );
};

export default MyDropdown;
