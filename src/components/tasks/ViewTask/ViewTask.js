"use client";
import React, { useEffect, useState } from "react";
import Col from "react-bootstrap/Col";
import MainModal from "../../global/modal/MainModal";
import TaskDescription from "./TaskDescription";
import TaskMessages from "./TaskMessages";
import "./ViewTask.css";
import { getTaskDetail } from "@/services/tasks";

const ViewTask = (props) => {

  const [taskDetail, setTaskDetail] = useState([])
  const [isLoading, setIsLoading] = useState(false)

  //getTeamDetail
  const getTask = async (id) => {
    setIsLoading(true);
    const data = await getTaskDetail(id);
    if (data.isSuccess == true) {
      setTaskDetail(data.task);
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if(props.taskId){
      getTask(props.taskId)
    }
  }, [props.taskId])

 

  return (
    <MainModal {...props} modalTitle={taskDetail.title} buttonText={"Save"} modalSize="xl">
      <Col md={9} className="task-messages-content">
      <TaskMessages taskId={props.taskId} taskDetail={taskDetail}/>
      </Col>

      <Col md={3}>
        <div className="task-description">

         <TaskDescription getTasks={props.getTasks} taskDetail={taskDetail}/>
       
        </div>
      </Col>
    </MainModal>
  );
};

export default ViewTask;
